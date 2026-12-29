// put.mjs <family> < lines : replaces the lines of the named icons in src/scores/<family>.txt (adds name@weight after its icon)
import fs from 'fs'; const f = `src/scores/${process.argv[2]}.txt`, L = fs.readFileSync(f, 'utf8').trimEnd().split('\n');
for (const l of fs.readFileSync(0, 'utf8').split('\n').filter(l => /^[a-z]/.test(l))) { const k = l.split(':')[0]; let i = L.findIndex(x => x.startsWith(k + ':')); if (l.endsWith(': -')) { if (i >= 0) L.splice(i, 1); continue; } if (i >= 0) L[i] = l; else { i = L.findIndex(x => x.startsWith(k.split('@')[0] + ':')); if (i < 0) throw Error(k); L.splice(i + 1, 0, l); } }
fs.writeFileSync(f, L.join('\n') + '\n');
