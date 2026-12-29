// Replace lines of the batch file by name with those in the given file; a line ending in ": -" removes it.
import { readFileSync, writeFileSync } from 'node:fs';
const f = 'src/scores/batch-12.txt', rd = p => readFileSync(p, 'utf8').split('\n').filter(Boolean), m = new Map(rd(process.argv[2]).map(l => [l.split(':')[0], l]));
const out = rd(f).map(l => { const n = l.split(':')[0]; if (!m.has(n)) return l; const r = m.get(n); m.delete(n); return r; }); if (m.size) console.log('not present', [...m.keys()]);
writeFileSync(f, out.filter(l => !l.endsWith(': -')).join('\n') + '\n');
