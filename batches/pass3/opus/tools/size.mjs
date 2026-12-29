// node tools/size.mjs : minified and gzipped, each file as the package ships it, before (base/) and after (src/).
import { execFileSync } from 'node:child_process'; import { gzipSync } from 'node:zlib'; import { existsSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
const at = f => fileURLToPath(new URL('../' + f, import.meta.url)), one = f => existsSync(at(f)) ? execFileSync('bun', ['build', '--no-bundle', '--minify', at(f)]).toString() : '', gz = s => s ? gzipSync(s, { level: 9 }).length : 0;
const bundle = (dir, f) => { const s = execFileSync('bun', ['build', at(`${dir}/${f}`), '--minify', '--external', 'react', '--external', './stage.js', '--target', 'browser']).toString(); return gz(s); };
for (const f of ['player.js', 'listen.js', 'score.js', 'element.js', 'react/base.js', 'react/stage.js']) console.log(f.padEnd(16), gz(one('base/' + f)), '->', gz(one('src/' + f)));
const all = d => bundle(d, 'react/base.js'); console.log('everything a React page downloads', all('base'), '->', all('src'), '=', all('src') - all('base'), 'bytes gzipped; the player alone', bundle('src', 'react/stage.js') - bundle('base', 'react/stage.js'));
