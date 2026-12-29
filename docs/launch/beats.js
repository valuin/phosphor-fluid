// When everything happens, in beats. The picture (film.js) and the sound (sound.mjs) both read it, so they can't drift apart. A bar is 4 beats.
export const FPB = 32, BEAT = FPB / 60;
/** Where each scene starts. */
export const S = { known: 0, reel: 4, hover: 12, heart: 20, post: 24, tabs: 28, stars: 32, tiles: 36, weights: 40, morph: 44, tag: 48, wall: 56, bench: 68, code: 76, gather: 84, name: 92, end: 100 };
/** What happens in a scene, in beats from its start. An icon starts to move at `at` and takes `len`. */
export const CUES = {
  known: { move: 2, step: .08, len: 1.6 },
  // The blades meet .2 after they start, the shutter shuts at .16, the umbrella is folded at .24 and open again at .7, the die lands at .6: so all of it falls on half beats.
  reel: { at: [.3, 2.34, 4.26, 6.4], hits: { snip: .5, shutter: 2.5, fold: 4.5, open: 4.96, die: 7 }, len: 1.5, slide: [1.7, 3.7, 5.7], take: .8 },
  hover: { rows: [1, 2, 3, 4], len: 1.9 },
  heart: { press: 2, len: 1.8 },
  post: { like: 1, save: 2.5, len: 1.6 },
  tabs: { press: [1, 2, 3], len: 1.6 },
  stars: { over: [.75, 1, 1.25, 1.5, 1.75], press: 2, send: 3, len: 1.6 },
  tiles: { press: [1, 2, 3], len: 1.6 },
  weights: { step: .5, len: 1.9 },
  morph: { press: [1, 2, 3], len: 1.5 },
  // At each change the icon turns into the next one, then does its own movement; the last one fills.
  tag: { change: [1.5, 3.5, 5.5], turn: .8, len: 1.5 },
  wall: { hit: 4, second: 6 },
  bench: { grow: .4, swap: 4 },
  // The last bar pair: icons arrive, the ones on the mark's lines fill, a wave turns every icon into a dot, and the dots close up exactly when the name's scene starts.
  gather: { from: 0, len: 5.2, fill: 4.7, fillLen: .9, wave: 6, waveLen: 1, close: 7.3 },
  code: { erase: 1.2, eraseLen: .5, type: 1.8, typeLen: 1.6, wake: 4, len: 1.95 },
};
/** The benchmark's longest bar is wider than the page, so it goes on round the page's edge. Pixels for a millisecond and a megabyte, the same for every bar; how long that bar is at beat t; and how long it is when it reaches each corner. */
export const PER = { ms: 3, mb: 48 }, LONGEST = { ms: 1208, mb: 127.1 }, CORNERS = [675, 920, 2745, 3730, 5555];
export const lap = t => { const ease = (a, d) => .5 - .5 * Math.cos(Math.PI * Math.min(1, Math.max(0, (t - a) / d))), one = LONGEST.ms * PER.ms; return one * ease(.7, 2.8) + (LONGEST.mb * PER.mb - one) * ease(CUES.bench.swap - .1, 2.7); };
/** How far the last picture has pulled back at t, 0 to 1; and when icon i of all of them arrives, so that every step back shows as many more. */
export const ALL = 1512, back = t => { const { from, len } = CUES.gather, u = Math.min(1, Math.max(0, (t - from) / len)); return .5 - .5 * Math.cos(Math.PI * u); }, arrives = i => { const { from, len } = CUES.gather; return from + len * Math.acos(1 - 2 * .97 * Math.log(i + 1) / Math.log(ALL)) / Math.PI; };
