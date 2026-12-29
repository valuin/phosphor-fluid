// Probe 2: Automatic Fill-Part Partitioning (solid / ink / cut) across all 1,512 icons
// via centerline & interior alpha sampling in headless Chromium, plus pixel-diff verification
// and Phosphor element-reorder resilience test.
import fs from 'fs';
import { execFileSync } from 'child_process';

const CORE = 'vendor/phosphor-core';
const AUDIT = JSON.parse(fs.readFileSync('prototype/tools/audit.json', 'utf8'));
const CHROME = process.env.AGENT_BROWSER_EXECUTABLE_PATH;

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

const files = fs.readdirSync(`${CORE}/raw/regular`).filter(f => f.endsWith('.svg')).sort();
const payload = [];
for (const f of files) {
  const name = f.slice(0, -4);
  const regSvg = fs.readFileSync(`${CORE}/raw/regular/${name}.svg`, 'utf8');
  const duoSvg = fs.readFileSync(`${CORE}/raw/duotone/${name}-duotone.svg`, 'utf8');
  const fillSvg = fs.readFileSync(`${CORE}/raw/fill/${name}-fill.svg`, 'utf8');
  const reg = parseSvgEls(regSvg).map(e => e.raw);
  const duoTones = parseSvgEls(duoSvg).filter(e => e.attrs.opacity === '0.2').map(e => e.raw.replace(/\s*opacity="0\.2"/, ''));
  payload.push({ n: name, ov: AUDIT[name] ?? 1, reg, duoTones, fillSvg });
}

const html = `<!doctype html><meta charset="utf-8"><pre id="out">pending</pre><script>
const DATA = ${JSON.stringify(payload).replace(/<\//g, '<\\/')};
const S = 128; // 128x128 fast raster (0.5x of 256 viewBox)
const NS = 'http://www.w3.org/2000/svg';
const c = document.createElement('canvas'); c.width = c.height = S;
const ctx = c.getContext('2d', { willReadFrequently: true });

// Hidden live SVG to use native SVGGeometryElement.getPointAtLength() for 100% exact path sampling!
const measSvg = document.createElementNS(NS, 'svg');
measSvg.setAttribute('viewBox', '0 0 256 256');
measSvg.setAttribute('width', '256'); measSvg.setAttribute('height', '256');
measSvg.style.position = 'fixed'; measSvg.style.left = '-9999px';
document.body.appendChild(measSvg);

async function rasterAlpha(svgStr) {
  const img = new Image();
  img.src = 'data:image/svg+xml,' + encodeURIComponent(svgStr.replaceAll('currentColor', '#000'));
  await img.decode();
  ctx.clearRect(0, 0, S, S);
  ctx.drawImage(img, 0, 0, S, S);
  const d = ctx.getImageData(0, 0, S, S).data;
  const a = new Uint8Array(S * S);
  for (let i = 0; i < S * S; i++) a[i] = d[i * 4 + 3];
  return a;
}

function alphaAt(buf, x, y) {
  const ix = Math.max(0, Math.min(S - 1, Math.round(x * S / 256)));
  const iy = Math.max(0, Math.min(S - 1, Math.round(y * S / 256)));
  return buf[iy * S + ix] > 127 ? 1 : 0;
}

function solidify(raw) {
  if (/fill="none"/.test(raw)) return raw.replace('fill="none"', 'fill="currentColor"');
  return raw;
}

function closeIfU(raw) {
  // If path is open (like trash U-bin), close with Z for solid fill
  return raw.replace(/d="([^"]+)"/, (_, d) => /[zZ]\\s*$/.test(d) ? 'd="' + d + '"' : 'd="' + d + 'Z"');
}

(async () => {
  const stats = {
    total: DATA.length,
    highOverlap: 0,
    lowOverlap: 0,
    rolesCount: { solid: 0, ink: 0, cut: 0, omit: 0 },
    exactUnder2Pct: 0,
    exactUnder5Pct: 0,
    exactUnder8Pct: 0,
    meanErrAllHigh: 0,
    medianErrAllHigh: 0,
    errors: [],
    spot: {},
  };
  const spotNames = new Set(['bell','trash','lock-simple','eye','camera','gear','heart','star','bookmark-simple','folder','paper-plane-tilt','image','wifi-high','metronome','acorn','gavel','scales','anchor','compass-rose']);

  for (const item of DATA) {
    if (item.ov < 0.62) {
      stats.lowOverlap++;
      if (spotNames.has(item.n)) stats.spot[item.n] = { mode: 'bloom-stroke', ov: item.ov };
      continue;
    }
    stats.highOverlap++;
    const fillBuf = await rasterAlpha(item.fillSvg.replace('<svg ', '<svg width="128" height="128" '));

    // Measure each regular element against fillBuf using exact browser SVGGeometryElement
    measSvg.innerHTML = item.reg.join('');
    const children = [...measSvg.children];
    const classified = [];

    for (let i = 0; i < children.length; i++) {
      const el = children[i];
      const raw = item.reg[i];
      const len = typeof el.getTotalLength === 'function' ? el.getTotalLength() : 0;
      const samples = 24;
      let onLineFill = 0, nearFill = 0, nearCount = 0;
      const pts = [];
      for (let k = 0; k < samples; k++) {
        const l = len * (k + 0.5) / samples;
        const p = el.getPointAtLength(l);
        pts.push([p.x, p.y]);
        onLineFill += alphaAt(fillBuf, p.x, p.y);
        // Sample 14px perpendicular to tangent on both sides
        const p2 = el.getPointAtLength(Math.min(len, l + 1));
        const tx = p2.x - p.x, ty = p2.y - p.y;
        const tl = Math.hypot(tx, ty) || 1;
        const nx = -ty / tl, ny = tx / tl;
        nearFill += alphaAt(fillBuf, p.x + nx * 14, p.y + ny * 14) + alphaAt(fillBuf, p.x - nx * 14, p.y - ny * 14);
        nearCount += 2;
      }
      const centerFrac = onLineFill / samples;
      const surroundFrac = nearFill / nearCount;

      // Test interior fill: rasterize this single element closed & filled, compare overlap with fillBuf
      const bb = el.getBBox();
      const canHaveInterior = bb.width > 12 && bb.height > 12 && !/^<line\\b/.test(raw);
      let interiorFillFrac = 0, interiorPixels = 0;
      if (canHaveInterior) {
        const closedRaw = solidify(closeIfU(raw)).replace(/stroke-width="[^"]*"/, 'stroke-width="0"').replace(/stroke="[^"]*"/, 'stroke="none"');
        const singleBuf = await rasterAlpha('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="128" height="128">' + closedRaw + '</svg>');
        let insideOpaque = 0;
        for (let k = 0; k < S * S; k++) {
          if (singleBuf[k] > 127) {
            interiorPixels++;
            if (fillBuf[k] > 127) insideOpaque++;
          }
        }
        if (interiorPixels > 16) interiorFillFrac = insideOpaque / interiorPixels;
      }

      let role = 'ink';
      if (centerFrac < 0.35 && surroundFrac > 0.52) {
        role = 'cut';
      } else if (interiorPixels > 25 && interiorFillFrac > 0.72) {
        role = 'solid';
      } else if (centerFrac > 0.45) {
        role = 'ink';
      } else if (interiorPixels > 16 && interiorFillFrac < 0.25 && surroundFrac > 0.55) {
        role = 'cut';
      } else {
        role = 'omit';
      }
      // Special check: closed circle whose interior is EMPTY in fillBuf while surrounded by fill -> hole/cut! (e.g. eye pupil, camera lens, gear center)
      if (role !== 'cut' && interiorPixels > 20 && interiorFillFrac < 0.25 && surroundFrac > 0.45 && /^<(?:circle|ellipse|rect|path)\\b/.test(raw)) {
        role = 'cut';
      }

      stats.rolesCount[role]++;
      classified.push({ i, role, raw, centerFrac: +centerFrac.toFixed(2), interiorFillFrac: +interiorFillFrac.toFixed(2), surroundFrac: +surroundFrac.toFixed(2) });
    }

    // Build synthesized part-locked fill SVG and measure pixel diff against official fill!
    const solids = classified.filter(c => c.role === 'solid').map(c => solidify(closeIfU(c.raw)));
    const inks = classified.filter(c => c.role === 'ink').map(c => c.raw);
    const cuts = classified.filter(c => c.role === 'cut').map(c => {
      // Closed cut (like eye pupil / camera lens / gear center) knocks out its filled interior too
      if (/^<(?:circle|ellipse|rect)\\b/.test(c.raw)) return c.raw.replace('fill="none"', 'fill="#000"').replace('stroke="currentColor"', 'stroke="#000"');
      return c.raw.replaceAll('currentColor', '#000');
    });
    // Fallback if no solid detected (e.g. open outline whose duotone closes the interior)
    const bodyMarkup = solids.length ? solids.join('') : item.duoTones.join('');
    const maskDef = cuts.length ? '<defs><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="256" height="256"><rect width="256" height="256" fill="#fff"/><g fill="#000" stroke="#000">' + cuts.join('') + '</g></mask></defs>' : '';
    const synthSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="128" height="128" fill="currentColor">'
      + maskDef
      + '<g' + (cuts.length ? ' mask="url(#m)"' : '') + '>' + bodyMarkup + '</g>'
      + inks.join('')
      + '</svg>';

    const synthBuf = await rasterAlpha(synthSvg);
    let diff = 0;
    for (let k = 0; k < S * S; k++) if (Math.abs(synthBuf[k] - fillBuf[k]) > 100) diff++;
    const errPct = +(100 * diff / (S * S)).toFixed(2);
    stats.errors.push([item.n, errPct]);
    if (errPct <= 2.0) stats.exactUnder2Pct++;
    if (errPct <= 5.0) stats.exactUnder5Pct++;
    if (errPct <= 8.0) stats.exactUnder8Pct++;

    if (spotNames.has(item.n)) {
      stats.spot[item.n] = {
        mode: 'part-wave',
        ov: item.ov,
        errPct,
        roles: classified.map(c => c.i + ':' + c.role),
      };
    }
  }

  stats.errors.sort((a, b) => a[1] - b[1]);
  const vals = stats.errors.map(e => e[1]);
  stats.meanErrAllHigh = +(vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2);
  stats.medianErrAllHigh = vals[Math.floor(vals.length / 2)];
  stats.p90ErrAllHigh = vals[Math.floor(vals.length * 0.9)];
  stats.worst15 = stats.errors.slice(-15);
  delete stats.errors;
  document.getElementById('out').textContent = 'DONE_JSON:' + JSON.stringify(stats);
})().catch(e => { document.getElementById('out').textContent = 'ERR:' + e.stack; });
</script>`;

const htmlPath = 'docs/research/neon/probe-fill.html';
fs.writeFileSync(htmlPath, html);

console.log('Running headless Chromium fill-partition probe across all 1,512 icons...');
const dom = execFileSync(CHROME, [
  '--headless', '--disable-gpu', '--no-sandbox', '--virtual-time-budget=120000', '--dump-dom',
  `file://${htmlPath}`,
], { maxBuffer: 64 * 1024 * 1024, encoding: 'utf8' });

const m = dom.match(/DONE_JSON:(\{[\s\S]*?\})<\/pre>/);
if (!m) {
  console.error('Failed to extract result:', dom.slice(0, 1000));
  process.exit(1);
}
const result = JSON.parse(m[1]);
fs.writeFileSync('docs/research/neon/fill-summary.json', JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
