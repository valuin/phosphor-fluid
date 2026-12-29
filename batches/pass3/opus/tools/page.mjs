// Bundles the changed player for a test page. page(p, names): window.make(name, weight) -> { live, player, host }, with the drawings of those icons.
import { execFileSync } from 'node:child_process'; import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'; import { fileURLToPath } from 'node:url'; import { defs, here } from './lib.mjs';
export function bundle(entry, out) { mkdirSync(new URL('out/', here), { recursive: true }); execFileSync('bun', ['build', fileURLToPath(new URL(entry, here)), '--outfile', fileURLToPath(new URL('out/' + out, here)), '--target', 'browser'], { stdio: ['ignore', 'ignore', 'inherit'] }); return readFileSync(new URL('out/' + out, here), 'utf8'); }
export async function page(p, names, over = {}) {
  const js = bundle('tools/harness.js', 'harness.js'); await p.addScriptTag({ type: 'module', content: js }); const D = {}; for (const n of names) { const d = defs[n.replace('+', '')]; if (!d) throw Error('no icon ' + n); D[n] = { ...d, ...over[n], name: n }; } await p.waitForFunction(() => window.setup); await p.evaluate(D => setup(D), D);
}
