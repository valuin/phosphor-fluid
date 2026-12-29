// node batches/12/review/big.mjs <out.png> <px> <variants.txt> [--weight=bold] : like strip, larger, and one name may have several lines (variants); o and f rows.
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
import { browser, player } from '../../../tools/browser.mjs'; import { compileAll } from '../../../tools/compile.mjs'; import { load } from '../../../tools/scores.mjs';
const a = process.argv.slice(2), weight = (a.find(x => x.startsWith('--weight=')) || '=regular').split('=')[1], [out, px, file] = a.filter(x => !x.startsWith('--'));
const rounds = []; const seen = {}; for (const l of readFileSync(file, 'utf8').split('\n').filter(Boolean)) { const n = l.split(':')[0], k = seen[n] = (seen[n] ?? -1) + 1; (rounds[k] ??= []).push(l); }
const dir = mkdtempSync(join(tmpdir(), 'aglow12-'));
await browser(async page => { const P = +px; await page.setViewportSize({ width: 2 * (10 * (P + 6) + 90), height: 10 });
  await page.setContent(`<style>body{margin:4px;display:grid;grid-template-columns:1fr 1fr;column-gap:8px;font:10px system-ui}div{display:flex;gap:6px;align-items:center;height:${P + 8}px;}i{width:74px;overflow-wrap:anywhere}span{width:${P}px;height:${P}px}</style>`); await page.addScriptTag({ content: player() + ';window.Glyph=Glyph' });
  const all = []; for (const [k, r] of rounds.entries()) { const f = join(dir, k + '.txt'); writeFileSync(f, r.join('\n')); const { icons, errors, loose } = await compileAll(page, load([f]), weight); if (errors.length || loose.length) console.log('v' + (k + 1), [...errors, ...loose].join('\n')); all.push(icons); }
  await page.evaluate(all => { const names = [...new Set(all.flatMap(o => Object.keys(o)))]; for (const n of names) all.forEach((D, k) => { if (D[n]) for (const m of ['outline', 'fill']) { const r = document.createElement('div'); r.innerHTML = `<i>${n} v${k + 1}</i>`; document.body.append(r); for (const p of [0, .08, .16, .25, .34, .43, .54, .66, .8, .97]) { const h = document.createElement('span'); r.append(h); const g = new Glyph(h, D[n], m); g.begin('play'); g.paint(p * g.c.ms); } } }); }, all);
  console.log(JSON.stringify(await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.scrollHeight, devicePixelRatio])));
  await page.screenshot({ path: out, fullPage: true }); });
