// Reads official Phosphor SVGs, attaches part names, writes demo.html and verify.html. usage: node src/build.mjs
import fs from 'fs';
const root = new URL('..', import.meta.url).pathname, core = root + '../vendor/phosphor-core/';
const read = (w, n) => fs.readFileSync(`${core}raw/${w}/${n}${w === 'regular' ? '' : '-' + w}.svg`, 'utf8');
const els = s => [...s.matchAll(/<(?:path|circle|rect|line|polyline|polygon|ellipse)\b[^>]*\/>/g)].map(m => m[0]).filter(e => !/width="256" height="256"/.test(e));
const solidify = e => e.replace('fill="none"', 'fill="currentColor"');
const up = { kind: 'up' }, radial = (x, y, r) => ({ kind: 'radial', x, y, r });
// roles, by index into the official outline elements: solid = filled shape, ink = stays a line, cut = knocked out of the fill
const roles = (names, spec) => n => { const o = els(read('regular', n)); const nm = i => names[i] || '';
  return { outline: o.map((e, i) => [nm(i), e]), solid: [...(spec.solid || []).map(i => [nm(i), solidify(o[i])]), ...(spec.ink || []).map(i => [nm(i), o[i]])],
    ...(spec.cut ? { cut: spec.cut.map(i => [nm(i), o[i]]) } : {}) }; };
const hole = (m, cx, cy, r) => [[m, `<circle cx="${cx}" cy="${cy}" r="${r}"/>`]];
const tuned = {
  image: () => { const o = els(read('regular', 'image')), f = els(read('fill', 'image'))[0].match(/d="([^"]+)"/)[1];
    const mtn = 'M216,200' + f.split('Zm60,112')[1];
    return { motion: 'image', wipe: up, window: '<rect x="40" y="56" width="176" height="144"/>', outlineWindow: '<rect x="32" y="48" width="192" height="160"/>',
      outline: [['', o[0]], ['sun', o[1], 1], ['front', o[2], 1], ['back', o[3], 1]],
      solid: [['', solidify(o[0])]], cut: [['sun', o[1]], ['back', `<path d="${mtn}"/><rect x="40" y="199" width="176" height="60"/>`]],
      tone: [['', '<rect x="32" y="48" width="192" height="160" rx="8"/>']],
      toneCut: [['back', '<path d="M32,168.69l54.34-54.35a8,8,0,0,1,11.32,0L147.31,164,173,138.34a8,8,0,0,1,11.31,0L224,178.06V280H32Z"/>']] }; },
  bell: n => ({ motion: 'bell', wipe: up, ...roles(['clapper'], { solid: [1], ink: [0] })(n) }),
  heart: n => ({ motion: 'heart', wipe: radial(128, 128, 150), ...roles([], { solid: [0] })(n) }),
  star: n => ({ motion: 'star', wipe: radial(128, 136, 140), ...roles([], { solid: [0] })(n) }),
  'bookmark-simple': n => ({ motion: 'bookmark', wipe: { kind: 'up', angle: 180 }, ...roles([], { solid: [0] })(n) }),
  trash: n => ({ motion: 'trash', wipe: up, ...roles(['lid', 'lines', 'lines', '', 'lid'], { solid: [3], ink: [0, 4], cut: [1, 2] })(n) }),
  'lock-simple': n => ({ motion: 'lock', wipe: up, ...roles(['', 'shackle'], { solid: [0], ink: [1] })(n) }),
  eye: n => ({ motion: 'eye', wipe: radial(128, 128, 145), ...roles(['', 'pupil'], { solid: [0] })(n), cut: hole('pupil', 128, 128, 40), toneCut: hole('pupil', 128, 128, 40), tone: [['', els(read('regular', n))[0].replace(/ fill="none".*\/>/, '/>')]] }),
  gear: n => ({ motion: 'gear', wipe: radial(128, 128, 125), ...roles([], { solid: [1] })(n), cut: hole('', 128, 128, 40) }),
  'paper-plane-tilt': n => ({ motion: 'plane', wipe: { kind: 'up', angle: 45 }, ...roles([], {})(n), solid: [['', els(read('fill', n))[0]]] }),
  camera: n => ({ motion: 'camera', wipe: radial(128, 132, 155), ...roles(['', 'lens'], { solid: [0] })(n), cut: hole('lens', 128, 132, 36), toneCut: hole('lens', 128, 132, 36), tone: [['', els(read('regular', n))[0].replace(/ fill="none".*\/>/, '/>')]] }),
  folder: n => ({ motion: 'folder', wipe: up, ...roles(['body', ''], { solid: [0], ink: [1] })(n) }),
};
const toneOf = n => els(read('duotone', n)).filter(e => /opacity="0.2"/.test(e)).map(e => ['', e.replace(/ opacity="0.2"/, '')]);
const defs = {};
for (const n in tuned) { const d = tuned[n](n); defs[n] = { tone: toneOf(n), ...d }; }
const auto = n => ({ motion: 'pop', wipe: up, outline: els(read('regular', n)).map(e => ['', e]), solid: els(read('fill', n)).map(e => ['', e]), tone: toneOf(n) });
const autoNames = 'house envelope-simple chat-circle play calendar shopping-cart user airplane-tilt map-pin microphone game-controller lightbulb cloud flag gift compass coffee rocket shield-check tag wallet credit-card music-notes book-open'.split(' ');
const hard = 'x check plus wifi-high text-t snowflake'.split(' ');
const A = Object.fromEntries([...autoNames, ...hard].map(n => [n, auto(n)]));
const json = o => JSON.stringify(o).replace(/<\//g, '<\\/');
const engine = fs.readFileSync(root + 'src/engine.js', 'utf8');
const page = fs.readFileSync(root + 'src/demo.template.html', 'utf8');
fs.writeFileSync(root + 'demo.html', page.replace('/*ENGINE*/', () => engine).replace('/*DATA*/', () => `const TUNED=${json(defs)},AUTO=${json(A)},HARD=${json(hard)};`));
const off = {}; for (const n of [...Object.keys(defs), ...Object.keys(A)]) off[n] = ['regular', 'duotone', 'fill'].map(w => read(w, n));
fs.writeFileSync(root + 'verify.html', `<pre id=o>pending</pre><script>${engine}
const D=${json({ ...defs, ...A })},O=${json(off)},S=256;
const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d',{willReadFrequently:true});
async function px(s){const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent(s);await i.decode();x.clearRect(0,0,S,S);x.drawImage(i,0,0,S,S);const d=x.getImageData(0,0,S,S).data;return Array.from({length:S*S},(_,k)=>d[k*4+3])}
(async()=>{const R=[];for(const n in D){const ic=createIcon(D[n],{size:S});ic.svg.style.color='#000';const row=[n];for(const [j,s] of ['outline','duotone','fill'].entries()){ic.jump(s);const A=await px(new XMLSerializer().serializeToString(ic.svg)),B=await px(O[n][j].replace('<svg ','<svg style="color:#000" width="256" height="256" '));let e=0;for(let k=0;k<A.length;k++)if(Math.abs(A[k]-B[k])>(s=='duotone'?25:100))e++;row.push(+(100*e/A.length).toFixed(2))}R.push(row)}o.textContent='DONE '+R.map(r=>r.join(' ')).join('\\n')})().catch(e=>o.textContent='FAILED '+e)</script>`);
