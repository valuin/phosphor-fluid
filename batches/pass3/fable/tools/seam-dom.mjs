// node tools/seam-dom.mjs [engine] : two halves of the same ink, joined along a moving line. How far is the joined picture from the whole one?
// Worst pixel, 0..255, in a screenshot of inline SVG at 24 px; solid ink and 20% shade; four directions, four positions.
import { browser } from './kit.mjs';
const engine = process.argv[2] || 'chromium', S = 24, COLS = 16;
const side = (x, y, t, off, way) => { const at = (Math.abs(x) + Math.abs(y)) * 224 * (t - .5) + off, P = (u, v) => `${128 + x * v - y * u} ${128 + y * v + x * u}`; return `M${P(-900, at)}L${P(900, at)}L${P(900, 900 * way)}L${P(-900, 900 * way)}Z`; };
const AREA = 'maskUnits="userSpaceOnUse" x="-256" y="-256" width="768" height="768"', ALL = '<rect x="-256" y="-256" width="768" height="768" fill="#fff"/>', BOX = '<path d="M-9,-9H265V265H-9Z" fill-opacity="0"/>';
const KINDS = {
  whole: (ink) => ink,
  'clips, no overlap': (ink, id, x, y, t) => `<defs><clipPath id="${id}a"><path d="${side(x, y, t, 0, 1)}"/></clipPath><clipPath id="${id}b"><path d="${side(x, y, t, 0, -1)}"/></clipPath></defs><g clip-path="url(#${id}a)">${ink}</g><g clip-path="url(#${id}b)">${ink}</g>`,
  'clips, old one pixel under new': (ink, id, x, y, t) => `<defs><clipPath id="${id}a"><path d="${side(x, y, t, -256 / S, 1)}"/></clipPath><clipPath id="${id}b"><path d="${side(x, y, t, 0, -1)}"/></clipPath></defs><g clip-path="url(#${id}a)">${ink}</g><g clip-path="url(#${id}b)">${ink}</g>`,
  'masks, hard edge': (ink, id, x, y, t) => `<defs><mask id="${id}a" ${AREA}>${ALL}<path shape-rendering="crispEdges" d="${side(x, y, t, 0, -1)}"/></mask><mask id="${id}b" ${AREA}><path shape-rendering="crispEdges" fill="#fff" d="${side(x, y, t, 0, -1)}"/></mask></defs><g mask="url(#${id}a)">${BOX}${ink}</g><g mask="url(#${id}b)">${BOX}${ink}</g>`,
};
await browser(async page => { let html = '<style>body{margin:0;background:#fff;line-height:0}svg{display:block;float:left}</style>', n = 0; const rows = [];
  for (const [name, op] of [['solid', 1], ['shade', .2]]) for (const kind in KINDS) for (const [x, y] of [[.67, .74], [0, 1], [1, 0], [.98, .21]]) for (const t of [.3, .41, .5, .63]) { html += `<svg width="${S}" height="${S}" viewBox="0 0 256 256">${KINDS[kind](`<rect x="24" y="24" width="208" height="208" opacity="${op}"/>`, 'c' + n++, x, y, t)}</svg>`; rows.push([name, kind]); }
  await page.setViewportSize({ width: S * COLS, height: S * rows.length / COLS }); await page.setContent(html); const png = await page.screenshot({ type: 'png' });
  const r = await page.evaluate(async ([b64, S, COLS, rows]) => { const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0); const k = im.width / (S * COLS), px = i => x.getImageData((i % COLS) * S * k, Math.floor(i / COLS) * S * k, S * k, S * k).data, out = {};
    rows.forEach(([name, kind], i) => { if (kind === 'whole') return; const ref = px(rows.findIndex(r => r[0] === name) + i % COLS), got = px(i); let w = 0; for (let j = 0; j < got.length; j += 4) w = Math.max(w, Math.abs(got[j] - ref[j])); out[`${name}: ${kind}`] = Math.max(out[`${name}: ${kind}`] || 0, w); }); return out; }, [png.toString('base64'), S, COLS, rows]);
  console.log(engine, JSON.stringify(r, null, 1)); }, engine);
