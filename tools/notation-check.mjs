// node tools/notation-check.mjs : the text of every shipped score survives parse -> format, and build() in the browser reads it as the compiler does.
import { readFileSync } from 'node:fs'; import { root } from './browser.mjs'; import { parse, format, build } from '../src/score.js';
const defs = JSON.parse(readFileSync(new URL('dist/defs.json', root))), bad = []; let n = 0;
for (const [name, d] of Object.entries(defs)) for (const t of [d.score, ...Object.values(d.alt || {})]) { n++; try { const c = parse(t); if (format(c) !== t) bad.push(`${name}: ${t}\n  -> ${format(c)}`); if (JSON.stringify(parse(format(c))) !== JSON.stringify(c)) bad.push(`${name}: data changed`); build(c, { ink: d.box, boxOf: () => { throw Error('a shipped line must name its pivots'); } }); } catch (e) { bad.push(`${name}: ${e.message}`); } }
console.log(`${n} lines, ${bad.length} problems`); console.log(bad.slice(0, 12).join('\n')); process.exitCode = bad.length ? 1 : 0;
