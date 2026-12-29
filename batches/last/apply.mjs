// node batches/last/apply.mjs : put each line of new.txt in place of the line with the same name in batches 01 to 10
import { readFileSync, writeFileSync } from 'node:fs';
const read = f => readFileSync(f, 'utf8').split('\n'), want = new Map(read('batches/last/new.txt').filter(Boolean).map(l => [l.split(':')[0], l])), left = new Set(want.keys());
for (let i = 1; i <= 10; i++) { const f = `src/scores/batch-${String(i).padStart(2, '0')}.txt`, old = read(f), out = old.map(l => { const n = l.split(':')[0]; if (!want.has(n)) return l; left.delete(n); return want.get(n); }); if (out.join() !== old.join()) { writeFileSync(f, out.join('\n')); console.log(f, out.filter((l, k) => l !== old[k]).length); } }
if (left.size) console.log('not found:', [...left].join(' '));
