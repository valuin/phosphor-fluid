// node tools/sdk.mjs [out] [--pack: reuse the last measurements, package only] : builds the package people install. The same names, paths and types as @phosphor-icons/react, plus motion.
import { execFileSync } from 'node:child_process'; import { mkdirSync, readFileSync, writeFileSync, copyFileSync, unlinkSync } from 'node:fs'; import { fileURLToPath } from 'node:url'; import { join } from 'node:path';
import { art as official, names, pooled, root } from './browser.mjs'; import { compileAll } from './compile.mjs'; import { load } from './scores.mjs'; import { bind, measure } from '../src/compile/parts.js'; import { parse, format, PIVOTED } from '../src/score.js';
const at = p => fileURLToPath(new URL(p, root)), out = process.argv.slice(2).find(a => a[0] !== '-') || at('dist/package'), W = ['bold', 'light', 'thin']; for (const d of ['dist/csr', 'dist/ssr', 'dist/lib']) mkdirSync(join(out, d), { recursive: true });
// Names Phosphor renamed and still exports.
const OLD = { Pulse: 'Activity', BoxArrowDown: 'ArchiveBox', TrayArrowDown: 'ArchiveTray', Asclepius: 'Caduceus', SealCheck: 'CircleWavyCheck', Seal: 'CircleWavy', SealQuestion: 'CircleWavyQuestion', SealWarning: 'CircleWavyWarning', FileDashed: 'FileDotted', FileMagnifyingGlass: 'FileSearch', FolderDashed: 'FolderDotted', Folder: 'FolderNotch', FolderMinus: 'FolderNotchMinus', FolderOpen: 'FolderNotchOpen', FolderPlus: 'FolderNotchPlus', FolderSimpleDashed: 'FolderSimpleDotted', Infinity: 'Lemniscate', TextB: 'TextBolder' };
const also = P => `${P}Icon as ${P}${OLD[P] ? `, ${P}Icon as ${OLD[P]}Icon` : ''}`;
const pascal = n => n.split('-').map(s => s[0].toUpperCase() + s.slice(1)).join(''), inner = s => s.replace(/<svg[^>]*>|<\/svg>|<rect width="256" height="256" fill="none"\/>/g, '').trim();
// Strokes lose what the group around them says; dots say that they have none.
const strokes = s => inner(s).replace(/<(?!g\b|\/)(\w+)([^>]*?)\s*\/?>(?:<\/\1>)?/g, (_, tag, a) => { const has = k => new RegExp(` ${k}="`).test(a), miter = has('stroke-miterlimit'), stroke = has('stroke'); a = a.replace(/ (stroke|stroke-width|stroke-linecap|stroke-linejoin)="[^"]*"/g, ''); return `<${tag}${a}${stroke ? miter ? ' stroke-linecap="butt" stroke-linejoin="miter"' : '' : ' stroke="none"'}/>`; });
const FAINT = /<g[^>]*opacity="0\.\d"[^>]*>.*?<\/g>|<\w+[^>]*opacity="0\.\d"[^>]*\/>/gs, shade = s => (inner(s).match(FAINT) || []).join(''), shadeless = s => inner(s).replace(FAINT, '');
/** The line as written, with every pivot worked out and parts numbered as they stand in this drawing. */
const settle = (text, boxes, to) => format(parse(text).map(c => { if (c.move === 'pour') return c; const turn = c.parts && Array.isArray(c.parts[0]), groups = turn ? c.parts : [c.parts || null], num = g => g && g.map(i => to[i]);
  if (PIVOTED.includes(c.move) && !Array.isArray(c.at)) { const xy = groups.map(g => { const b = g ? g.map(i => boxes[i]) : boxes, l = Math.min(...b.map(p => p[0])), t = Math.min(...b.map(p => p[1])), r = Math.max(...b.map(p => p[2])), m = Math.max(...b.map(p => p[3])), x = (l + r) / 2, y = (t + m) / 2; return ({ top: [x, t], bottom: [x, m], left: [l, y], right: [r, y] }[c.at] || [x, y]).map(Math.round); }); c = { ...c, at: turn ? xy : xy[0] }; }
  return c.parts ? { ...c, parts: turn ? groups.map(num) : num(c.parts) } : c; }));
const scores = load(), lock = JSON.parse(readFileSync(at('src/parts.json')));
const kept = at('dist/defs.json'), defs = process.argv.includes('--pack') ? JSON.parse(readFileSync(kept)) : Object.assign({}, ...await pooled(names, async (page, part) => {
  const mine = Object.fromEntries(Object.entries(scores).filter(([k]) => part.includes(k.split('@')[0]))), { reads, errors } = await compileAll(page, mine); if (errors.length) throw Error(errors.join('\n')); const now = Object.fromEntries(await Promise.all(['regular', ...W].map(async w => [w, await measure(page, part.map(n => official(n, w)))]))), res = {};
  part.forEach((n, k) => { const reg = strokes(official(n, 'regular')), read = reads[n], was = lock[n] ?? now.regular[k], d = { score: settle(scores[n], was, bind(was, now.regular[k])), line: reg };
    for (const w of W) { const s = strokes(official(n, w)); if (s === reg) continue; d[w] = s; const map = bind(now.regular[k], now[w][k]).map(i => i ?? -1); if (map.some((v, i) => v !== i) || now[w][k].length !== map.length) (d.map ??= {})[w] = map; }
    for (const w of W) if (scores[`${n}@${w}`]) { const was = lock[`${n}@${w}`] ?? now[w][k]; (d.alt ??= {})[w] = settle(scores[`${n}@${w}`], was, bind(was, now[w][k])); }
    { const duotone = official(n, 'duotone'); d.tone = shade(duotone); d.toneOf = read.tone; if (read.ownLine) { d.duo = strokes(shadeless(duotone)); d.duoOf = read.duo; } } d.look = read.look.join(''); d.box = read.box; if (read.badge) d.badge = read.badge; if (Object.keys(read.gap).length) d.gap = read.gap; if (Object.keys(read.open).length) d.open = read.open;
    d.fill = read.loops.length ? read.loops.map(L => { const row = [L.d, (L.hole ? 1 : 0) | (L.thin ? 2 : 0) | (L.redrawn ? 4 : 0) | (L.lost >= .3 ? 8 : 0), L.by, L.has, L.in]; while (row.length > 1 && (row.at(-1) === 0 || row.at(-1).length === 0)) row.pop(); return row; }) : inner(official(n, 'fill'));
    res[n] = d; });
  return [res]; }, 6)); writeFileSync(kept, JSON.stringify(defs));
const put = (f, s) => writeFileSync(join(out, f), s), NOTE = '// Drawing: Phosphor Icons, MIT, https://phosphoricons.com\n', js = d => JSON.stringify(d).replace(/"([a-zA-Z]+)":/g, '$1:');

// The same icon definitions feed individual JS files and shared TypeScript declarations.
function emitIcons(put) {
const b64 = (n, w) => 'data:image/svg+xml;base64,' + Buffer.from(official(n, w).replace('<svg ', '<svg width="20" height="20" ').replace(/<rect width="256" height="256" fill="none"\/>/, '<rect width="256" height="256" fill="#fff" rx="40"/>').replaceAll('currentColor', '#000')).toString('base64');
for (const n of names) { const P = pascal(n), d = defs[n];
  put(`dist/csr/${P}.js`, `"use client";\n${NOTE}import { icon } from "../lib/base.js";\nexport const ${P}Icon = /*#__PURE__*/ icon("${P}", ${js(d)});\nexport { ${also(P)} };\n`);
  const { score, look, toneOf, duoOf, box, badge, gap, open, map, alt, ...flat } = d; if (Array.isArray(flat.fill)) flat.fill = `<path d="${flat.fill.map(l => l[0]).join('')}"/>`;
  put(`dist/ssr/${P}.js`, `${NOTE}import { still } from "../lib/ssr.js";\nexport const ${P}Icon = /*#__PURE__*/ still("${P}", ${js(flat)});\nexport { ${also(P)} };\n`);
  const types = `import { Icon } from "../lib/types.js";\n/**\n * @regular ![](${b64(n, 'regular')})\n * @fill ![](${b64(n, 'fill')})\n * @score \`${score}\`\n */\nexport declare const ${P}Icon: Icon;\n/** @deprecated Use ${P}Icon */\nexport declare const ${P}: Icon;\n${OLD[P] ? `/** @deprecated Use ${P}Icon */\nexport declare const ${OLD[P]}Icon: Icon;\n` : ''}`; put(`dist/csr/${P}.d.ts`, types); }
const all = dir => names.map(n => `export { ${pascal(n)}, ${pascal(n)}Icon${OLD[pascal(n)] ? `, ${OLD[pascal(n)]}Icon` : ''} } from "./${dir}${pascal(n)}.js";`).join('\n') + '\n';
put('dist/index.js', `export { IconContext, IconBase } from "./lib/base.js";\nexport * as SSR from "./ssr/index.js";\n${all('csr/')}`); put('dist/ssr/index.js', `export { SSRBase } from "../lib/ssr.js";\n${all('')}`);
}

// Both barrels share the same declarations. Sixteen per file keeps the root graph small
// without making a single direct import load the whole catalogue.
const groupSize = 16, groups = [];
let iconCount = 0;
emitIcons((file, text) => {
  if (!file.endsWith('.d.ts')) return put(file, text);
  const group = Math.floor(iconCount++ / groupSize);
  // Keep one Icon import and all preview, score and deprecation comments.
  const body = text.indexOf('\n') + 1;
  groups[group] ??= text.slice(0, body);
  groups[group] += text.slice(body);
  // Re-export just this icon and its aliases, including historical names.
  const members = Array.from(text.matchAll(/^export declare const (\w+):/gm), match => match[1]);
  put(file, `export { ${members.join(', ')} } from "../types/${group}.js";\n`);
});
mkdirSync(join(out, 'dist/types'), { recursive: true });
groups.forEach((text, i) => put(`dist/types/${i}.d.ts`, text));
const icons = dir => groups.map((_, i) => `export * from "${dir}types/${i}.js";\n`).join('');
put('dist/index.d.ts', `export type * from "./lib/types.js";\nexport { IconContext, IconBase } from "./lib/index.js";\nexport * as SSR from "./ssr/index.js";\n${icons('./')}`);
put('dist/ssr/index.d.ts', `export type * from "../lib/types.js";\nexport { SSRBase } from "../lib/index.js";\n${icons('../')}`);
// Plain modules, one per file, for the app's own bundler: no glue of ours between them.
const LIB = { base: 'react/base', stage: 'react/stage', score: 'score', art: 'react/art', ssr: 'react/ssr', motion: 'react/motion', index: 'react/lib', listen: 'listen', player: 'player', become: 'become', cut: 'compile/cut' };
// Transpile all modules together, retaining the source paths until we rewrite imports for dist/lib.
const modules = at('dist/sdk-modules');
execFileSync('bun', ['build', '--no-bundle', '--minify', '--root', at('src'), '--outdir', modules,
  ...Object.values(LIB).map(src => at(`src/${src}.js`))]);
for (const [file, src] of Object.entries(LIB)) {
  const code = readFileSync(join(modules, `${src}.js`), 'utf8').replace(/(["'])\.\.?\/(?:compile\/)?(\w+)\.js\1/g, '"./$2.js"');
  put(`dist/lib/${file}.js`, (file === 'base' ? '"use client";\n' : '') + code);
}
// For Jest and older tools that still use require(): everything in one file, as Phosphor does.
put('dist/all.js', 'export * from "./index.js"; export { SSRBase } from "./lib/ssr.js"; export * from "./lib/motion.js";\n'); execFileSync('bun', ['build', join(out, 'dist/all.js'), '--outfile', join(out, 'dist/index.cjs'), '--format', 'cjs', '--minify-whitespace', '--minify-syntax', '--external', 'react'], { stdio: ['ignore', 'ignore', 'inherit'] }); unlinkSync(join(out, 'dist/all.js'));
for (const f of ['types', 'index', 'motion']) copyFileSync(at(`src/react/${f}.d.ts`), join(out, `dist/lib/${f}.d.ts`)); for (const f of ['LICENSE', 'LICENSE-PHOSPHOR']) copyFileSync(at(f), join(out, f));
// npm shows the README without the files beside it, so its pictures and links point at GitHub.
const REPO = 'valuin/phosphor-fluid'; put('README.md', readFileSync(at('README.md'), 'utf8').replace(/(src|srcset)="(?!https?:)/g, `$1="https://raw.githubusercontent.com/${REPO}/main/`).replace(/\]\((?!https?:|#)/g, `](https://github.com/${REPO}/blob/main/`));
const to = (types, js) => ({ types: `./dist/${types}.d.ts`, import: `./dist/${js}.js`, require: './dist/index.cjs' }), csr = to('csr/*', 'csr/*'), ssr = to('csr/*', 'ssr/*'), one = p => to(p, p);
put('package.json', JSON.stringify({ name: 'phosphor-fluid', version: JSON.parse(readFileSync(at('package.json'))).version, description: 'Phosphor icons, in motion. A community drop-in for @phosphor-icons/react.', keywords: ['phosphor', 'phosphor-icons', 'icons', 'animated-icons', 'animation', 'motion', 'morph', 'svg', 'react'], homepage: 'https://phosphorfluid.valtrizt.com', repository: { type: 'git', url: `git+https://github.com/${REPO}.git` }, bugs: `https://github.com/${REPO}/issues`, author: 'valuin', license: 'MIT', files: ['dist', 'LICENSE-PHOSPHOR'], type: 'module', sideEffects: false, main: './dist/index.cjs', module: './dist/index.js', types: './dist/index.d.ts',
  exports: { '.': one('index'), './motion': one('lib/motion'), './lib': one('lib/index'), './ssr': one('ssr/index'), './dist/ssr': one('ssr/index'), './dist/ssr/*': ssr, './dist/csr/*': csr, './dist/icons/*': csr, './dist/lib/*': one('lib/*'), './package.json': './package.json', './*': csr }, peerDependencies: { react: '>=16.8' } }, null, 2) + '\n');
console.log(names.length, 'icons ->', out);
