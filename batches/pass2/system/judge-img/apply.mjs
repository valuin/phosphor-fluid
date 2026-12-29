// node batches/pass2/system/judge-img/apply.mjs : writes the judge's lines (fixes.txt, same syntax; "name: -" removes a line) into src/scores/system.txt, in place and in order.
import { readFileSync, writeFileSync } from 'node:fs';
const here = new URL('./', import.meta.url), file = new URL('../../../../src/scores/system.txt', here), fix = new Map(readFileSync(new URL('fixes.txt', here), 'utf8').split('\n').filter(l => l.trim() && l[0] !== '#').map(l => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).trim()]));
const seen = new Set(), out = []; for (const l of readFileSync(file, 'utf8').split('\n')) { const n = l[0] === '#' ? '' : l.slice(0, l.indexOf(':')).trim(); if (n && fix.has(n)) { seen.add(n); if (fix.get(n) !== '-') out.push(`${n}: ${fix.get(n)}`); } else out.push(l); }
for (const [n, v] of fix) if (!seen.has(n) && v !== '-') { const base = n.split('@')[0], at = out.findIndex(l => l.startsWith(base + ':')); if (at < 0) throw Error(n + ': no base line'); out.splice(at + 1, 0, `${n}: ${v}`); }
writeFileSync(file, out.join('\n')); console.log(fix.size, 'lines applied');
