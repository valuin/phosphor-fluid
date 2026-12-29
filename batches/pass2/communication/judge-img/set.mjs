// node set.mjs <scores.txt> <lines.txt> : replaces the score lines named in lines.txt (exact names, "name:" or "name@weight:"), fails if one is missing
import { readFileSync, writeFileSync } from 'node:fs';
const [file, from] = process.argv.slice(2), want = readFileSync(from, 'utf8').split('\n').filter(l => /^[a-z]/.test(l)); let lines = readFileSync(file, 'utf8').split('\n');
for (const w of want) { const key = w.slice(0, w.indexOf(':') + 1), i = lines.findIndex(l => l.startsWith(key)); if (i < 0) throw Error('not found: ' + key); if (lines[i] === w) console.log('same   ' + key); else { console.log('- ' + lines[i] + '\n+ ' + w); lines[i] = w; } }
writeFileSync(file, lines.join('\n'));
