// Shared by the tools here: compile icons with the repository's compiler (read only), add what this pass adds to a line (loop, wait), and load this folder's player.
import { readFileSync } from 'node:fs'; import { compileAll } from '../../../../tools/compile.mjs'; import { parse as file } from '../../../../src/compile/score.js'; import { parse, build } from '../src/score.js';
export { browser } from '../../../../tools/browser.mjs';
const here = f => new URL('../' + f, import.meta.url);
export const player = (f = 'src/player.js') => readFileSync(here(f), 'utf8').replace(/^export /gm, '');
const EXTRA = /^(loop|wait)\b/;
/** scores: path of a score file in this folder (or several). Returns icon data as the player reads it, with name and loop. */
export async function icons(page, files, want, weight = 'regular') {
  const lines = Object.assign({}, ...[].concat(files).map(f => file(readFileSync(here(f), 'utf8')))), plain = {}, more = {};
  for (const [k, text] of Object.entries(lines)) { if (want && !want.includes(k.split('@')[0])) continue; const cl = text.split(';').map(s => s.trim()).filter(Boolean); plain[k] = cl.filter(c => !EXTRA.test(c)).join(' ; '); const x = cl.filter(c => EXTRA.test(c)); if (x.length) more[k] = build(parse(x.join(' ; ')), {}); }
  const { icons, errors, loose } = await compileAll(page, plain, weight); if (errors.length || loose.length) console.log([...errors, ...loose].join('\n'));
  for (const n in icons) { icons[n].name = n; if (more[n]?.loop) icons[n].loop = more[n].loop; }
  return icons;
}
