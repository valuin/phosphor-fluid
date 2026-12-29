// node scanview.mjs <scan.json> [all] : icons near the limits (or all), one line each: outline peak/spill/faint | filled peak/spill/faint
import { readFileSync } from 'node:fs';
const j = JSON.parse(readFileSync(process.argv[2], 'utf8')), m = {}; for (const [n, l, peak, , , spill, faint] of j) (m[n] ??= {})[l] = [Math.round(peak), spill, faint];
for (const n in m) { const [o, f] = Object.values(m[n]), bad = [o, f].some(v => v[0] < 30 || v[0] > 120 || v[1] > 0 || v[2] < 0.6); if (bad || process.argv[3]) console.log(`${n}: ${o.join('/')} | ${f.join('/')}`); }
