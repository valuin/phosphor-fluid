// node batches/pass2/arrows/zoom.mjs <out.png> <outline|filled|select|unselect> <scores.txt | -> [icon ...] [--size=84] [--n=12] [--at=0,.1,...] [--player=path] [--cols=1]
// Same as tools/strip.mjs, but larger frames, chosen moments, and an optional copy of the player (to try a change).
import { readFileSync } from 'node:fs';
import { browser, player } from '../../../tools/browser.mjs'; import { compileAll } from '../../../tools/compile.mjs'; import { load, split } from '../../../tools/scores.mjs';
const all = process.argv.slice(2), opt = (k, d) => (all.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=')[1];
const [out, mode, file, ...want] = all.filter(a => !a.startsWith('--')), size = +opt('size', 84), n = +opt('n', 12), cols = +opt('cols', 1), alt = opt('player', ''), weight = opt('weight', 'regular');
const at = opt('at', '') ? opt('at', '').split(',').map(Number) : Array.from({ length: n }, (_, i) => i / (n - .5));
const scores = load(file === '-' ? [] : [file]);
await browser(async page => {
  const { icons, errors, loose } = await compileAll(page, want.length ? split(scores, new Set(want)) : scores, weight); if (errors.length || loose.length) console.log([...errors, ...loose.map(x => x + ': does not fit')].join('\n'));
  await page.setViewportSize({ width: cols * (90 + at.length * (size + 4)) + 20, height: 10 });
  await page.setContent(`<style>body{margin:6px;columns:${cols};font:10px system-ui}div{display:flex;gap:4px;align-items:center;height:${size + 10}px;break-inside:avoid}i{width:78px;overflow-wrap:anywhere}span{width:${size}px;height:${size}px}</style>`);
  await page.addScriptTag({ content: (alt ? readFileSync(alt, 'utf8').replace(/^export /gm, '') : player()) + ';window.Glyph=Glyph' });
  const order = want.length ? want.filter(w => icons[w]) : Object.keys(icons);
  await page.evaluate(([D, mode, at, order]) => { for (const n of order) { const r = document.createElement('div'); r.innerHTML = `<i>${n}</i>`; document.body.append(r); for (const p of at) { const h = document.createElement('span'); r.append(h); const g = new Glyph(h, D[n], mode === 'filled' || mode === 'unselect' ? 'fill' : 'outline'); if (mode === 'select') g.look = 1; if (mode === 'unselect') g.look = 0; g.begin('play'); g.paint(p * g.c.ms); } } }, [icons, mode, at, order]);
  await page.screenshot({ path: out, fullPage: true });
});
