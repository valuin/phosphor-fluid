// node tools/lines.mjs <out.txt> <icon ...> : copies the current score lines of these icons (and their @weight lines) out of src/scores, so that work here does not depend on files others are editing.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const [out, ...want] = process.argv.slice(2), dir = new URL('../../../../src/scores/', import.meta.url), keep = new Set(want), rows = [];
for (const f of readdirSync(dir).filter(f => f.endsWith('.txt')).sort()) for (const line of readFileSync(new URL(f, dir), 'utf8').split('\n')) { const name = line.slice(0, line.indexOf(':')).trim().split('@')[0]; if (line.includes(':') && line[0] !== '#' && keep.has(name)) rows.push(line); }
const got = new Set(rows.map(r => r.split(':')[0].split('@')[0])); for (const w of want) if (!got.has(w)) console.log('no line for', w);
writeFileSync(out, rows.join('\n') + '\n'); console.log(rows.length, 'lines');
