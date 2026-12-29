// Bundles the changed player for a test page. page(p, names): window.make(name, weight) -> { live, player, host }, with the drawings of those icons.
import { execFileSync } from 'node:child_process'; import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'; import { fileURLToPath } from 'node:url'; import { defs, root } from './lib.mjs';
export function bundle(entry, out) { mkdirSync(new URL('dist/check/', root), { recursive: true }); execFileSync('bun', ['build', fileURLToPath(new URL(entry, root)), '--outfile', fileURLToPath(new URL('dist/check/' + out, root)), '--target', 'browser'], { stdio: ['ignore', 'ignore', 'inherit'] }); return readFileSync(new URL('dist/check/' + out, root), 'utf8'); }
export async function page(p, names, over = {}) {
  const js = bundle('tools/swap/harness.js', `harness-${process.pid}.js`); await p.addScriptTag({ type: 'module', content: js }); const D = {}; for (const n of names) { const d = defs[n.replace('+', '')]; if (!d) throw Error('no icon ' + n); D[n] = { ...d, ...over[n], name: n }; } await p.waitForFunction(() => window.setup); await p.evaluate(D => setup(D), D);
}
