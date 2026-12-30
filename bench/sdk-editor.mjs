// node bench/sdk-editor.mjs <app> [second app] — warm diagnostics and hover on installed packages.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';

const apps = process.argv.slice(2).map(app => resolve(app));
assert(apps.length, 'Pass an app with phosphor-fluid, TypeScript 5 or 6, and @types/react installed.');
const ts = createRequire(join(apps[0], 'package.json'))('typescript');
const options = {
  target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler,
  jsx: ts.JsxEmit.ReactJSX, strict: true, exactOptionalPropertyTypes: true, noUncheckedIndexedAccess: true, types: ['react'],
};
const names = 'Link Folder Phone ArrowLeft ShoppingCart Trash Microphone MagnifyingGlass Bell Heart DownloadSimple UploadSimple User Users BookmarkSimple CreditCard Eye FileText Wrench Rocket Lock Plus X CheckCircle Question'.split(' ');

// Exercise the same props, custom moves and callbacks through both import paths.
function consumer(direct) {
  const icons = names.map(name => name + 'Icon');
  const imports = direct
    ? names.map(name => `import { ${name}Icon } from "phosphor-fluid/${name}";`).join('\n')
    : `import { ${icons.join(', ')} } from "phosphor-fluid";`;
  const props = ['score={text}', 'motion="calm"', 'trigger="hover"',
    'score={own => own.map(c => c.move === "swing" ? { ...c, amount: 24 } : c)}',
    'score={[{ move: "hop", amount: 15 }]}'];
  return `${imports}
import { IconContext } from "phosphor-fluid/lib";
import { move, parse, format } from "phosphor-fluid/motion";
const moves = { hop: move([0, 1, 0], (v, { amount }) => "translate(0 " + v * amount + ")") };
const text = format(parse("all hop 24"));
export const toolbar = <IconContext.Provider value={{ moves, weight: "thin" }}>
  ${icons.map((icon, i) => `<${icon} aria-label="${icon}" ${props[i % props.length]} />`).join('\n  ')}
</IconContext.Provider>;`;
}

function editor(app, source) {
  const file = join(app, 'sdk-editor.tsx'), cache = new Map();
  const start = source.indexOf('"thin"') + 1;
  let text = source, version = 0, previous, current = ts.ScriptSnapshot.fromString(text);
  const service = ts.createLanguageService({
    ...ts.sys, getCurrentDirectory: () => app, getCompilationSettings: () => options,
    getDefaultLibFileName: ts.getDefaultLibFilePath, getScriptFileNames: () => [file],
    getProjectVersion: () => String(version), getScriptVersion: path => path === file ? String(version) : '0',
    getScriptSnapshot(path) {
      if (path === file) return current;
      if (!cache.has(path)) {
        const data = ts.sys.readFile(path);
        if (data === undefined) return;
        cache.set(path, ts.ScriptSnapshot.fromString(data));
      }
      return cache.get(path);
    },
  });
  const samples = [];
  function edit(weight, warm) {
    const length = text.indexOf('"', start) - start;
    text = text.slice(0, start) + weight + text.slice(start + length);
    previous = current;
    current = ts.ScriptSnapshot.fromString(text);
    current.getChangeRange = old => old === previous ? { span: { start, length }, newLength: weight.length } : undefined;
    version++;
    const hover = text.indexOf('<LinkIcon') + 2;
    const begin = performance.now();
    const errors = service.getSemanticDiagnostics(file);
    const info = service.getQuickInfoAtPosition(file, hover);
    const elapsed = performance.now() - begin;
    assert.deepEqual(errors.map(e => e.code), weight === 'bad' ? [2322] : []);
    assert.deepEqual(info.tags.map(tag => tag.name), ['regular', 'fill', 'score']);
    if (warm) samples.push(elapsed);
  }
  function report() {
    const files = service.getProgram().getSourceFiles().length;
    samples.sort((a, b) => a - b);
    const ms = p => samples[Math.ceil(p * samples.length) - 1].toFixed(2);
    console.log(app, files, 'files,', samples.length, 'edits, median', ms(0.5), 'ms, p90', ms(0.9), 'ms');
    service.dispose();
  }
  return { edit, report };
}

console.log('TypeScript', ts.version, 'from', apps[0]);
for (const app of apps) {
  const sdk = join(app, 'node_modules/phosphor-fluid'), hash = createHash('sha256');
  const paths = readdirSync(sdk, { recursive: true }).filter(p => p.endsWith('.d.ts')).sort();
  for (const path of ['package.json', ...paths]) hash.update(path).update(readFileSync(join(sdk, path)));
  const react = createRequire(join(app, 'package.json'))('@types/react/package.json');
  console.log(app === apps[0] ? 'Control artifact:' : 'Variant:', hash.digest('hex'), 'manifest and declarations, @types/react', react.version, app);
}
for (const direct of [false, true]) {
  console.log(direct ? 'Individual imports' : 'Root import');
  const editors = apps.map(app => editor(app, consumer(direct)));
  const weights = ['fill', 'thin', 'bad', 'bold', 'light', 'regular', 'bad', 'duotone'];
  for (let i = 0; i < 88; i++) {
    for (const { edit } of editors) edit(weights[i % weights.length], i >= 8);
    editors.reverse();
  }
  for (const { report } of editors) report();
}
