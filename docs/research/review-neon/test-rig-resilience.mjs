// Test C: Does the combined design's rig compiler (astra/action.mjs + score.mjs) survive Phosphor art updates?
// Tests: (1) cross-weight official Phosphor art (thin, light, bold), (2) SVGO convertShapeToPath,
// (3) +-2px and +-4px artist nudges, (4) element DOM reorder (tracking p.i index drift),
// and (5) corpus articulation census (true joints vs stagger vs whole-body).
import fs from 'node:fs';
import { browser, names, art, raw } from '../astra/browser.mjs';
import { intent } from '../astra/verbs.mjs';
import { rig } from '../astra/action.mjs';
import { geometry } from '../astra/score.mjs';

const t0 = Date.now();
const EL_RE = /<(path|circle|rect|line|polyline|polygon|ellipse)\b([^>]*)\/>/g;
const ATTR_RE = /([\w:-]+)="([^"]*)"/g;

function shapeToPath(svg) {
  return svg.replace(EL_RE, (full, tag, rest) => {
    const a = Object.fromEntries([...rest.matchAll(ATTR_RE)].map(m => [m[1], m[2]]));
    if (tag === 'rect' && a.width === '256' && a.height === '256' && a.fill === 'none') return full;
    if (tag === 'path') return full;
    const v = k => +(a[k] || 0);
    let d = '';
    if (tag === 'line') d = `M${v('x1')},${v('y1')}L${v('x2')},${v('y2')}`;
    else if (tag === 'circle') { const cx = v('cx'), cy = v('cy'), r = v('r'); d = `M${cx + r},${cy}A${r},${r},0,1,1,${cx - r},${cy}A${r},${r},0,1,1,${cx + r},${cy}Z`; }
    else if (tag === 'ellipse') { const cx = v('cx'), cy = v('cy'), rx = v('rx'), ry = v('ry'); d = `M${cx + rx},${cy}A${rx},${ry},0,1,1,${cx - rx},${cy}A${rx},${ry},0,1,1,${cx + rx},${cy}Z`; }
    else if (tag === 'polyline' || tag === 'polygon') d = 'M' + a.points + (tag === 'polygon' ? 'Z' : '');
    else if (tag === 'rect') {
      const x = v('x'), y = v('y'), w = v('width'), h = v('height');
      const rx = Math.min(w / 2, a.rx != null ? v('rx') : v('ry')), ry = Math.min(h / 2, a.ry != null ? v('ry') : v('rx'));
      d = rx
        ? `M${x + rx},${y}H${x + w - rx}A${rx},${ry},0,0,1,${x + w},${y + ry}V${y + h - ry}A${rx},${ry},0,0,1,${x + w - rx},${y + h}H${x + rx}A${rx},${ry},0,0,1,${x},${y + h - ry}V${y + ry}A${rx},${ry},0,0,1,${x + rx},${y}Z`
        : `M${x},${y}H${x + w}V${y + h}H${x}Z`;
    }
    const keep = Object.entries(a)
      .filter(([k]) => !['x', 'y', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'r', 'rx', 'ry', 'width', 'height', 'points'].includes(k))
      .map(([k, val]) => `${k}="${val}"`).join(' ');
    return `<path d="${d}"${keep ? ' ' + keep : ''}/>`;
  });
}

async function extractParts(page, svgs) {
  return page.evaluate(rows => {
    const box = document.createElement('div');
    box.style = 'position:absolute;visibility:hidden;width:256px';
    box.innerHTML = rows.join('');
    document.body.append(box);
    const all = [...box.children].map(svg => {
      const kids = [...svg.children].filter(el => !(el.tagName === 'rect' && el.getAttribute('width') === '256' && el.getAttribute('height') === '256'));
      return kids.map((p, i) => {
        const b = p.getBBox(), matrix = p.transform.baseVal.consolidate()?.matrix;
        const pts = [0, 1].flatMap(dx => [0, 1].map(dy => new DOMPoint(b.x + dx * b.width, b.y + dy * b.height).matrixTransform(matrix || {})));
        const xs = pts.map(q => q.x), ys = pts.map(q => q.y);
        const l = Math.min(...xs), r = Math.max(...xs), t = Math.min(...ys), bot = Math.max(...ys);
        return { key: p.outerHTML, tag: p.tagName, i, l, r, t, b: bot, x: (l + r) / 2, y: (t + bot) / 2 };
      });
    });
    box.remove();
    return all;
  }, svgs);
}

function runRigAll(partsByIcon, baseTracks = null) {
  const throws = [], degraded = [], trackDiff = [], pivotShift = [], indexDrift = [];
  for (let i = 0; i < names.length; i++) {
    const n = names[i], v = intent(n);
    let tr;
    try {
      tr = rig(n, v, partsByIcon[i]);
    } catch (e) {
      throws.push({ name: n, verb: v, err: e.message });
      continue;
    }
    if (!baseTracks) continue;
    const base = baseTracks[i];
    const baseSplit = base.some(r => r[0] >= 0), curSplit = tr.some(r => r[0] >= 0);
    if (baseSplit && !curSplit) degraded.push({ name: n, verb: v, from: base.length, to: tr.length });
    if (base.length !== tr.length) trackDiff.push({ name: n, verb: v, from: base.length, to: tr.length });
    const maxShift = Math.max(...tr.slice(0, base.length).map((r, k) => Math.hypot(r[1] - base[k][1], r[2] - base[k][2])));
    if (maxShift > 8) pivotShift.push({ name: n, verb: v, shift: +maxShift.toFixed(1) });
    if (base.length === tr.length && tr.some((r, k) => r[0] !== base[k][0])) {
      indexDrift.push({ name: n, verb: v });
    }
  }
  return { throws, degraded, trackDiff, pivotShift, indexDrift };
}

function jitterParts(partsByIcon, delta) {
  let seed = 42;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return (seed / 0xffffffff) * 2 - 1; };
  return partsByIcon.map(ps => ps.map(p => {
    const dl = rnd() * delta, dr = rnd() * delta, dt = rnd() * delta, db = rnd() * delta;
    const l = p.l + dl, r = Math.max(l, p.r + dr), t = p.t + dt, b = Math.max(t, p.b + db);
    return { ...p, l, r, t, b, x: (l + r) / 2, y: (t + b) / 2 };
  }));
}

function reverseOrder(partsByIcon) {
  return partsByIcon.map(ps => [...ps].reverse().map((p, idx) => ({ ...p, i: idx })));
}

await browser(async page => {
  const regParts = await geometry(page);
  const baseTracks = names.map((n, i) => rig(n, intent(n), regParts[i]));

  // 0. Corpus articulation census
  const mechVerbs = new Set(['ring', 'lid', 'emit', 'tick', 'unlock', 'sweep', 'turn']);
  const staggerVerbs = new Set(['spread', 'scan', 'type', 'flash', 'charge', 'broadcast', 'speak', 'build', 'deal', 'mark']);
  const carrierRe = /^(file|calendar|shield|folder|arrow-circle|arrow-square|caret-circle|number-circle|number-square|letter-circle|chat)-/;
  let wholeBody = 0, mechSplit = 0, carrierSplit = 0, staggerSplit = 0, singleEl = 0;
  const byVerb = {};
  for (let i = 0; i < names.length; i++) {
    const n = names[i], v = intent(n), tr = baseTracks[i];
    const split = tr.some(r => r[0] >= 0);
    byVerb[v] ??= { total: 0, split: 0 };
    byVerb[v].total++;
    if (split) byVerb[v].split++;
    if (regParts[i].length === 1) singleEl++;
    if (!split) wholeBody++;
    else if (carrierRe.test(n) && tr.every(r => r[0] >= 0) && !mechVerbs.has(v) && !staggerVerbs.has(v)) carrierSplit++;
    else if (mechVerbs.has(v)) mechSplit++;
    else if (carrierRe.test(n)) carrierSplit++;
    else staggerSplit++;
  }

  // 1. SVGO convertShapeToPath (100% visually identical)
  const svgoSvgs = art.map(([, r]) => shapeToPath(r));
  const svgoParts = await extractParts(page, svgoSvgs);
  const svgoRes = runRigAll(svgoParts, baseTracks);

  // 2. Coordinate nudges (+-2px, +-4px)
  const jit2Res = runRigAll(jitterParts(regParts, 2), baseTracks);
  const jit4Res = runRigAll(jitterParts(regParts, 4), baseTracks);

  // 3. Reversed DOM order (measures raw index drift in emitted tracks)
  const revRes = runRigAll(reverseOrder(regParts), baseTracks);

  // 4. Official Phosphor thin / light / bold weights
  const weights = {};
  for (const w of ['thin', 'light', 'bold']) {
    const wSvgs = names.map(n => raw(n, w));
    const wParts = await extractParts(page, wSvgs);
    const r = runRigAll(wParts, baseTracks);
    weights[w] = {
      throws: r.throws.length,
      throwSamples: r.throws.slice(0, 8),
      degraded: r.degraded.length,
      trackCountChanged: r.trackDiff.length,
      pivotShiftGt8px: r.pivotShift.length,
      indexChanged: r.indexDrift.length,
    };
  }

  const summarize = r => ({
    throws: r.throws.length,
    throwSamples: r.throws.slice(0, 12),
    degradedToWholeBody: r.degraded.length,
    degradedSamples: r.degraded.slice(0, 8),
    trackCountChanged: r.trackDiff.length,
    pivotShiftGt8px: r.pivotShift.length,
    rawIndexChanged: r.indexDrift.length,
  });

  const report = {
    elapsedSec: +((Date.now() - t0) / 1000).toFixed(1),
    corpusCensus: {
      total: names.length,
      singleElementIcons: singleEl,
      wholeBodyTransform: wholeBody,
      splitTotal: names.length - wholeBody,
      splitBreakdown: { mechanicalJoints: mechSplit, carrierBadgeRule: carrierSplit, genericStagger: staggerSplit },
      mechVerbCounts: Object.fromEntries([...mechVerbs].map(v => [v, byVerb[v]])),
    },
    svgoConvertShapeToPath: summarize(svgoRes),
    nudge2px: summarize(jit2Res),
    nudge4px: summarize(jit4Res),
    domReorder: summarize(revRes),
    officialWeights: weights,
  };
  fs.writeFileSync(new URL('rig-resilience.json', import.meta.url), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
});
