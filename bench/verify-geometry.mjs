// Converted cubics at zero amplitude vs official art, all 1,512 icons x 3 weights at 96px. node bench/verify-geometry.mjs
import { browser, art } from '../docs/research/astra/browser.mjs'; import { cubics, elements } from '../prototype2/cubics.mjs';
const W = ['regular', 'duotone', 'fill'], jobs = []; let pts = 0;
for (const [n, ...svgs] of art) svgs.forEach((s, w) => { const inner = s.replace(/<svg[^>]*>|<\/svg>|<rect width="256" height="256" fill="none"\/>/g, ''); let body = inner;
  for (const e of elements(s)) { const c = cubics(e); if (!w) pts += c.reduce((a, q) => a + (q.length - 1) / 2, 0); const d = c.map(q => 'M' + q[1] + ' ' + q[2] + (q.length > 3 ? 'C' + q.slice(3).join(' ') : '') + (q[0] ? 'Z' : '')).join(''), keep = [...e.matchAll(/ (?:fill|stroke[\w-]*|opacity|transform|fill-rule)="[^"]*"/g)].map(m => m[0]).join(''); body = body.replace(e, () => `<path d="${d}"${keep}/>`); }
  jobs.push([n + ':' + W[w], inner, body]); });
await browser(async page => {
  const t = Date.now(), bad = await page.evaluate(async jobs => { const S = 96, B = 20, bad = [], mk = async (sub, r) => { const c = document.createElement('canvas'); c.width = S * B; c.height = S; const x = c.getContext('2d', { willReadFrequently: true }), im = new Image(); im.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${S * B}" height="${S}">` + sub.map((j, k) => `<svg x="${k * S}" width="${S}" height="${S}" viewBox="0 0 256 256">${j[r]}</svg>`).join('') + '</svg>'); await im.decode(); x.drawImage(im, 0, 0); return x.getImageData(0, 0, c.width, S).data; };
    for (let i = 0; i < jobs.length; i += B) { const sub = jobs.slice(i, i + B), [p, q] = await Promise.all([mk(sub, 1), mk(sub, 2)]);
      sub.forEach((j, k) => { let n = 0; for (let y = 0; y < S; y++) for (let e = 0; e < S; e++) { const a = (y * S * B + k * S + e) * 4 + 3; if (Math.abs(p[a] - q[a]) > 24) n++; } if (n) bad.push([j[0], n]); }); } return bad; }, jobs);
  const big = bad.filter(b => b[1] > 9); bad.sort((a, b) => b[1] - a[1]); console.log(`${jobs.length} drawings, ${bad.length} differ by any pixel beyond 24/255, ${big.length} by more than 0.1% of pixels; worst: ${bad.slice(0, 6).map(b => b.join('=')).join(', ') || 'none'}; mean control points per outline ${(pts / 1512).toFixed(0)}; ${((Date.now() - t) / 1000).toFixed(0)}s`);
});
