// Real plays at realistic concurrency. 500 icons idle, K play at once. node bench/play.mjs [throttle] [reps]
import fs from 'node:fs'; import { browser } from '../docs/research/astra/browser.mjs';
const iso = process.argv[4] || 'none', T = +(process.argv[2] || 4), reps = +(process.argv[3] || 5), html = fs.readFileSync(new URL('../prototype2/demo.html', import.meta.url), 'utf8');
const code = html.slice(html.lastIndexOf('<script>') + 8, html.indexOf('const all=[]')), res = {};
await browser(async page => {
  await page.setContent('<style>span{display:inline-block;width:24px;height:24px}svg{display:block;width:24px;height:24px}</style><div id=r></div>'); await page.addScriptTag({ content: code + ';window.Glyph=Glyph;window.D=D;' });
  await page.evaluate(() => { const n = Object.keys(D); window.G = Array.from({ length: 500 }, (_, i) => { const h = document.createElement('span'); r.append(h); return new Glyph(h, D[n[i % n.length]], 'plain'); }); });
  const c = await page.context().newCDPSession(page); await page.evaluate(iso => { const css = { none: '', contain: 'contain:strict', layer: 'will-change:transform', both: 'contain:strict;will-change:transform' }[iso]; const m = Glyph.prototype.mount, q = Glyph.prototype.rest; Glyph.prototype.mount = function () { if (css) this.host.style.cssText = css; m.call(this); }; Glyph.prototype.rest = function () { if (css) this.host.style.cssText = ''; q.call(this); }; }, iso); await c.send('Performance.enable'); await c.send('Emulation.setCPUThrottlingRate', { rate: T });
  const m = async () => Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map(x => [x.name, x.value]));
  for (let k = 0; k < reps; k++) for (const mode of ['idle', 'act', 'body']) for (const K of [1, 5, 24]) { if (mode === 'idle' && K > 1) continue;
    const a = await m(); const f = await page.evaluate(async ([mode, K, k]) => { const s = G.slice(k * 24, k * 24 + K), t0 = performance.now(); if (mode !== 'idle') s.forEach(g => { g.mode = mode; g.play(true); }); const start = performance.now() - t0; const gaps = []; let l = performance.now(); await new Promise(r => { (function t() { const n = performance.now(); gaps.push(n - l); l = n; n - t0 < 820 ? requestAnimationFrame(t) : r(); })(); }); gaps.sort((a, b) => a - b); return { start, p95: gaps[Math.floor(gaps.length * .95)], n: gaps.length }; }, [mode, K, k]);
    const b = await m(); (res[mode + ' x' + K] ??= []).push([f.start, (b.TaskDuration - a.TaskDuration) * 1000 / f.n, f.p95]); }
});
const med = a => a.sort((x, y) => x - y)[a.length >> 1]; console.log(`isolation ${iso}, throttle ${T}x: start ms | main-thread ms/frame | p95 frame gap ms`);
for (const k in res) console.log(k.padEnd(11), [0, 1, 2].map(i => med(res[k].map(r => r[i])).toFixed(1).padStart(7)).join(' '));
