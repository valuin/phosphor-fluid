// node batches/pass2/opus/stats.mjs : measures, for every icon, grey that the filled art leaves empty, and the box of what the fill adds.
import { writeFileSync } from 'node:fs'; import { art, names, pooled } from '../../../tools/browser.mjs'; import { load } from '../../../tools/scores.mjs';
const sc = load([]), list = names.filter(n => sc[n]);
const rows = await pooled(list, async (page, part) => { await page.setContent('<canvas width=64 height=64></canvas>'); return page.evaluate(async items => { const x = document.querySelector('canvas').getContext('2d', { willReadFrequently: true }), out = [];
  const px = async s => { const i = new Image; i.src = 'data:image/svg+xml,' + encodeURIComponent(s.replace('<svg ', '<svg width="64" height="64" ')); await i.decode(); x.clearRect(0, 0, 64, 64); x.drawImage(i, 0, 0, 64, 64); return x.getImageData(0, 0, 64, 64).data.filter((_, k) => k % 4 === 3); };
  for (const [n, l, t, f] of items) { const L = await px(l), T = await px(t), F = await px(f); let grey = 0, lost = 0, b = [64, 64, 0, 0], add = 0, ink = [64, 64, 0, 0];
    for (let k = 0; k < 4096; k++) { const X = k % 64, Y = k >> 6, g = L[k] < 20 && T[k] > 30; if (g) { grey++; if (F[k] < 60) lost++; } const grow = (q) => { q[0] = Math.min(q[0], X); q[1] = Math.min(q[1], Y); q[2] = Math.max(q[2], X + 1); q[3] = Math.max(q[3], Y + 1); }; if (L[k] > 90 || F[k] > 90) grow(ink); if (L[k] < 40 && F[k] > 200) { add++; grow(b); } }
    out.push([n, grey, lost, add, b.map(v => v * 4), ink.map(v => v * 4)]); } return out; }, part.map(n => [n, art(n, 'regular'), art(n, 'duotone'), art(n, 'fill')])); });
writeFileSync(new URL('stats.json', import.meta.url), JSON.stringify(rows));
const bad = rows.filter(r => r[1] > 60 && r[2] / r[1] > .5), some = rows.filter(r => r[1] > 60 && r[2] / r[1] > .25);
console.log('icons', rows.length, 'grey >50% ends empty:', bad.length, ' >25%:', some.length); console.log(bad.map(r => r[0]).join(' '));
const small = rows.filter(([, , , a, b, i]) => a > 8 && ((b[3] - b[1]) < .6 * (i[3] - i[1]) || (b[2] - b[0]) < .6 * (i[2] - i[0]))); console.log('fill adds ink in <60% of the icon box (one side):', small.length); console.log('adds almost nothing:', rows.filter(r => r[3] <= 8).map(r => r[0]).join(' '));
