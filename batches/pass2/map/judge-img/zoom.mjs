// node batches/pass2/map/judge-img/zoom.mjs <out.png> <mode> <scores.txt> <frames a-b/n> <icon ...> [--weight=bold] [--px=110]
// A larger strip.mjs for close reading: n frames between a and b (fractions of the performance).
import { browser, player } from '../../../../tools/browser.mjs'; import { compileAll } from '../../../../tools/compile.mjs'; import { load, split } from '../../../../tools/scores.mjs';
const all = process.argv.slice(2), opt = k => (all.find(a => a.startsWith('--' + k + '=')) || '=').split('=')[1];
const weight = opt('weight') || 'regular', px = +opt('px') || 110, [out, mode, file, span, ...want] = all.filter(a => !a.startsWith('--'));
const [, a, b, n] = span.match(/^([\d.]+)-([\d.]+)\/(\d+)$/).map(Number);
const scores = load([file]);
await browser(async page => { const { icons, errors, loose } = await compileAll(page, split(scores, new Set(want)), weight); if (errors.length || loose.length) console.log([...errors, ...loose].join('\n'));
  await page.setViewportSize({ width: 90 + n * (px + 6), height: 10 }); await page.setContent(`<style>body{margin:6px;font:10px system-ui;background:#fff}div{display:flex;gap:6px;align-items:center;height:${px + 10}px}i{width:70px;overflow-wrap:anywhere}span{width:${px}px;height:${px}px;outline:1px dotted #ccc}</style>`); await page.addScriptTag({ content: player() + ';window.Glyph=Glyph' });
  await page.evaluate(([D, mode, a, b, n, want]) => { for (const name of want) { if (!D[name]) continue; const r = document.createElement('div'); r.innerHTML = `<i>${name}</i>`; document.body.append(r); for (let i = 0; i < n; i++) { const p = a + (b - a) * i / (n - 1), h = document.createElement('span'); r.append(h); const g = new Glyph(h, D[name], mode === 'filled' || mode === 'unselect' ? 'fill' : 'outline'); if (mode === 'select') g.look = 1; if (mode === 'unselect') g.look = 0; g.begin('play'); g.paint(p * g.c.ms); } } }, [icons, mode, a, b, n, want]); await page.screenshot({ path: out, fullPage: true }); });
