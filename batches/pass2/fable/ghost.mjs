// node batches/pass2/fable/ghost.mjs > ghost.tsv : for every built icon, how much of the duotone's grey shade lies where the filled drawing has no ink.
// A high share means the grey step of outline -> filled shows a shape that belongs to neither end ("grey ghost").
import { readdirSync, readFileSync } from 'node:fs'; import { browser, root } from '../../../tools/browser.mjs';
const dir = new URL('dist/icons/', root), names = readdirSync(dir).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3));
const data = names.map(n => { const d = JSON.parse(readFileSync(new URL(n + '.js', dir), 'utf8').replace(/^[\s\S]*?export default /, '').replace(/;\s*$/, '')); return [n, d.tone, d.fill]; });
await browser(async page => {
  await page.setContent('<canvas id=c width=64 height=64></canvas>');
  const rows = await page.evaluate(async list => {
    const c = document.getElementById('c'), x = c.getContext('2d', { willReadFrequently: true }), out = [];
    const px = svg => new Promise(done => { const i = new Image(); i.onload = () => { x.clearRect(0, 0, 64, 64); x.drawImage(i, 0, 0, 64, 64); done(x.getImageData(0, 0, 64, 64).data); }; i.src = 'data:image/svg+xml,' + encodeURIComponent(svg.replace('<svg ', '<svg width="64" height="64" color="#000" ')); });
    for (const [n, tone, fill] of list) { const t = await px(tone), f = await px(fill); let grey = 0, ghost = 0, ink = 0; for (let k = 3; k < t.length; k += 4) { const a = t[k] / 255, b = f[k] / 255; if (b > .5) ink++; if (a > .08 && a < .4) { grey++; if (b < .3) ghost++; } } out.push([n, grey, ghost, ink]); }
    return out;
  }, data);
  for (const [n, grey, ghost, ink] of rows) console.log([n, grey, ghost, ink, grey ? (ghost / grey).toFixed(2) : '-'].join('\t'));
});
