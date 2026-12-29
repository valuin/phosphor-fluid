// The score files, for writers. One line per icon: `bell: all swing 16 @128,32 ; 0 shake 15,0 8-100 ; pour down on 1`.
// Reading and building a line is src/score.js, the same code the package runs. Here is what a writer (person or model) must not get wrong.
import { MOVES, build, parse as read } from '../score.js';
const TWO = ['slide', 'jab', 'shake', 'stretch'], ROUND = ['out', 'in', 'sweep', 'unsweep'], EDGES = ['mid', 'top', 'bottom', 'left', 'right'], pair = p => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite);

/** A file of lines to { icon: line }. */
export function parse(text) {
  const out = {};
  text.split('\n').forEach((line, i) => {
    if (!line.trim() || line[0] === '#') return;
    const cut = line.indexOf(':'), name = line.slice(0, cut).trim();
    if (cut < 1) throw Error(`line ${i + 1}: expected "icon: clause"`);
    if (out[name]) throw Error(`${name}: written twice`);
    out[name] = line.slice(cut + 1).trim();
  });
  return out;
}

const checked = (name, f) => { try { return f(m => { throw Error(m); }); } catch (e) { throw Error(`${name}: ${e.message}`); } }, whole = c => c.move === 'pour' || c.move === 'loop' || c.move === 'wait', acts = text => read(text).filter(c => !whole(c)); // pour, loop and wait are about the whole icon, not a part moving
/** 1: the icon may keep going while its control is busy (`loop`). 2: a waiting sign, it goes whenever it is on the page (`wait`). The build writes it into the icon's data as `loop`. */
export const loop = text => ({ loop: 1, wait: 2 })[read(text).find(c => c.move === 'loop' || c.move === 'wait')?.move];

/** The movements of one line. parts = extent of each part of the drawing. */
export const compile = (name, text, parts) => checked(name, fail => {
  const list = acts(text);
  for (const { move, parts: who, amount, at = 'mid', from = 0, to = 100, on, wet, through } of list) {
    if (!MOVES.includes(move)) fail(`unknown move "${move}"`);
    if (move === 'draw' ? amount !== undefined && amount !== -1 : TWO.includes(move) ? !pair(amount) : !Number.isFinite(amount)) fail(`${move} needs ${TWO.includes(move) ? '2 numbers' : move === 'draw' ? 'nothing, or -1' : '1 number'}`);
    if (from >= to || to > 100) fail(`bad time ${from}-${to}`);
    if (move === 'turn' && amount % 90) fail('a turn must end where it began');
    if (move === 'flow' && Math.abs(amount) !== 1) fail('flow takes 1 or -1');
    for (const i of (who || []).flat()) if (!parts[i]) fail(`no part "${i}"`);
    if (!EDGES.includes(at) && !pair(at) && !(Array.isArray(who?.[0]) && at.length === who.length && at.every(pair))) fail(`bad pivot "${at}"`);
    if (on || wet || through) fail('on, wet and through belong to pour');
  }
  return build(list, { boxOf: who => { const b = who ? who.map(i => parts[i]) : parts; return [0, 1, 2, 3].map(i => Math[i < 2 ? 'min' : 'max'](...b.map(p => p[i]))); } }).score;
});

/** The fill's route, or undefined for the usual rise from the bottom. box = extent of the ink the fill adds. */
export const pour = (name, text, box) => checked(name, fail => {
  const clauses = read(text), all = clauses.filter(c => c.move === 'pour'), [p] = all; if (!p) return;
  if (all.length > 1) fail('only one pour'); if (name.includes('@')) fail('pour belongs on the regular line');
  const round = ROUND.includes(p.way); if (p.amount !== undefined || p.at && !(round && pair(p.at)) || p.wet && round) fail(`cannot read "${p.amount ?? (p.wet ? 'wet' : '@' + p.at)}" in pour`);
  if (p.on !== undefined && !clauses.filter(c => !whole(c))[p.on - 1]) fail(`pour on ${p.on}: no such clause`);
  const { pour: out } = build(clauses.map(c => c.move === 'pour' ? c : { ...c, at: [0, 0] }), { ink: box }); if (!(out[4] - out[3] >= 20) || out[4] > 100) fail('a pour needs at least 20% of the time, inside 0-100');
  return out;
});
