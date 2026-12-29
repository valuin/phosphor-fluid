// All score lines, from src/scores/*.txt or the files given.
import { readdirSync, readFileSync } from 'node:fs'; import { resolve } from 'node:path'; import { root } from './browser.mjs'; import { parse } from '../src/compile/score.js';
export function load(files) { const at = files?.length ? files.map(f => resolve(f)) : readdirSync(new URL('src/scores/', root)).filter(f => f.endsWith('.txt')).sort().map(f => new URL('src/scores/' + f, root)); const all = {}; for (const f of at) for (const [k, v] of Object.entries(parse(readFileSync(f, 'utf8')))) { if (all[k] !== undefined) throw Error(`${k}: scored in two files`); all[k] = v; } return all; }
export const split = (scores, keep) => Object.fromEntries(Object.entries(scores).filter(([k]) => keep.has(k.split('@')[0])));
