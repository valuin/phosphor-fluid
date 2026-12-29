// A score in its two forms. Text: `all swing 16 @128,32 ; 0 shake 15,0 8-100 ; pour up`. Data: a list of clauses,
//   { move: 'swing', amount: 16, at: [128, 32] }, { move: 'shake', parts: [0], amount: [15, 0], from: 8, to: 100 }, { move: 'pour', way: 'up' }
// Two clauses say what an icon does beyond its own action: `loop` (it may go on while its control is busy) and `wait` (it is a waiting sign and runs whenever it is on the page).
// Parts that act in turn are written 0/1/2, with one pivot each if they need it: @40,128/80,128/120,128. parse and format are exact inverses. build turns clauses into what the player reads.
const LOOP = { loop: 1, wait: 2 };
const list = s => s.split(',').map(Number), number = /^-?[\d.]+(,-?[\d.]+)?$/, WAYS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0], 'up-right': [1, -1], 'up-left': [-1, -1], 'down-right': [1, 1], 'down-left': [-1, 1] }, ROUND = ['out', 'in', 'sweep', 'unsweep'];
// When a move makes its mark, as a share of its own time. Moves missing here act until they end.
const IMPACT = { jab: .47, strike: .47, slide: .4, tilt: .4, dip: .4, pinch: .4, stretch: .4, lean: .3, swing: .3, shake: .3, pop: .32, squash: .32, blink: .35 };
export const MOVES = [...Object.keys(IMPACT), 'turn', 'draw', 'flow'];
export const PIVOTED = ['swing', 'tilt', 'strike', 'turn', 'lean', 'pop', 'dip', 'squash', 'pinch', 'stretch']; // moves that need a point to act around

export function parse(text) {
  return text.split(';').map(s => s.trim()).filter(Boolean).map(s => {
    const w = s.split(/\s+/), c = {}, fail = t => { throw Error(`Score "${s}": cannot read "${t}"`); };
    if (LOOP[w[0]]) c.move = w.shift();
    else if (w[0] === 'pour') { c.move = w.shift(); const way = w.shift() || fail('pour'); c.way = number.test(way) ? list(way) : way; }
    else { if (w[0] === 'line' || w[0] === 'fill') c.layer = w.shift(); const who = w.shift(); if (who !== 'all') { if (!/^\d+([,/]\d+)*$/.test(who)) fail(who); c.parts = who.includes('/') ? who.split('/').map(list) : list(who); } c.move = w.shift() || fail(who); }
    while (w.length) { const t = w.shift();
      if (t[0] === '@') { const p = t.slice(1); c.at = /^[a-z]+$/.test(p) ? p : p.includes('/') ? p.split('/').map(list) : list(p); }
      else if (/^\d+-\d+$/.test(t)) [c.from, c.to] = t.split('-').map(Number); else if (t === 'on') c.on = +w.shift();
      else if (t === 'wet' || t === 'through') c[t] = true; else if (number.test(t)) c.amount = t.includes(',') ? list(t) : +t; else fail(t); }
    return c; });
}

export function format(clauses) {
  return clauses.map(({ move, layer, parts, way, amount, at, wet, through, on, from, to }) => [layer, move !== 'pour' && !LOOP[move] && (parts ? (Array.isArray(parts[0]) ? parts.map(String).join('/') : parts.join(',')) : 'all'), move, way && String(way), amount !== undefined && String(amount), at && '@' + (Array.isArray(at[0]) ? at.map(String).join('/') : at), wet && 'wet', through && 'through', on && 'on ' + on, to !== undefined && `${from ?? 0}-${to}`].filter(Boolean).join(' ')).join(' ; ');
}

/** boxOf(parts | null): extent of those parts. ink: extent of what the fill adds. moves: the user's own, by name. */
export function build(clauses, { boxOf, ink, moves = {} }) {
  const score = [], acts = clauses.filter(c => c.move !== 'pour' && !LOOP[c.move]), p = clauses.find(c => c.move === 'pour'), loop = LOOP[clauses.find(c => LOOP[c.move])?.move], out = loop ? { score, loop } : { score };
  for (const { move, layer, parts, amount = 0, at = 'mid', from = 0, to = 100 } of acts) {
    const own = moves[move]; if (!own && !MOVES.includes(move)) throw Error(`Unknown move "${move}"`);
    const groups = parts && Array.isArray(parts[0]) ? parts : [parts || null], n = groups.length, len = to - from, one = n > 1 ? len * .6 : len, gap = n > 1 ? len * .4 / (n - 1) : 0, [a, b = 0] = [].concat(amount);
    groups.forEach((g, k) => { let xy = Array.isArray(at[0]) ? at[k] : at; if (!own && !PIVOTED.includes(move)) xy = [128, 128]; else if (typeof at === 'string') { const [l, t, r, m] = boxOf(g), x = (l + r) / 2, y = (t + m) / 2; xy = { mid: [x, y], top: [x, t], bottom: [x, m], left: [l, y], right: [r, y] }[at] || [128, 128]; }
      const c = [g, move, a, b, ...xy.map(Math.round), +((from + k * gap) / 100).toFixed(3), +((from + k * gap + one) / 100).toFixed(3)]; if (layer || own) c.push(layer === 'line' ? 1 : layer === 'fill' ? 2 : 0); if (own) c.push(own.transform, own.clock); score.push(c); });
  }
  if (!p) return out;
  const round = ROUND.includes(p.way), dir = WAYS[p.way] || p.way, turns = round && p.way.endsWith('sweep'); if (!round && !(Array.isArray(dir) && Math.hypot(...dir))) throw Error(`Unknown pour "${p.way}"`);
  let { from = 4, to = 58 } = p; const c = acts[p.on - 1];
  if (c) { const a = c.from ?? 0, len = (c.to ?? 100) - a, hit = IMPACT[c.move], turn = c.parts && Array.isArray(c.parts[0]), mark = u => a + len * (turn ? .4 * u + .6 * hit : hit) + 6; [from, to] = (hit ? [Math.max(0, mark(0) - 38), Math.min(100, Math.max(34, mark(1)))] : [a, a + len]).map(Math.round); }
  const xy = round ? (Array.isArray(p.at) ? p.at : [(ink[0] + ink[2]) / 2, (ink[1] + ink[3]) / 2]) : dir, l = round ? 1 : Math.hypot(...xy), pour = [round ? p.way : 'go', ...xy.map(v => +(v / l).toFixed(3)), from, to];
  if (p.wet || p.through || turns) pour.push(p.wet ? 1 : 0); if (p.through || turns) pour.push(1); return { ...out, pour };
}
