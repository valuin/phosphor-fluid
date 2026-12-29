// node batches/pass2/system/judge-img/reach.mjs <scores.txt> [max px] : how far each clause moves ink at 24 px (256 grid * 24/256), from the compiled clause and the part boxes. Judge's aid; reads only.
import { readFileSync } from 'node:fs'; import { parse, compile } from '../../../../src/compile/score.js';
const [file, cap = '99'] = process.argv.slice(2), lock = JSON.parse(readFileSync(new URL('../../../../src/parts.json', import.meta.url))), scores = parse(readFileSync(file, 'utf8')), K = 24 / 256, rows = [];
for (const [name, text] of Object.entries(scores)) { const parts = lock[name]; if (!parts) { console.log(name, 'no parts'); continue; }
  const raw = text.split(';').map(s => s.trim()).filter(s => !/^pour\b/.test(s)); let k = 0;
  for (const src of raw) { const cs = compile(name, src, parts); let far = 0, kind = '';
    for (const [g, move, a, b, px, py] of cs) { const bx = (g ? g.map(i => parts[i]) : parts), l = Math.min(...bx.map(p => p[0])), t = Math.min(...bx.map(p => p[1])), r = Math.max(...bx.map(p => p[2])), m = Math.max(...bx.map(p => p[3]));
      const dx = Math.max(Math.abs(l - px), Math.abs(r - px)), dy = Math.max(Math.abs(t - py), Math.abs(m - py)), rad = Math.hypot(dx, dy); let d;
      if (['slide', 'jab', 'shake', 'stretch'].includes(move)) d = Math.hypot(a, b); else if (['swing', 'tilt', 'strike', 'lean'].includes(move)) d = Math.sin(Math.abs(a) * Math.PI / 180) * rad; else if (move === 'pop') d = Math.abs(a) / 100 * rad; else if (move === 'dip' || move === 'squash') d = Math.abs(a) / 100 * dy; else if (move === 'pinch') d = Math.abs(a) / 100 * dx; else { d = Infinity; kind = move; }
      far = Math.max(far, d); }
    rows.push([far * K, name, ++k, src]); } }
rows.filter(r => r[0] <= +cap).sort((a, b) => a[0] - b[0]).forEach(([d, n, k, s]) => console.log(`${d === Infinity ? '  -  ' : d.toFixed(2).padStart(5)} px  ${n} #${k}: ${s}`));
