// Probe 1: Compile-time Kinematic Graph & Verb Inference across all 1,512 Phosphor icons.
// Zero hand-tuned per-icon overrides. Pure geometry (regular + duotone) + icons.ts metadata.
import fs from 'fs';
import zlib from 'zlib';

const CORE = 'vendor/phosphor-core';
const AUDIT = JSON.parse(fs.readFileSync('prototype/tools/audit.json', 'utf8'));

// --- 1. Exact SVG primitive & path sampler ---
const EL_RE = /<(path|circle|rect|line|polyline|polygon|ellipse)\b([^>]*)\/>/g;
const ATTR_RE = /([a-zA-Z0-9:-]+)="([^"]*)"/g;

function parseSvgEls(svg) {
  const els = [];
  for (const m of svg.matchAll(EL_RE)) {
    const tag = m[1];
    const attrs = {};
    for (const a of m[2].matchAll(ATTR_RE)) attrs[a[1]] = a[2];
    if (tag === 'rect' && attrs.width === '256' && attrs.height === '256' && attrs.fill === 'none') continue;
    els.push({ tag, attrs, raw: m[0] });
  }
  return els;
}

// Convert SVG arc (x1,y1)->(x2,y2) to sampled points per W3C F.6.5
function sampleArc(x1, y1, rx, ry, phiDeg, largeArc, sweep, x2, y2, steps = 16) {
  if (Math.hypot(x2 - x1, y2 - y1) < 1e-6) return [];
  rx = Math.abs(rx); ry = Math.abs(ry);
  if (rx < 1e-6 || ry < 1e-6) return [[x2, y2]];
  const phi = (phiDeg * Math.PI) / 180;
  const c = Math.cos(phi), s = Math.sin(phi);
  const dx = (x1 - x2) / 2, dy = (y1 - y2) / 2;
  const x1p = c * dx + s * dy, y1p = -s * dx + c * dy;
  const lam = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry);
  if (lam > 1) { const sl = Math.sqrt(lam); rx *= sl; ry *= sl; }
  const rx2 = rx * rx, ry2 = ry * ry, x1p2 = x1p * x1p, y1p2 = y1p * y1p;
  let num = Math.max(0, rx2 * ry2 - rx2 * y1p2 - ry2 * x1p2);
  const den = rx2 * y1p2 + ry2 * x1p2;
  const coef = (largeArc === sweep ? -1 : 1) * Math.sqrt(den > 1e-9 ? num / den : 0);
  const cxp = coef * ((rx * y1p) / ry);
  const cyp = coef * (-(ry * x1p) / rx);
  const cx = c * cxp - s * cyp + (x1 + x2) / 2;
  const cy = s * cxp + c * cyp + (y1 + y2) / 2;
  const ang = (ux, uy, vx, vy) => {
    const dot = ux * vx + uy * vy;
    const len = Math.hypot(ux, uy) * Math.hypot(vx, vy);
    const a = Math.acos(Math.max(-1, Math.min(1, len ? dot / len : 1)));
    return ux * vy - uy * vx < 0 ? -a : a;
  };
  const vx1 = (x1p - cxp) / rx, vy1 = (y1p - cyp) / ry;
  const vx2 = (-x1p - cxp) / rx, vy2 = (-y1p - cyp) / ry;
  const theta1 = ang(1, 0, vx1, vy1);
  let dtheta = ang(vx1, vy1, vx2, vy2);
  if (!sweep && dtheta > 0) dtheta -= 2 * Math.PI;
  if (sweep && dtheta < 0) dtheta += 2 * Math.PI;
  const pts = [];
  for (let i = 1; i <= steps; i++) {
    const t = theta1 + (dtheta * i) / steps;
    const xr = rx * Math.cos(t), yr = ry * Math.sin(t);
    pts.push([c * xr - s * yr + cx, s * xr + c * yr + cy]);
  }
  return pts;
}

function samplePath(d) {
  const tokens = d.match(/[a-zA-Z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g) || [];
  let i = 0, cmd = '', cx = 0, cy = 0, sx = 0, sy = 0, px = 0, py = 0, prevCmd = '';
  const subpaths = [];
  let cur = null;
  let hasClose = false;
  const num = () => parseFloat(tokens[i++]);
  const isCmd = t => /^[a-zA-Z]$/.test(t);

  while (i < tokens.length) {
    if (isCmd(tokens[i])) { cmd = tokens[i++]; }
    else if (cmd === 'M') cmd = 'L';
    else if (cmd === 'm') cmd = 'l';

    if (cmd === 'M' || cmd === 'm') {
      const x = num(), y = num();
      cx = cmd === 'm' ? cx + x : x;
      cy = cmd === 'm' ? cy + y : y;
      sx = cx; sy = cy;
      cur = { pts: [[cx, cy]], closed: false };
      subpaths.push(cur);
    } else if (cmd === 'L' || cmd === 'l') {
      const x = num(), y = num();
      const nx = cmd === 'l' ? cx + x : x, ny = cmd === 'l' ? cy + y : y;
      if (cur) {
        for (let k = 1; k <= 6; k++) cur.pts.push([cx + (nx - cx) * k / 6, cy + (ny - cy) * k / 6]);
      }
      cx = nx; cy = ny;
    } else if (cmd === 'H' || cmd === 'h') {
      const x = num();
      const nx = cmd === 'h' ? cx + x : x;
      if (cur) for (let k = 1; k <= 4; k++) cur.pts.push([cx + (nx - cx) * k / 4, cy]);
      cx = nx;
    } else if (cmd === 'V' || cmd === 'v') {
      const y = num();
      const ny = cmd === 'v' ? cy + y : y;
      if (cur) for (let k = 1; k <= 4; k++) cur.pts.push([cx, cy + (ny - cy) * k / 4]);
      cy = ny;
    } else if (cmd === 'C' || cmd === 'c') {
      const rel = cmd === 'c';
      const x1 = num() + (rel ? cx : 0), y1 = num() + (rel ? cy : 0);
      const x2 = num() + (rel ? cx : 0), y2 = num() + (rel ? cy : 0);
      const x = num() + (rel ? cx : 0), y = num() + (rel ? cy : 0);
      if (cur) {
        for (let k = 1; k <= 10; k++) {
          const t = k / 10, mt = 1 - t;
          cur.pts.push([
            mt ** 3 * cx + 3 * mt * mt * t * x1 + 3 * mt * t * t * x2 + t ** 3 * x,
            mt ** 3 * cy + 3 * mt * mt * t * y1 + 3 * mt * t * t * y2 + t ** 3 * y,
          ]);
        }
      }
      px = x2; py = y2; cx = x; cy = y;
    } else if (cmd === 'S' || cmd === 's') {
      const rel = cmd === 's';
      const x1 = /[CcSs]/.test(prevCmd) ? 2 * cx - px : cx;
      const y1 = /[CcSs]/.test(prevCmd) ? 2 * cy - py : cy;
      const x2 = num() + (rel ? cx : 0), y2 = num() + (rel ? cy : 0);
      const x = num() + (rel ? cx : 0), y = num() + (rel ? cy : 0);
      if (cur) {
        for (let k = 1; k <= 10; k++) {
          const t = k / 10, mt = 1 - t;
          cur.pts.push([
            mt ** 3 * cx + 3 * mt * mt * t * x1 + 3 * mt * t * t * x2 + t ** 3 * x,
            mt ** 3 * cy + 3 * mt * mt * t * y1 + 3 * mt * t * t * y2 + t ** 3 * y,
          ]);
        }
      }
      px = x2; py = y2; cx = x; cy = y;
    } else if (cmd === 'Q' || cmd === 'q') {
      const rel = cmd === 'q';
      const x1 = num() + (rel ? cx : 0), y1 = num() + (rel ? cy : 0);
      const x = num() + (rel ? cx : 0), y = num() + (rel ? cy : 0);
      if (cur) {
        for (let k = 1; k <= 8; k++) {
          const t = k / 8, mt = 1 - t;
          cur.pts.push([mt * mt * cx + 2 * mt * t * x1 + t * t * x, mt * mt * cy + 2 * mt * t * y1 + t * t * y]);
        }
      }
      px = x1; py = y1; cx = x; cy = y;
    } else if (cmd === 'T' || cmd === 't') {
      const rel = cmd === 't';
      const x1 = /[QqTt]/.test(prevCmd) ? 2 * cx - px : cx;
      const y1 = /[QqTt]/.test(prevCmd) ? 2 * cy - py : cy;
      const x = num() + (rel ? cx : 0), y = num() + (rel ? cy : 0);
      if (cur) {
        for (let k = 1; k <= 8; k++) {
          const t = k / 8, mt = 1 - t;
          cur.pts.push([mt * mt * cx + 2 * mt * t * x1 + t * t * x, mt * mt * cy + 2 * mt * t * y1 + t * t * y]);
        }
      }
      px = x1; py = y1; cx = x; cy = y;
    } else if (cmd === 'A' || cmd === 'a') {
      const rel = cmd === 'a';
      const rx = num(), ry = num(), rot = num(), la = num(), sw = num();
      const x = num() + (rel ? cx : 0), y = num() + (rel ? cy : 0);
      if (cur) cur.pts.push(...sampleArc(cx, cy, rx, ry, rot, !!la, !!sw, x, y, 16));
      cx = x; cy = y;
    } else if (cmd === 'Z' || cmd === 'z') {
      if (cur) {
        cur.closed = true;
        if (Math.hypot(cx - sx, cy - sy) > 0.5) cur.pts.push([sx, sy]);
      }
      hasClose = true;
      cx = sx; cy = sy;
    } else {
      i++;
    }
    prevCmd = cmd;
  }
  const allPts = subpaths.flatMap(s => s.pts);
  return { pts: allPts, subpaths, closed: hasClose };
}

function sampleElement(el) {
  const { tag, attrs } = el;
  const f = (k, d = 0) => parseFloat(attrs[k] ?? d);
  let pts = [], closed = false, isCircle = false, circleR = 0, arcCenter = null;

  if (tag === 'line') {
    const x1 = f('x1'), y1 = f('y1'), x2 = f('x2'), y2 = f('y2');
    for (let k = 0; k <= 12; k++) pts.push([x1 + (x2 - x1) * k / 12, y1 + (y2 - y1) * k / 12]);
  } else if (tag === 'rect') {
    const x = f('x'), y = f('y'), w = f('width'), h = f('height');
    const corners = [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
    for (let c = 0; c < 4; c++) {
      for (let k = 0; k < 6; k++) {
        pts.push([
          corners[c][0] + (corners[c + 1][0] - corners[c][0]) * k / 6,
          corners[c][1] + (corners[c + 1][1] - corners[c][1]) * k / 6,
        ]);
      }
    }
    pts.push([x, y]);
    closed = true;
  } else if (tag === 'circle') {
    const cx = f('cx'), cy = f('cy'), r = f('r');
    for (let k = 0; k <= 32; k++) {
      const a = (k / 32) * 2 * Math.PI;
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    closed = true; isCircle = true; circleR = r;
  } else if (tag === 'ellipse') {
    const cx = f('cx'), cy = f('cy'), rx = f('rx'), ry = f('ry');
    for (let k = 0; k <= 32; k++) {
      const a = (k / 32) * 2 * Math.PI;
      pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
    }
    closed = true;
  } else if (tag === 'polyline' || tag === 'polygon') {
    const nums = (attrs.points || '').trim().split(/[\s,]+/).map(Number).filter(n => !Number.isNaN(n));
    const verts = [];
    for (let i = 0; i + 1 < nums.length; i += 2) verts.push([nums[i], nums[i + 1]]);
    if (tag === 'polygon' && verts.length) { verts.push(verts[0]); closed = true; }
    for (let c = 0; c + 1 < verts.length; c++) {
      for (let k = 0; k < 6; k++) {
        pts.push([
          verts[c][0] + (verts[c + 1][0] - verts[c][0]) * k / 6,
          verts[c][1] + (verts[c + 1][1] - verts[c][1]) * k / 6,
        ]);
      }
    }
    if (verts.length) pts.push(verts[verts.length - 1]);
  } else if (tag === 'path') {
    const res = samplePath(attrs.d || '');
    pts = res.pts;
    closed = res.closed;
    // Detect single-arc open curve (e.g. wifi arcs, bell clapper) to fit circle center
    if (!closed && pts.length >= 5) {
      const p0 = pts[0], pm = pts[Math.floor(pts.length / 2)], p1 = pts[pts.length - 1];
      const ax = p0[0], ay = p0[1], bx = pm[0], by = pm[1], cx = p1[0], cy = p1[1];
      const d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
      if (Math.abs(d) > 1e-3) {
        const ux = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / d;
        const uy = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / d;
        const r = Math.hypot(ax - ux, ay - uy);
        if (r > 8 && r < 260) {
          let maxErr = 0;
          for (const p of pts) maxErr = Math.max(maxErr, Math.abs(Math.hypot(p[0] - ux, p[1] - uy) - r));
          if (maxErr < 2.5) arcCenter = { cx: ux, cy: uy, r };
        }
      }
    }
  }

  if (!pts.length) pts = [[128, 128]];
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  let sx = 0, sy = 0, length = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x, y] = pts[i];
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    sx += x; sy += y;
    if (i > 0) length += Math.hypot(x - pts[i - 1][0], y - pts[i - 1][1]);
  }
  const cx = sx / pts.length, cy = sy / pts.length;
  const w = maxX - minX, h = maxY - minY;

  // Signed area if closed (or if virtually closed)
  let area = 0;
  for (let i = 0; i + 1 < pts.length; i++) {
    area += pts[i][0] * pts[i + 1][1] - pts[i + 1][0] * pts[i][1];
  }
  area = Math.abs(area) / 2;

  // PCA principal axis
  let cxx = 0, cyy = 0, cxy = 0;
  for (const [x, y] of pts) {
    const dx = x - cx, dy = y - cy;
    cxx += dx * dx; cyy += dy * dy; cxy += dx * dy;
  }
  cxx /= pts.length; cyy /= pts.length; cxy /= pts.length;
  const angle = 0.5 * Math.atan2(2 * cxy, cxx - cyy); // radians
  const tr = cxx + cyy, det = cxx * cyy - cxy * cxy;
  const disc = Math.sqrt(Math.max(0, tr * tr / 4 - det));
  const l1 = tr / 2 + disc, l2 = Math.max(1e-6, tr / 2 - disc);
  const eccentricity = Math.sqrt(Math.max(0, 1 - l2 / Math.max(1e-6, l1)));

  // Endpoints & end-tangents for open strokes
  const p0 = pts[0], p1 = pts[pts.length - 1];
  const virtuallyClosed = closed || Math.hypot(p0[0] - p1[0], p0[1] - p1[1]) < 2;
  const unit = (ax, ay, bx, by) => {
    const l = Math.hypot(bx - ax, by - ay) || 1;
    return [(bx - ax) / l, (by - ay) / l];
  };
  const t0 = pts.length > 1 ? unit(pts[1][0], pts[1][1], p0[0], p0[1]) : [0, 0];
  const t1 = pts.length > 1 ? unit(pts[pts.length - 2][0], pts[pts.length - 2][1], p1[0], p1[1]) : [0, 0];

  const isFilledDot = attrs.fill !== 'none' && !attrs.stroke && tag === 'circle' && circleR <= 20;
  const isSlash = tag === 'line' && length > 160 && Math.abs(Math.abs(Math.atan2(p1[1] - p0[1], p1[0] - p0[0])) - Math.PI / 4) < 0.35 && Math.hypot(cx - 128, cy - 128) < 35;

  return {
    tag, attrs, raw: el.raw, pts,
    closed: virtuallyClosed, isCircle, circleR, isFilledDot, isSlash, arcCenter,
    bbox: { minX, minY, maxX, maxY, w, h },
    cx, cy, area, length, angle, eccentricity,
    p0, p1, t0, t1,
  };
}

function pointInPoly(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
    const intersect = ((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / ((yj - yi) || 1e-9) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

function distToSegment(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const len2 = dx * dx + dy * dy;
  let t = len2 > 1e-9 ? ((px - ax) * dx + (py - ay) * dy) / len2 : 0;
  t = Math.max(0, Math.min(1, t));
  const qx = ax + t * dx, qy = ay + t * dy;
  return { dist: Math.hypot(px - qx, py - qy), pt: [qx, qy] };
}

function minDistPtToPoly(pt, poly) {
  let best = Infinity, bestPt = poly[0];
  for (let i = 0; i + 1 < poly.length; i++) {
    const r = distToSegment(pt[0], pt[1], poly[i][0], poly[i][1], poly[i + 1][0], poly[i + 1][1]);
    if (r.dist < best) { best = r.dist; bestPt = r.pt; }
  }
  if (poly.length === 1) {
    best = Math.hypot(pt[0] - poly[0][0], pt[1] - poly[0][1]);
    bestPt = poly[0];
  }
  return { dist: best, pt: bestPt };
}

function minDistPolyToPoly(a, b) {
  let best = Infinity, bestPt = a[0];
  const stepA = Math.max(1, Math.floor(a.length / 28));
  for (let i = 0; i < a.length; i += stepA) {
    const r = minDistPtToPoly(a[i], b);
    if (r.dist < best) { best = r.dist; bestPt = [(a[i][0] + r.pt[0]) / 2, (a[i][1] + r.pt[1]) / 2]; }
  }
  return { dist: best, pt: bestPt };
}

// Parse icons.ts metadata
const iconsTs = fs.readFileSync(`${CORE}/src/icons.ts`, 'utf8');
const metaMap = new Map();
for (const block of iconsTs.split(/\n  \{\n/).slice(1)) {
  const name = block.match(/name:\s*"([^"]+)"/)?.[1];
  if (!name) continue;
  const cats = [...block.matchAll(/IconCategory\.([A-Z_]+)/g)].map(m => m[1]);
  const figma = block.match(/FigmaCategory\.([A-Z_]+)/)?.[1] || '';
  const tagsMatch = block.match(/tags:\s*\[([\s\S]*?)\]/);
  const tags = tagsMatch ? [...tagsMatch[1].matchAll(/"([^"]+)"/g)].map(m => m[1]) : [];
  metaMap.set(name, { cats, figma, tags });
}

// --- 2. Kinematic Rig & Verb Compiler ---
function compileRig(name) {
  const regSvg = fs.readFileSync(`${CORE}/raw/regular/${name}.svg`, 'utf8');
  const duoSvg = fs.readFileSync(`${CORE}/raw/duotone/${name}-duotone.svg`, 'utf8');
  const regEls = parseSvgEls(regSvg).map((e, i) => ({ idx: i, ...sampleElement(e) }));
  const duoTones = parseSvgEls(duoSvg).filter(e => e.attrs.opacity === '0.2').map(sampleElement);
  const meta = metaMap.get(name) || { cats: [], figma: '', tags: [] };
  const tokens = new Set([...name.split('-'), ...meta.tags.flatMap(t => t.toLowerCase().split(/[\s-]+/))]);

  // Overall icon bbox
  let gMinX = 256, gMinY = 256, gMaxX = 0, gMaxY = 0;
  for (const e of regEls) {
    gMinX = Math.min(gMinX, e.bbox.minX); gMinY = Math.min(gMinY, e.bbox.minY);
    gMaxX = Math.max(gMaxX, e.bbox.maxX); gMaxY = Math.max(gMaxY, e.bbox.maxY);
  }
  const gCx = (gMinX + gMaxX) / 2, gCy = (gMinY + gMaxY) / 2;

  // Step A: Identify chassis / primary container using closed area OR duotone opacity=0.2 oracle
  const tonePoly = duoTones.length ? duoTones.reduce((a, b) => (b.area > a.area ? b : a)) : null;

  let chassisIdx = -1;
  let bestScore = -1;
  for (const e of regEls) {
    if (e.isSlash || e.isFilledDot) continue;
    let score = e.closed ? e.area : e.bbox.w * e.bbox.h * 0.35;
    // Boost if this element's boundary matches the duotone tone silhouette
    if (tonePoly) {
      let onBoundary = 0;
      for (const p of e.pts) {
        if (minDistPtToPoly(p, tonePoly.pts).dist < 6) onBoundary++;
      }
      const frac = onBoundary / e.pts.length;
      if (frac > 0.65) score += tonePoly.area * frac * 1.5;
    }
    if (score > bestScore) { bestScore = score; chassisIdx = e.idx; }
  }
  const chassis = chassisIdx >= 0 ? regEls[chassisIdx] : regEls[0];
  const containerPoly = (tonePoly && tonePoly.area > 400) ? tonePoly.pts : (chassis?.closed ? chassis.pts : null);

  // Step B: Detect structural series (concentric arcs, radial spokes, parallel bars/lines)
  const roles = new Array(regEls.length).fill(null);
  const joints = [];

  // B1. Slash overlay
  for (const e of regEls) {
    if (e.isSlash && (name.includes('slash') || tokens.has('mute') || tokens.has('disabled') || tokens.has('off'))) {
      roles[e.idx] = { role: 'slash', joint: 'draw', origin: [Math.round(e.p0[0]), Math.round(e.p0[1])] };
    }
  }

  // B2. Concentric arcs (e.g. wifi-high, speaker-high, broadcast, rss, radio)
  const arcEls = regEls.filter(e => !roles[e.idx] && e.arcCenter);
  let hasWaveSeries = false;
  if (arcEls.length >= 2) {
    // Group arcs sharing a center within 18px
    for (const a of arcEls) {
      const group = arcEls.filter(b => Math.hypot(a.arcCenter.cx - b.arcCenter.cx, a.arcCenter.cy - b.arcCenter.cy) < 18);
      if (group.length >= 2) {
        // Also find any focal dot near the shared center
        const fx = group.reduce((s, g) => s + g.arcCenter.cx, 0) / group.length;
        const fy = group.reduce((s, g) => s + g.arcCenter.cy, 0) / group.length;
        const focusDot = regEls.find(e => !roles[e.idx] && e.isCircle && Math.hypot(e.cx - fx, e.cy - fy) < 28 && e.circleR < 24);
        group.sort((u, v) => u.arcCenter.r - v.arcCenter.r);
        if (focusDot) roles[focusDot.idx] = { role: 'emitter', joint: 'pulse', origin: [Math.round(focusDot.cx), Math.round(focusDot.cy)] };
        group.forEach((g, rank) => {
          roles[g.idx] = { role: 'wave', rank, total: group.length, joint: 'radiate', origin: [Math.round(fx), Math.round(fy)] };
        });
        hasWaveSeries = true;
        break;
      }
    }
  }

  // B3. Radial spokes around a shared center (e.g. sun, asterisk, flower, spinner)
  const openLines = regEls.filter(e => !roles[e.idx] && e.tag === 'line' && e.length < 110);
  let hasSpokes = false;
  if (openLines.length >= 4) {
    // Check if lines point radially toward a common center (within 15px)
    const centerCandidates = regEls.filter(e => e.isCircle && e.circleR >= 16);
    const [rcx, rcy] = centerCandidates.length ? [centerCandidates[0].cx, centerCandidates[0].cy] : [gCx, gCy];
    const radialLines = openLines.filter(l => {
      const vx = l.p1[0] - l.p0[0], vy = l.p1[1] - l.p0[1];
      const ux = l.cx - rcx, uy = l.cy - rcy;
      const dot = Math.abs(vx * ux + vy * uy) / ((Math.hypot(vx, vy) * Math.hypot(ux, uy)) || 1);
      return dot > 0.92;
    });
    if (radialLines.length >= 4) {
      radialLines.sort((a, b) => Math.atan2(a.cy - rcy, a.cx - rcx) - Math.atan2(b.cy - rcy, b.cx - rcx));
      radialLines.forEach((l, rank) => {
        roles[l.idx] = { role: 'spoke', rank, total: radialLines.length, joint: 'radiate', origin: [Math.round(rcx), Math.round(rcy)] };
      });
      hasSpokes = true;
    }
  }

  // B4. Parallel bars / lines series (e.g. list, cell-signal, equalizer, align, chart-bar, trash ribs)
  // First classify interior vs attached vs floating relative to chassis/container!
  if (chassis && !roles[chassis.idx]) {
    roles[chassis.idx] = { role: 'chassis', joint: 'body', origin: [Math.round(chassis.cx), Math.round(chassis.cy)] };
  }

  for (const e of regEls) {
    if (roles[e.idx]) continue;
    // Check containment inside containerPoly
    let insideFrac = 0;
    if (containerPoly && e.idx !== chassisIdx) {
      let inside = 0;
      for (const p of e.pts) if (pointInPoly(p[0], p[1], containerPoly)) inside++;
      insideFrac = inside / e.pts.length;
    }
    const d0 = chassis ? minDistPtToPoly(e.p0, chassis.pts) : { dist: 999, pt: e.p0 };
    const d1 = chassis ? minDistPtToPoly(e.p1, chassis.pts) : { dist: 999, pt: e.p1 };
    const touch0 = d0.dist < 5, touch1 = d1.dist < 5;
    const minBody = chassis ? minDistPolyToPoly(e.pts, chassis.pts) : { dist: 999, pt: [e.cx, e.cy] };

    if (insideFrac >= 0.75 && !touch0 && !touch1) {
      // Strictly interior floating part (e.g. eye pupil, camera lens, trash ribs, gear hole)
      const isLens = e.isCircle && e.circleR >= 16;
      roles[e.idx] = {
        role: isLens ? 'core-lens' : 'interior',
        joint: isLens ? 'iris' : 'follow',
        origin: [Math.round(e.cx), Math.round(e.cy)],
      };
    } else if (!e.closed && touch0 && touch1) {
      // Both endpoints touch chassis! Check end-tangent alignment & position
      const dotT = e.t0[0] * e.t1[0] + e.t0[1] * e.t1[1];
      const belowChassis = e.cy > chassis.bbox.maxY - 8;
      const aboveChassis = e.cy < chassis.bbox.minY + 12;
      if (belowChassis && e.bbox.w < chassis.bbox.w * 0.7) {
        // Hanging underneath chassis (e.g. bell clapper!)
        roles[e.idx] = {
          role: 'pendulum',
          joint: 'pendulum',
          origin: [Math.round((e.p0[0] + e.p1[0]) / 2), Math.round((e.p0[1] + e.p1[1]) / 2)],
        };
      } else if (aboveChassis && dotT > 0.7) {
        // Parallel prongs seated into top of chassis (e.g. lock shackle, trash handle, bag handle!)
        // Check if it sits on a top lid bar (like trash handle on top line) vs directly on body (lock shackle)
        roles[e.idx] = {
          role: 'shackle',
          joint: 'slide',
          axis: [Math.round(-e.t0[0] * 100) / 100, Math.round(-e.t0[1] * 100) / 100],
          origin: [Math.round(e.cx), Math.round(Math.max(e.p0[1], e.p1[1]))],
        };
      } else if (aboveChassis) {
        roles[e.idx] = {
          role: 'lid',
          joint: 'hinge',
          origin: [Math.round(e.bbox.maxX), Math.round(e.bbox.maxY)],
        };
      } else {
        roles[e.idx] = {
          role: 'attached-arc',
          joint: 'pivot',
          origin: [Math.round((d0.pt[0] + d1.pt[0]) / 2), Math.round((d0.pt[1] + d1.pt[1]) / 2)],
        };
      }
    } else if (!e.closed && (touch0 !== touch1)) {
      // Single-point contact (classic hinge / lever / clock hand / arrow shaft!)
      const pivot = touch0 ? d0.pt : d1.pt;
      roles[e.idx] = {
        role: 'lever',
        joint: 'hinge',
        origin: [Math.round(pivot[0]), Math.round(pivot[1])],
      };
    } else if (minBody.dist < 6 && e.bbox.maxY <= chassis.bbox.minY + 12 && e.bbox.h < 28 && e.bbox.w > chassis.bbox.w * 0.7) {
      // Horizontal lid bar sitting right on top rim of chassis (e.g. trash lid bar!)
      roles[e.idx] = {
        role: 'lid',
        joint: 'hinge',
        origin: [Math.round(e.bbox.maxX), Math.round(e.cy)],
      };
    } else if (minBody.dist < 6) {
      // Touches chassis along edge (e.g. attached handle/wing/part)
      roles[e.idx] = {
        role: 'attached',
        joint: 'hinge',
        origin: [Math.round(minBody.pt[0]), Math.round(minBody.pt[1])],
      };
    } else {
      // Detached satellite / floating detail / parallel bar
      roles[e.idx] = {
        role: 'satellite',
        joint: 'float',
        origin: [Math.round(e.cx), Math.round(e.cy)],
      };
    }
  }

  // B5. Merge lid-coupled parts (e.g. trash handle sitting directly on top of lid bar -> inherits lid hinge!)
  const lidIdx = roles.findIndex(r => r?.role === 'lid');
  if (lidIdx >= 0) {
    const lidEl = regEls[lidIdx];
    for (const e of regEls) {
      if (e.idx === lidIdx || e.idx === chassisIdx) continue;
      if (roles[e.idx]?.role === 'satellite' || roles[e.idx]?.role === 'shackle') {
        const dLid = minDistPolyToPoly(e.pts, lidEl.pts).dist;
        if (dLid < 6 && e.bbox.maxY <= lidEl.bbox.maxY + 6) {
          roles[e.idx] = { role: 'lid', joint: 'hinge', origin: roles[lidIdx].origin };
        }
      }
    }
  }

  // B6. Detect parallel series among remaining satellites/interiors/chassis-less open icons (e.g. cell-signal, list, bars)
  const parallelCandidates = regEls.filter(e =>
    !roles[e.idx] || roles[e.idx].role === 'satellite' || (regEls.every(x => !x.closed) && roles[e.idx].role === 'chassis')
  );
  let hasParallelSeries = false;
  if (parallelCandidates.length >= 2) {
    // Check if all have similar orientation (within 12 deg)
    const refA = parallelCandidates[0].angle;
    const sameAngle = parallelCandidates.filter(e => {
      let da = Math.abs(e.angle - refA);
      if (da > Math.PI / 2) da = Math.PI - da;
      return da < 0.22 && e.eccentricity > 0.7;
    });
    if (sameAngle.length >= 2 && sameAngle.length >= Math.min(3, regEls.length)) {
      // Order along perpendicular axis
      const nx = -Math.sin(refA), ny = Math.cos(refA);
      sameAngle.sort((a, b) => (a.cx * nx + a.cy * ny) - (b.cx * nx + b.cy * ny));
      sameAngle.forEach((e, rank) => {
        roles[e.idx] = { role: 'bar', rank, total: sameAngle.length, joint: 'stagger', origin: [Math.round(e.cx), Math.round(e.cy)] };
      });
      hasParallelSeries = true;
    }
  }

  // Step C: Whole-icon geometric properties (heading, symmetry, anchor)
  const allPts = regEls.flatMap(e => e.pts);
  // Flat base check: points within 4px of gMaxY spanning >= 45% of width
  const basePts = allPts.filter(p => p[1] >= gMaxY - 4);
  const baseSpan = basePts.length ? (Math.max(...basePts.map(p => p[0])) - Math.min(...basePts.map(p => p[0]))) : 0;
  const isGrounded = baseSpan >= (gMaxX - gMinX) * 0.45 && gMaxY >= 190;

  // Top narrow anchor check (hanging objects like bell, coat-hanger, bookmark, lamp-pendant, ornament)
  const topPts = allPts.filter(p => p[1] <= gMinY + 12);
  const topSpan = topPts.length ? (Math.max(...topPts.map(p => p[0])) - Math.min(...topPts.map(p => p[0]))) : 256;
  const isTopHung = topSpan < (gMaxX - gMinX) * 0.42 && !isGrounded;

  // True rotational k-fold symmetry (k=5..8, excluding plain rectangles/boxes!):
  // Check actual point-set self-overlap after rotating by 2*pi/k around (gCx, gCy).
  const isNearRect = regEls.some(e => e.tag === 'rect' && e.bbox.w > 80 && e.bbox.h > 80);
  let bestRotK = 0, bestRotErr = Infinity;
  if (!isNearRect && Math.abs((gMaxX - gMinX) - (gMaxY - gMinY)) < 24) {
    const sampleStep = Math.max(1, Math.floor(allPts.length / 60));
    const sub = allPts.filter((_, idx) => idx % sampleStep === 0);
    for (const k of [5, 6, 8]) {
      const ang = (2 * Math.PI) / k, ca = Math.cos(ang), sa = Math.sin(ang);
      let errSum = 0;
      for (const [x, y] of sub) {
        const rx = gCx + (x - gCx) * ca - (y - gCy) * sa;
        const ry = gCy + (x - gCx) * sa + (y - gCy) * ca;
        let md = Infinity;
        for (const [qx, qy] of sub) {
          const d = Math.hypot(rx - qx, ry - qy);
          if (d < md) md = d;
        }
        errSum += md;
      }
      const meanErr = errSum / sub.length;
      if (meanErr < bestRotErr) { bestRotErr = meanErr; bestRotK = k; }
    }
  }
  const isRadialSymmetric = bestRotErr < 7.5 && !(regEls.length === 1 && regEls[0].isCircle);

  // Directional heading vector (for arrows, carets, planes, rockets, sends, pointers)
  let heading = null;
  if (tokens.has('right') || tokens.has('next') || tokens.has('forward')) heading = [1, 0];
  else if (tokens.has('left') || tokens.has('back') || tokens.has('previous')) heading = [-1, 0];
  else if (tokens.has('up') || tokens.has('upload') || tokens.has('rocket') || tokens.has('takeoff')) heading = [0, -1];
  else if (tokens.has('down') || tokens.has('download') || tokens.has('landing')) heading = [0, 1];
  else if (tokens.has('up-right') || (tokens.has('up') && tokens.has('right')) || tokens.has('tilt') || tokens.has('send')) heading = [0.71, -0.71];
  else if (tokens.has('up-left') || (tokens.has('up') && tokens.has('left'))) heading = [-0.71, -0.71];
  else if (tokens.has('down-right') || (tokens.has('down') && tokens.has('right'))) heading = [0.71, 0.71];
  else if (tokens.has('down-left') || (tokens.has('down') && tokens.has('left'))) heading = [-0.71, 0.71];

  // Step D: Verb Selection (16 physical excitation verbs — clean priority from structure + semantics)
  const hasRole = r => roles.some(x => x?.role === r);
  const hasAny = list => list.some(t => tokens.has(t));
  let verb = 'squish';
  let anchor = [Math.round(gCx), Math.round(gCy)];
  let tier = 'articulated'; // articulated | directed | grounded-single

  if (hasRole('slash')) {
    verb = 'slash';
  } else if (hasWaveSeries || hasSpokes) {
    verb = 'radiate';
  } else if (hasRole('pendulum') || hasAny(['bell', 'alarm', 'metronome', 'pendulum', 'swing', 'chime', 'notification'])) {
    verb = 'ring';
    anchor = [Math.round(gCx), Math.round(gMinY + 6)];
  } else if (hasRole('lid') || hasAny(['trash', 'bin', 'garbage', 'delete', 'mailbox', 'envelope', 'treasure', 'box'])) {
    verb = 'hinge';
    anchor = [Math.round(gCx), Math.round(gMaxY)];
  } else if (hasRole('shackle') || hasAny(['lock', 'unlock', 'padlock', 'key', 'plug', 'syringe', 'stamp', 'hammer', 'gavel'])) {
    verb = 'plunge';
    anchor = [Math.round(gCx), Math.round(gMaxY)];
  } else if (hasAny(['eye', 'blink', 'vision', 'look', 'watch']) && hasRole('core-lens')) {
    verb = 'blink';
  } else if (hasRole('core-lens') && hasAny(['camera', 'aperture', 'lens', 'focus', 'target', 'crosshair', 'record'])) {
    verb = 'shutter';
  } else if (hasAny(['gear', 'cog', 'wheel', 'fan', 'spinner', 'compass', 'steering', 'vinyl', 'disc', 'cd', 'refresh', 'sync', 'clockwise', 'arrows-clockwise', 'recycle', 'atom', 'snowflake', 'asterisk', 'propeller', 'windmill', 'aperture', 'yin-yang']) || isRadialSymmetric) {
    verb = 'spin';
  } else if (hasAny(['clock', 'timer', 'watch', 'stopwatch', 'gauge', 'speedometer', 'tachometer', 'metronome', 'compass']) && hasRole('lever')) {
    verb = 'tick';
  } else if (heading || hasAny(['arrow', 'caret', 'airplane', 'plane', 'rocket', 'paper-plane', 'navigation', 'send', 'share', 'fast-forward', 'rewind', 'skip', 'play', 'cursor', 'pointer', 'car', 'truck', 'train', 'bus', 'bicycle', 'scooter', 'boat', 'ship', 'meteor'])) {
    verb = 'thrust';
    if (!heading) {
      // Infer heading from sharpest/farthest point from centroid
      let farPt = allPts[0], maxD = 0;
      for (const p of allPts) {
        const d = Math.hypot(p[0] - gCx, p[1] - gCy);
        if (d > maxD) { maxD = d; farPt = p; }
      }
      const l = Math.hypot(farPt[0] - gCx, farPt[1] - gCy) || 1;
      heading = [Math.round(((farPt[0] - gCx) / l) * 100) / 100, Math.round(((farPt[1] - gCy) / l) * 100) / 100];
    }
  } else if (hasAny(['heart', 'pulse', 'heartbeat', 'activity', 'fire', 'flame', 'sparkle', 'magic', 'star', 'lightning', 'bolt', 'flash', 'battery', 'charging', 'sun', 'moon', 'brain', 'lungs', 'first-aid'])) {
    verb = 'beat';
  } else if (hasParallelSeries || hasAny(['list', 'align', 'text', 'chart', 'equalizer', 'sliders', 'faders', 'signal', 'bars', 'waveform', 'kanban', 'rows', 'columns', 'stack', 'layers'])) {
    verb = 'cascade';
  } else if (hasAny(['check', 'x', 'plus', 'minus', 'pen', 'pencil', 'edit', 'signature', 'scribble', 'wave', 'path', 'bezier', 'line', 'code', 'terminal', 'brackets', 'math', 'number']) || regEls.every(e => !e.closed)) {
    verb = 'draw';
  } else if (hasAny(['hand', 'waving', 'thumbs', 'peace', 'clap', 'flag', 'pennant', 'wind', 'leaf', 'feather', 'fish', 'bird', 'butterfly', 'dog', 'cat', 'bug', 'ghost', 'smiley', 'face', 'user', 'person'])) {
    verb = 'wiggle';
    anchor = isGrounded ? [Math.round(gCx), Math.round(gMaxY)] : [Math.round(gCx), Math.round(gCy)];
  } else if (hasAny(['book', 'notebook', 'bookmark', 'page', 'file', 'document', 'card', 'credit-card', 'ticket', 'calendar', 'newspaper', 'note', 'clipboard', 'folder', 'wallet', 'tag', 'envelope', 'door', 'window', 'flip'])) {
    verb = 'flip';
    anchor = isTopHung ? [Math.round(gCx), Math.round(gMinY + 8)] : [Math.round(gCx), Math.round(gMaxY)];
  } else if (isTopHung) {
    verb = 'ring';
    anchor = [Math.round(gCx), Math.round(gMinY + 6)];
  } else if (hasAny(['cloud', 'balloon', 'parachute', 'drop', 'rain', 'snow', 'umbrella', 'anchor', 'buoy', 'planet', 'globe', 'earth', 'ufo', 'drone', 'helicopter'])) {
    verb = 'float';
  } else {
    verb = 'squish';
    anchor = isGrounded ? [Math.round(gCx), Math.round(gMaxY)] : [Math.round(gCx), Math.round(gCy)];
  }

  // Classify rig richness tier
  const nonChassisActive = roles.filter(r => r && r.role !== 'chassis').length;
  if (nonChassisActive >= 1) tier = 'articulated';
  else if (verb !== 'squish' || isGrounded || isTopHung || isRadialSymmetric || heading) tier = 'directed-single';
  else tier = 'generic-fallback';

  // Transition mode from audit overlap + open/closed topology
  const ov = AUDIT[name] ?? 1;
  const transitionMode = ov < 0.62 ? 'bloom-stroke' : (regEls.length === 1 ? 'direct-fill' : 'part-wave');

  // Compact serialized rig (what ships per icon)
  const compactParts = roles
    .map((r, i) => ({ i, r: r?.role?.[0] || 'c', o: r?.origin, k: r?.rank }))
    .filter(p => p.r !== 'c' || roles.length === 1);

  return {
    name,
    verb,
    tier,
    transitionMode,
    overlap: ov,
    partCount: regEls.length,
    anchor,
    heading,
    roles,
    compact: { v: verb, a: anchor, ...(heading ? { h: heading } : {}), m: transitionMode[0], p: compactParts },
  };
}

const files = fs.readdirSync(`${CORE}/raw/regular`).filter(f => f.endsWith('.svg')).sort();
const results = files.map(f => compileRig(f.slice(0, -4)));

// Aggregate statistics
const verbCounts = {};
const tierCounts = {};
const modeCounts = {};
const roleCounts = {};
const signatureSet = new Set();

for (const r of results) {
  verbCounts[r.verb] = (verbCounts[r.verb] || 0) + 1;
  tierCounts[r.tier] = (tierCounts[r.tier] || 0) + 1;
  modeCounts[r.transitionMode] = (modeCounts[r.transitionMode] || 0) + 1;
  for (const rl of r.roles) if (rl) roleCounts[rl.role] = (roleCounts[rl.role] || 0) + 1;
  // Quantized behavioral signature: verb + part-role multiset + quantized anchor/heading
  const sig = `${r.verb}|${r.roles.map(x => x?.role).sort().join(',')}|${Math.round(r.anchor[0] / 32)},${Math.round(r.anchor[1] / 32)}|${r.heading ? r.heading.join(',') : ''}`;
  signatureSet.add(sig);
}

// Compute pairwise probability two random icons in the SAME category have distinct behavioral signatures
const byCat = {};
for (const r of results) {
  const m = metaMap.get(r.name);
  const cat = m?.cats[0] || 'OTHER';
  (byCat[cat] ||= []).push(r);
}
let sameCatPairs = 0, distinctCatPairs = 0;
for (const list of Object.values(byCat)) {
  for (let i = 0; i < list.length; i++) {
    const si = `${list[i].verb}|${list[i].roles.map(x => x?.role).sort().join(',')}|${Math.round(list[i].anchor[0] / 32)},${Math.round(list[i].anchor[1] / 32)}`;
    for (let j = i + 1; j < list.length; j++) {
      const sj = `${list[j].verb}|${list[j].roles.map(x => x?.role).sort().join(',')}|${Math.round(list[j].anchor[0] / 32)},${Math.round(list[j].anchor[1] / 32)}`;
      sameCatPairs++;
      if (si !== sj) distinctCatPairs++;
    }
  }
}

// Measure serialized byte size of all 1,512 rigs
const compactBundle = JSON.stringify(Object.fromEntries(results.map(r => [r.name, r.compact])));
const rawBytes = Buffer.byteLength(compactBundle);
const gzBytes = zlib.gzipSync(compactBundle, { level: 9 }).length;

// Spot-check the 12 prototype hand-tuned icons + wifi-high + obscure long-tail icons
const inspect = [
  'bell', 'trash', 'wifi-high', 'lock-simple', 'eye', 'camera', 'gear', 'heart', 'star',
  'bookmark-simple', 'folder', 'paper-plane-tilt', 'image',
  // Obscure / long-tail icons nobody would hand-tune
  'metronome', 'coat-hanger', 'lighthouse', 'acorn', 'gavel', 'air-traffic-control',
  'crane-tower', 'scales', 'windsock', 'parachute', 'anchor', 'compass-rose', 'cactus', 'windmill', 'binoculars'
];

const spotChecks = inspect.map(n => {
  const r = results.find(x => x.name === n);
  return r ? {
    name: r.name, verb: r.verb, tier: r.tier, mode: r.transitionMode,
    anchor: r.anchor, heading: r.heading,
    parts: r.roles.map((x, i) => `${i}:${x?.role}(${x?.joint}@${x?.origin?.join(',')})`),
  } : { name: n, missing: true };
});

console.log(JSON.stringify({
  totalIcons: results.length,
  tierCounts,
  verbCounts: Object.fromEntries(Object.entries(verbCounts).sort((a, b) => b[1] - a[1])),
  modeCounts,
  roleCounts: Object.fromEntries(Object.entries(roleCounts).sort((a, b) => b[1] - a[1])),
  uniqueBehavioralSignatures: signatureSet.size,
  sameCategoryDistinctRate: +((100 * distinctCatPairs) / sameCatPairs).toFixed(2),
  rigPayloadBytes: {
    totalRaw: rawBytes,
    totalGzip: gzBytes,
    perIconRaw: +(rawBytes / results.length).toFixed(1),
    perIconGzip: +(gzBytes / results.length).toFixed(1),
  },
  spotChecks,
}, null, 2));
