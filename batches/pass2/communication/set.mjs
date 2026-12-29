// node set.mjs <scores.txt> < lines : replaces the lines of the same name, keeps the order, adds new ones after their base
import { readFileSync as r, writeFileSync as w } from 'node:fs'; const f = process.argv[2], L = r(f, 'utf8').trimEnd().split('\n');
for (const l of r(0, 'utf8').split('\n').filter(l => l.trim())) { const n = l.split(':')[0]; if (l.startsWith('-')) { const i = L.findIndex(x => x.startsWith(l.slice(1) + ':')); if (i >= 0) L.splice(i, 1); continue; } const i = L.findIndex(x => x.startsWith(n + ':')); if (i >= 0) L[i] = l; else { const b = L.findLastIndex(x => x.split(/[@:]/)[0] === n.split('@')[0]); if (b < 0) throw Error(n); L.splice(b + 1, 0, l); } }
w(f, L.join('\n') + '\n');
