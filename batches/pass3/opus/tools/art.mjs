// node tools/art.mjs out.png a>b ... : the drawings of each pair, three looks, on a grid
import { browser, defs, here } from './lib.mjs'; import { art } from '../../../../src/react/art.js';
const [out, ...pairs] = process.argv.slice(2);
const cell = (n, w) => `<svg viewBox="0 0 256 256" fill="#000">${art(defs[n], w, '#000')}</svg>`;
await browser(async p => { await p.setViewportSize({ width: 1300, height: 10 }); await p.setContent(`<style>body{margin:6px;columns:2;font:11px system-ui}div{display:flex;gap:6px;align-items:center;break-inside:avoid;margin-bottom:4px}i{width:70px}svg{width:84px;height:84px;background:#f2f2f2}</style>` + pairs.map(x => { const [a, b] = x.split('>'); return `<div><i>${x}</i>${['regular', 'duotone', 'fill'].map(w => cell(a, w) + cell(b, w)).join('')}</div>`; }).join('')); await p.screenshot({ path: out, fullPage: true }); });
