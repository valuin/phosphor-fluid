// node tools/app.mjs : lays out this folder's React library next to a few icons the way the package build does (app/pkg), and the library as it was (app/was), for the tests.
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';
const here = f => new URL('../' + f, import.meta.url), repo = f => new URL('../../../../' + f, import.meta.url), flat = s => s.replace(/(["'])\.\.?\/(?:compile\/|react\/)?(\w+)\.js\1/g, '"./$2.js"');
const LIB = { base: 'react/base', stage: 'react/stage', art: 'react/art', listen: 'listen', player: 'player', score: 'score', cut: 'compile/cut', motion: 'react/motion' };
for (const [f, src] of Object.entries(LIB)) { writeFileSync(here(`app/pkg/lib/${f}.js`), flat(readFileSync(here(`src/${src}.js`), 'utf8'))); writeFileSync(here(`app/was/lib/${f}.js`), flat(readFileSync(repo(`src/${src}.js`), 'utf8'))); }
// what the score files would say once the two new clauses are in them
const MORE = { Spinner: 'wait', SpinnerGap: 'wait', CircleNotch: 'wait', ArrowsClockwise: 'loop', CloudArrowUp: 'loop', Hourglass: 'loop', DownloadSimple: 'loop' };
for (const n of ['Play', 'Pause', 'Eye', 'EyeSlash', 'Copy', 'Check', 'Spinner', 'SpinnerGap', 'CircleNotch', 'ArrowsClockwise', 'CloudArrowUp', 'Hourglass', 'DownloadSimple', 'CaretDown', 'CaretUp', 'Lock', 'LockOpen', 'Heart', 'Bell', 'SpeakerHigh', 'SpeakerLow', 'SpeakerX']) { let s = readFileSync(repo(`dist/package/dist/csr/${n}.js`), 'utf8'); const s0 = s; if (MORE[n]) s = s.replace(/score:"([^"]*)"/, (_, t) => `score:"${t} ; ${MORE[n]}"`); writeFileSync(here(`app/was/csr/${n}.js`), s0); writeFileSync(here(`app/pkg/csr/${n}.js`), s); }
console.log('app ready');
