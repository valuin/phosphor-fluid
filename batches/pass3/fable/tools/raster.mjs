// node batches/pass3/fable/tools/raster.mjs : every regular outline as 64 x 64 coverage, written to data/raster.json (base64 per icon). Read-only on the repo.
import { writeFileSync } from 'node:fs'; import { browser, names, art } from '../../../../tools/browser.mjs';
const S = 64, out = new URL('../data/raster.json', import.meta.url);
await browser(async page => { await page.setContent('<p>');
  const res = {}; for (let i = 0; i < names.length; i += 200) { const part = names.slice(i, i + 200), r = await page.evaluate(async ([list, S]) => { const c = new OffscreenCanvas(S, S).getContext('2d', { willReadFrequently: true }), o = [];
      for (const s of list) { const im = new Image(); im.src = 'data:image/svg+xml,' + encodeURIComponent(s.replace('<svg ', `<svg width="${S}" height="${S}" `)); await im.decode(); c.clearRect(0, 0, S, S); c.drawImage(im, 0, 0); const a = c.getImageData(0, 0, S, S).data; let b = ''; for (let k = 3; k < a.length; k += 4) b += String.fromCharCode(a[k]); o.push(btoa(b)); } return o; }, [part.map(n => art(n, 'regular')), S]); part.forEach((n, k) => { res[n] = r[k]; }); }
  writeFileSync(out, JSON.stringify(res)); console.log(Object.keys(res).length, 'icons'); });
