// node set.mjs <scores.txt> <lines.txt> : replaces the lines with the same name; adds a new name@weight line after its regular line
import { readFileSync, writeFileSync } from 'node:fs';
const [file, changes] = process.argv.slice(2), rows = readFileSync(file, 'utf8').trimEnd().split('\n'), name = r => r.split(':')[0];
for (const l of readFileSync(changes, 'utf8').trim().split('\n')) { const n = name(l), i = rows.findIndex(r => name(r) === n); if (i >= 0) rows[i] = l; else { const j = rows.findIndex(r => name(r) === n.split('@')[0]); if (j < 0) throw Error('unknown ' + n); rows.splice(j + 1, 0, l); } }
writeFileSync(file, rows.join('\n') + '\n');
