// Judge's viewer: node view.mjs <out.png> <scores.txt> [--weight=bold] [--only=select,outline] icon ...
// Per icon: select | unselect at 60 px, outline | filled at 60 px, then select | outline | filled at 24 px (the size in use).
import { browser, player } from '../../../../tools/browser.mjs'; import { compileAll } from '../../../../tools/compile.mjs'; import { load, split } from '../../../../tools/scores.mjs';
const all = process.argv.slice(2), weight = (all.find(a => a.startsWith('--weight=')) || '=regular').split('=')[1], [out, file, ...want] = all.filter(a => !a.startsWith('--'));
const big = +(all.find(a => a.startsWith('--big=')) || '=60').split('=')[1];
const scores = load([file]);
await browser(async page => {
  const { icons, errors, loose } = await compileAll(page, split(scores, new Set(want)), weight);
  if (errors.length || loose.length) console.log([...errors, ...loose.map(n => n + ': does not fit ' + weight)].join('\n'));
  await page.setViewportSize({ width: 2 * (big + 3) * 10 + 110, height: 10 });
  await page.setContent(`<style>body{margin:6px;font:11px system-ui;background:#fff}section{break-inside:avoid;border-bottom:1px solid #ccc;padding:3px 0}div{display:flex;gap:3px;align-items:center}i{width:76px;overflow-wrap:anywhere;flex:none}b{width:10px;flex:none}span{width:${big}px;height:${big}px;flex:none}.s span{width:24px;height:24px}.s{gap:8px;height:30px}</style>`);
  await page.addScriptTag({ content: player() + ';window.Glyph=Glyph' });
  await page.evaluate(([D, order]) => {
    const T = [0, .08, .16, .25, .34, .43, .54, .66, .8, .97];
    const put = (row, n, mode) => { for (const p of T) { const h = document.createElement('span'); row.append(h); const g = new Glyph(h, D[n], mode === 'filled' || mode === 'unselect' ? 'fill' : 'outline'); if (mode === 'select') g.look = 1; if (mode === 'unselect') g.look = 0; g.begin('play'); g.paint(p * g.c.ms); } };
    const row = (sec, label, cls) => { const r = document.createElement('div'); if (cls) r.className = cls; r.innerHTML = `<i>${label}</i>`; sec.append(r); return r; };
    for (const n of order) { if (!D[n]) continue; const sec = document.createElement('section'); document.body.append(sec);
      let r = row(sec, n + '<br>sel | unsel'); put(r, n, 'select'); r.append(document.createElement('b')); put(r, n, 'unselect');
      r = row(sec, 'outline | filled'); put(r, n, 'outline'); r.append(document.createElement('b')); put(r, n, 'filled');
      r = row(sec, '24px sel, out, fill', 's'); put(r, n, 'select'); r.append(document.createElement('b')); put(r, n, 'outline'); r.append(document.createElement('b')); put(r, n, 'filled'); }
  }, [icons, want]);
  await page.screenshot({ path: out, fullPage: true });
});
