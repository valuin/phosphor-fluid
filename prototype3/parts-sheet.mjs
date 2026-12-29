// Numbered, coloured parts of each icon so a person or a model can write its one-line score.
// node prototype3/parts-sheet.mjs <out.png> <icon ...>
import { browser, names, art } from '../docs/research/astra/browser.mjs'; import { geometry } from '../docs/research/astra/score.mjs';
const [out, ...want] = process.argv.slice(2), C = ['#d11', '#06c', '#092', '#c60', '#80c', '#088', '#a05', '#660', '#444', '#0ac'];
await browser(async page => { const P = await geometry(page); let h = '<style>body{margin:6px;display:grid;grid-template-columns:repeat(8,150px);gap:6px;font:11px system-ui}div{border:1px solid #ddd}svg{width:148px;height:148px;display:block}</style>';
  for (const n of want) { const i = names.indexOf(n); if (i < 0) throw Error(n); let k = 0; const s = art[i][1].replace(/<(path|line|circle|rect|polyline|polygon|ellipse)\b[^>]*\/>/g, m => /width="256" height="256" fill="none"/.test(m) ? '' : m.replaceAll('currentColor', C[k++ % 10]).replaceAll('#000', C[(k - 1) % 10]));
    const lab = P[i].map((p, j) => `<text x="${Math.min(236, p.r - 4)}" y="${Math.min(250, p.t + 12)}" font-size="26" font-weight="700" fill="${C[j % 10]}" stroke="#fff" stroke-width="5" paint-order="stroke">${j}</text>`).join(''); h += `<div>${s.replace('</svg>', lab + '</svg>')}${n}</div>`; console.log(n, P[i].map((p, j) => `${j}:${p.tag}[${[p.l, p.t, p.r, p.b].map(Math.round)}]`).join(' ')); }
  await page.setViewportSize({ width: 1270, height: 10 }); await page.setContent(h); await page.screenshot({ path: out, fullPage: true }); });
