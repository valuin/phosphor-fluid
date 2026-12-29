// node probe.mjs out.png filled|outline "icon: score" ... : one row per score, so one icon can be tried several ways
import { browser, player } from '../../../tools/browser.mjs'; import { compileAll } from '../../../tools/compile.mjs';
const [out, mode, ...rows] = process.argv.slice(2);
await browser(async page => { const D = [];
  for (const r of rows) { const i = r.indexOf(':'), n = r.slice(0, i); const { icons, errors } = await compileAll(page, { [n]: r.slice(i + 1).trim() }); if (errors.length) console.log(errors.join('\n')); D.push([r, icons[n]]); }
  await page.setViewportSize({ width: 1020, height: 10 }); await page.setContent('<style>body{margin:4px;font:10px system-ui}div{display:flex;gap:8px;align-items:center;height:92px}i{width:150px;overflow-wrap:anywhere}span{width:86px;height:86px}</style>'); await page.addScriptTag({ content: player() + ';window.Glyph=Glyph' });
  await page.evaluate(([D, mode]) => { for (const [n, d] of D) { if (!d) continue; const r = document.createElement('div'); r.innerHTML = `<i>${n}</i>`; document.body.append(r); for (const p of [0, .1, .2, .3, .4, .54, .66, .8, .97]) { const h = document.createElement('span'); r.append(h); const g = new Glyph(h, d, mode === 'filled' ? 'fill' : 'outline'); g.begin('play'); g.paint(p * g.c.ms); } } }, [D, mode]); await page.screenshot({ path: out, fullPage: true }); });
