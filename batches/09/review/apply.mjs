// node apply.mjs new.txt : replaces lines with the same name in src/scores/batch-09.txt
import { readFileSync as r, writeFileSync as w } from 'node:fs'; const f = 'src/scores/batch-09.txt', m = new Map(r(process.argv[2], 'utf8').trim().split('\n').map(l => [l.split(':')[0], l]));
const s = r(f, 'utf8').split('\n').map(l => { const n = l.split(':')[0]; if (!m.has(n)) return l; const v = m.get(n); m.delete(n); return v; }).join('\n'); if (m.size) throw Error('not found: ' + [...m.keys()]); w(f, s);
