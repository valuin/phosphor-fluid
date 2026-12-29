// node tools/size.mjs : each library file as the package build minifies it (bun build --no-bundle --minify), gzipped, before and after this pass.
import { execFileSync } from 'node:child_process'; import { gzipSync } from 'node:zlib';
const here = f => new URL('../' + f, import.meta.url).pathname, FILES = ['player.js', 'listen.js', 'element.js', 'score.js', 'react/base.js', 'react/stage.js'], gz = f => gzipSync(execFileSync('bun', ['build', '--no-bundle', '--minify', here(f)], { encoding: 'utf8' }), { level: 9 }).length;
let a = 0, b = 0; for (const f of FILES) { const x = gz('before/' + f), y = gz('src/' + f); a += x; b += y; console.log(f.padEnd(16), String(x).padStart(6), String(y).padStart(6), (y - x >= 0 ? '+' : '') + (y - x)); }
console.log('all'.padEnd(16), String(a).padStart(6), String(b).padStart(6), '+' + (b - a));
const one = list => { const s = list.map(f => execFileSync('bun', ['build', '--no-bundle', '--minify', here(f)], { encoding: 'utf8' })).join('\n'); return gzipSync(s, { level: 9 }).length; };
for (const [name, list] of [['web component: player + listen + element', ['player.js', 'listen.js', 'element.js']], ['React, with the page: base + listen', ['react/base.js', 'listen.js']], ['React, after the page: stage + player + score', ['react/stage.js', 'player.js', 'score.js']]]) { const x = one(list.map(f => 'before/' + f)), y = one(list.map(f => 'src/' + f)); console.log(`${name}: ${x} > ${y} bytes gzipped together (+${y - x})`); }
// the player by part: what each of the two additions costs when it is the only one
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'; mkdirSync(here('data/abl'), { recursive: true });
const now = readFileSync(here('src/player.js'), 'utf8'), was = readFileSync(here('before/player.js'), 'utf8'), cut = now.indexOf('// ---- One drawing takes'), head = now.slice(0, cut), tail = now.slice(cut), shared = now.match(/^const AREA = .*$/m)[0], calm = "const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;";
writeFileSync(here('data/abl/waiting-only.js'), head); writeFileSync(here('data/abl/change-only.js'), was.replace('let uid = 0;', calm + '\n' + shared + '\nlet uid = 0;') + tail);
const p0 = gz('before/player.js'); console.log(`player.js with waiting only: +${gz('data/abl/waiting-only.js') - p0}; with the change of icon only: +${gz('data/abl/change-only.js') - p0}; with both: +${gz('src/player.js') - p0}`);
// whole downloads with only one of the two additions
writeFileSync(here('data/abl/element-change.js'), readFileSync(here('src/element.js'), 'utf8').replace(' if (icon.loop > 1 || waits(host)) g.busy(true);', '').replace(', waits }', ' }'));
const wc0 = one(['before/player.js', 'before/listen.js', 'before/element.js']), re0 = one(['before/react/stage.js', 'before/player.js', 'before/score.js']);
console.log(`web component with the change of icon only: +${one(['data/abl/change-only.js', 'before/listen.js', 'data/abl/element-change.js']) - wc0}; with waiting only: +${one(['data/abl/waiting-only.js', 'src/listen.js', 'src/element.js']) - wc0}`);
console.log(`React after the page with the change of icon only: +${one(['src/react/stage.js', 'data/abl/change-only.js', 'before/score.js']) - re0}; with waiting only: +${one(['src/react/stage.js', 'data/abl/waiting-only.js', 'src/score.js']) - re0}`);
