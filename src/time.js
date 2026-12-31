// How long things take, and whether they may move at all. Small enough to load with the page; the player uses the same numbers.
export const MS = 900, LENGTH = .45; // one performance, and how much of that one drawing needs to turn into another
export const PRESET = { calm: { tempo: .85, force: .6, bounce: 0 }, lively: { tempo: 1.1, force: 1.3, bounce: 1 } };
const less = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
export const calm = () => !!less?.matches;
/** What a `motion` prop says: a preset by name, or the values themselves. */
export const manner = motion => PRESET[motion] || motion || {};
/** One performance at this tempo, in ms. */
export const pace = (tempo = 1) => MS / Math.min(4, Math.max(.25, tempo));
/** what: 'play', a performance or a change of weight; 'change', one icon into another. In ms, 0 when nothing will move. */
export function duration(what, motion) {
  if (what !== 'play' && what !== 'change') throw Error(`duration: "${what}" is neither "play" nor "change"`);
  return motion === false || calm() ? 0 : pace(manner(motion).tempo) * (what === 'change' ? LENGTH : 1);
}
