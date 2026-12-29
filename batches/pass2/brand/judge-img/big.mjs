// Judge's viewer (not a project tool). node big.mjs <out.png> <mode[,mode]> <px> <frames> <weight[,weight]> <scores.txt[,other.txt]> <icon ...>
// One row per icon x scores file x weight x mode; larger frames than tools/strip.mjs. T0, T1: the share of the performance to show. Reads tools/ and src/, writes only the png.
import { browser, player } from '../../../../tools/browser.mjs'; import { compileAll } from '../../../../tools/compile.mjs'; import { load, split } from '../../../../tools/scores.mjs';
const [out, modes, px, frames, weights, files, ...want] = process.argv.slice(2);
await browser(async page => {
  const sets = {};
  for (const file of files.split(',')) { const scores = load([file]), tag = files.includes(',') ? file.split('/').pop().replace('.txt', '') + ' ' : '';
    for (const w of weights.split(',')) { const { icons, errors, loose } = await compileAll(page, split(scores, new Set(want)), w); if (errors.length || loose.length) console.log(tag, w, [...errors, ...loose.map(n => n + ': does not fit ' + w)].join('\n')); sets[tag + (w === 'regular' ? '' : w)] = icons; } }
  await page.setViewportSize({ width: 1240, height: 10 });
  await page.setContent(`<style>body{margin:4px;font:10px system-ui;background:#fff}div{display:flex;gap:3px;align-items:center;height:${+px + 4}px}i{width:74px;overflow-wrap:anywhere}span{width:${px}px;height:${px}px;outline:1px solid #eee}</style>`);
  await page.addScriptTag({ content: player() + ';window.Glyph=Glyph' });
  await page.evaluate(([sets, modes, frames, want, T0, T1]) => {
    for (const n of want) for (const w in sets) for (const mode of modes) { if (!sets[w][n]) continue; const r = document.createElement('div'); r.innerHTML = `<i>${n.replace('-logo', '')}<br>${mode} ${w}</i>`; document.body.append(r);
      for (let i = 0; i < frames; i++) { const p = T0 + (T1 - T0) * i / (frames - .5), h = document.createElement('span'); r.append(h); const g = new Glyph(h, sets[w][n], mode === 'filled' || mode === 'unselect' ? 'fill' : 'outline'); if (mode === 'select') g.look = 1; if (mode === 'unselect') g.look = 0; g.begin('play'); g.paint(p * g.c.ms); } }
  }, [sets, modes.split(','), +frames, want, +(process.env.T0 || 0), +(process.env.T1 || 1)]);
  await page.screenshot({ path: out, fullPage: true });
});
