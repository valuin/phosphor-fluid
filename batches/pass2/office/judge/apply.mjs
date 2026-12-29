// node apply.mjs : replaces lines of src/scores/office.txt by the same-named lines of fix.txt (judge's fixes), keeping order.
import { readFileSync, writeFileSync } from 'node:fs';
const here = new URL('.', import.meta.url), target = new URL('../../../../src/scores/office.txt', here);
const fix = Object.fromEntries(readFileSync(new URL('fix.txt', here), 'utf8').split('\n').filter(l => l.trim() && l[0] !== '#').map(l => [l.slice(0, l.indexOf(':')).trim(), l.trim()]));
const seen = new Set(); let n = 0;
const out = readFileSync(target, 'utf8').split('\n').map(l => { const k = l.slice(0, l.indexOf(':')).trim(); if (l[0] !== '#' && fix[k]) { seen.add(k); if (fix[k] !== l) n++; return fix[k]; } return l; });
for (const k in fix) if (!seen.has(k)) console.log('not in office.txt:', k);
writeFileSync(target, out.join('\n')); console.log(n, 'lines changed');
