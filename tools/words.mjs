// The movement of an icon in plain words, for its own page.
import { parse } from '../src/score.js';

/** What an icon does, step by step, in the order it happens and the fill last: { say, from, to, parts } with parts null for the whole icon and empty for the fill. */
export function steps(score) {
  const acts = parse(score), moves = acts.filter(c => c.move !== 'pour'), fill = c => +(c.move === 'pour'), seen = [];
  return [...acts].sort((a, b) => fill(a) - fill(b) || (a.from ?? 0) - (b.from ?? 0)).map(c => {
    if (c.move === 'pour') { const m = moves[c.on - 1]; return { say: `The fill ${FROM[c.way] || 'crosses the icon'}`, parts: [], from: m ? m.from ?? 0 : c.from ?? 4, to: m ? m.to ?? 100 : c.to ?? 58 }; }
    const parts = c.parts?.flat() ?? null, turns = Array.isArray(c.parts?.[0]), many = parts?.length > 1, layer = { line: ', in the outline', fill: ', in the filled icon' }[c.layer] || '';
    const key = String(parts), last = seen.at(-1), who = !parts ? 'The whole icon' : key === last ? many ? 'The same parts' : 'The same part' : !many && seen.some(k => /^\d+$/.test(k)) && !seen.includes(key) ? 'Another part' : COUNT[parts.length] || `${parts.length} parts`; seen.push(key);
    return { say: `${who} ${DOES[c.move](c.amount)[+many]}${turns && many ? ', one after another' : ''}${layer}`, parts, layer: c.layer, from: c.from ?? 0, to: c.to ?? 100 };
  });
}

// Each move: what one part does, and what several do. Left out, the second is the first with its verb in the plural: swings, swing.
const s = (one, many = one.replace(/^(\w+?)s\b/, '$1')) => [one, many], size = a => Math.abs([].concat(a ?? 0)[0]), side = a => a < 0 ? 'left' : 'right';
const way = ([x = 0, y = 0] = []) => [Math.abs(y) > Math.abs(x) * .3 && (y < 0 ? 'up' : 'down'), Math.abs(x) > Math.abs(y) * .3 && (x < 0 ? 'left' : 'right')].filter(Boolean).join(' to the ');
const DOES = {
  swing: a => s(`swings ${size(a)}° and comes to rest`), tilt: a => s(`tilts ${size(a)}° to the ${side(a)} and back`), lean: a => s(`leans ${size(a)}° to the ${side(a)} and back`), strike: a => s(`winds up, strikes ${size(a)}° and returns`, `wind up, strike ${size(a)}° and return`), turn: a => s(`turns ${size(a ?? 360)}°${a < 0 ? ' backwards' : ''}`),
  slide: a => s(`moves ${way(a)} and back`), jab: a => s(`darts ${way(a)} and back`), shake: a => s(`rattles ${a?.[1] && !a[0] ? 'up and down' : 'from side to side'}`), stretch: a => s(`stretches ${way(a)} and back`, `stretch ${way(a)} and back`),
  pop: a => s(a < 0 ? `shrinks by ${size(a)}% and back` : `swells by ${size(a)}% and back`), dip: a => s(a < 0 ? `grows ${size(a)}% taller and back` : `flattens by ${size(a)}% and back`), squash: () => s('squashes down and springs back', 'squash down and spring back'), pinch: a => s(a < 0 ? `widens by ${size(a)}% and back` : `narrows by ${size(a)}% and back`), blink: a => s(`fades by ${size(a)}% and returns`, `fade by ${size(a)}% and return`), draw: () => s('is drawn again', 'are drawn again'), flow: () => s('has a gap run along its line', 'have a gap run along their lines'),
};
const FROM = { up: 'rises from the bottom', down: 'comes down from the top', left: 'comes in from the right', right: 'comes in from the left', 'up-right': 'rises from the bottom left', 'up-left': 'rises from the bottom right', 'down-right': 'comes down from the top left', 'down-left': 'comes down from the top right', out: 'spreads out from one point', in: 'closes in on one point', sweep: 'runs round clockwise', unsweep: 'runs round counterclockwise' }, COUNT = ['', 'One part', 'Two parts', 'Three parts', 'Four parts', 'Five parts', 'Six parts', 'Seven parts', 'Eight parts', 'Nine parts'];
