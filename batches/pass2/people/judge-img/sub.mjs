import { readFileSync, writeFileSync } from 'node:fs'; const [f, out, ...l] = process.argv.slice(2), k = x => x.split(':')[0].split('@')[0], w = new Set(l.flatMap(p => readFileSync(p, 'utf8').split('\n').filter(x => x.trim() && x[0] !== '#').map(k)));
writeFileSync(out, readFileSync(f, 'utf8').split('\n').filter(x => w.has(k(x))).join('\n') + '\n'); console.log(w.size, 'icons');
