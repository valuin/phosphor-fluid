// Headless engines for the tools. npm run setup installs them.
import { fileURLToPath } from 'node:url'; import { existsSync, readdirSync, readFileSync } from 'node:fs';
export const root = new URL('../', import.meta.url), read = f => readFileSync(new URL(f, root), 'utf8'), CORE = 'vendor/phosphor-core/raw/';
export const names = readdirSync(new URL(CORE + 'regular/', root)).filter(f => f.endsWith('.svg')).map(f => f.slice(0, -4)).sort();
export const art = (n, w) => read(`${CORE}${w}/${n}${w === 'regular' ? '' : '-' + w}.svg`).trim();
export async function browser(fn, engine = 'chromium') {
  const at = process.env.PW_CORE || fileURLToPath(new URL('node_modules/playwright-core/index.mjs', root)); if (!existsSync(at)) throw Error('First: npm run setup');
  const pw = await import(at), b = await pw[engine].launch({ headless: true, ...(engine === 'chromium' && process.env.AGENT_BROWSER_EXECUTABLE_PATH ? { executablePath: process.env.AGENT_BROWSER_EXECUTABLE_PATH } : {}) });
  try { const p = await b.newPage(); p.on('pageerror', e => console.log('PAGE ERROR', e.message)); p.on('console', m => m.type() === 'error' && console.log('PAGE', m.text())); return await fn(p, b); } finally { await b.close(); }
}
const plain = f => read(f).replace(/^import .*\n/gm, '').replace(/^export /gm, '');
export const player = () => `${plain('src/time.js')}\nconst { Swap, shown } = (() => { ${plain('src/become.js')}; return { Swap, shown }; })();\n${plain('src/player.js')}`;
/** Split a list over several browsers at once and join the results in order. */
export async function pooled(list, fn, n = 6, engine) { n = Math.min(n, +process.env.AG_BROWSERS || 3); // six writers share this machine
  const size = Math.ceil(list.length / n) || 1, parts = Array.from({ length: Math.ceil(list.length / size) }, (_, i) => list.slice(i * size, (i + 1) * size)); return (await Promise.all(parts.map(p => browser(page => fn(page, p), engine)))).flat(); }
