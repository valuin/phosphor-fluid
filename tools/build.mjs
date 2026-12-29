// node tools/build.mjs [--weight=bold] : writes dist/icons/<name>.js, one module per scored icon, and refreshes src/parts.json.
import { mkdirSync, writeFileSync } from 'node:fs'; import { root } from './browser.mjs'; import { compileSet } from './compile.mjs'; import { load } from './scores.mjs';
const weight = (process.argv.find(a => a.startsWith('--weight=')) || '=regular').split('=')[1], at = `dist/${weight === 'regular' ? 'icons' : weight}/`; mkdirSync(new URL(at, root), { recursive: true });
{ const { icons, errors, loose } = await compileSet(load(), weight, { save: true });
  for (const [n, d] of Object.entries(icons)) writeFileSync(new URL(`${at}${n}.js`, root), `// Drawing: Phosphor Icons, MIT, https://phosphoricons.com\nexport default ${JSON.stringify({ name: n, ...d })};\n`);
  for (const n in icons) await import(new URL(`${at}${n}.js`, root)).catch(e => errors.push(`${n}.js cannot be loaded: ${e.message}`));
  console.log(`${Object.keys(icons).length} icons in ${weight}`); if (errors.length || loose.length) { console.log([...errors, ...loose.map(n => `${n}: does not fit ${weight}`)].join('\n')); process.exitCode = 1; } }
