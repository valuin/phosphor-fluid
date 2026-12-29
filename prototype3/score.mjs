// Text score -> checked data. Every mistake a drafter (person or model) can make is a build error here.
const ARG = { swing: 1, tilt: 1, strike: 1, turn: 1, lean: 1, pop: 1, dip: 1, squash: 1, pinch: 1, blink: 1, draw: 0, slide: 2, jab: 2, shake: 2, stretch: 2 };
export const MOVES = Object.keys(ARG);
export function compile(name, text, parts) {
  const fail = m => { throw Error(`${name}: ${m}`); }, out = [];
  for (const raw of text.split(';')) {
    const w = raw.trim().split(/\s+/), who = w.shift(), move = w.shift(), n = ARG[move]; if (n === undefined) fail(`unknown move "${move}"`);
    const amt = n ? (w.shift() || '').split(',').map(Number) : []; if (amt.length !== n || amt.some(Number.isNaN)) fail(`${move} needs ${n} number(s)`);
    let at = 'mid', span = [0, 100]; for (const t of w) if (t[0] === '@') at = t.slice(1); else if (/^\d+-\d+$/.test(t)) span = t.split('-').map(Number); else fail(`cannot read "${t}"`);
    if (span[0] >= span[1] || span[1] > 100) fail(`bad time ${span}`);
    const seq = who.split('/').map(g => g === 'all' ? null : g.split(',').map(i => { if (!/^\d+$/.test(i) || !parts[i]) fail(`no part ${i}`); return +i; }));
    const len = span[1] - span[0], one = seq.length > 1 ? len * .6 : len, step = seq.length > 1 ? len * .4 / (seq.length - 1) : 0;
    seq.forEach((g, k) => { const b = (g || parts.map((_, i) => i)).map(i => parts[i]), l = Math.min(...b.map(p => p.l)), r = Math.max(...b.map(p => p.r)), t = Math.min(...b.map(p => p.t)), m = Math.max(...b.map(p => p.b)), x = (l + r) / 2, y = (t + m) / 2;
      const pv = { mid: [x, y], top: [x, t], bottom: [x, m], left: [l, y], right: [r, y] }[at] || at.split(',').map(Number); if (pv.length !== 2 || pv.some(Number.isNaN)) fail(`bad pivot ${at}`);
      if (g && move === 'turn' && amt[0] % 90) fail('a turn must end where it began'); out.push([g, move, ...[amt[0] || 0, amt[1] || 0], ...pv.map(Math.round), +((span[0] + k * step) / 100).toFixed(3), +((span[0] + k * step + one) / 100).toFixed(3)]); });
  }
  return out;
}
export const read = txt => Object.fromEntries(txt.split('\n').filter(l => l.trim() && l[0] !== '#').map(l => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).trim()]));
