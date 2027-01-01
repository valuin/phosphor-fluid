// The built package in an app of its own, for the checks that look at it in a browser: node tools/<check>.mjs [chromium|webkit|firefox] [--app=<folder>]. Without an engine: all three.
// The app is made in dist/app, with the newest React. For another React, name a folder where react, react-dom, @phosphor-icons/react and phosphor-fluid are installed.
import { execFileSync } from 'node:child_process'; import { cpSync, mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'; import { fileURLToPath } from 'node:url'; import { basename, join, resolve } from 'node:path'; import { browser, root } from './browser.mjs';
const check = basename(process.argv[1], '.mjs'); // two checks may run at the same time, so each has its own bundle
const args = process.argv.slice(2), only = args.find(a => !a.startsWith('--')), given = args.find(a => a.startsWith('--app='))?.slice(6), app = given ? resolve(given) : fresh(); export const dir = join(app, 'out', check); mkdirSync(dir, { recursive: true });
function fresh() { const app = fileURLToPath(new URL('dist/app', root)); mkdirSync(app, { recursive: true });
  if (!existsSync(join(app, 'node_modules/react'))) { writeFileSync(join(app, 'package.json'), '{ "private": true }'); execFileSync('npm', ['install', '--no-audit', '--no-fund', '--silent', 'react', 'react-dom', '@phosphor-icons/react'], { cwd: app, stdio: 'inherit' }); }
  cpSync(fileURLToPath(new URL('dist/package', root)), join(app, 'node_modules/phosphor-fluid'), { recursive: true }); return app; }
writeFileSync(join(app, `${check}.jsx`), `import * as R from 'react'; import { createRoot, hydrateRoot } from 'react-dom/client'; import { renderToString } from 'react-dom/server.browser'; import { flushSync } from 'react-dom';
import { BellIcon, HeartIcon, LockIcon, ArrowRightIcon, WifiHighIcon, CameraIcon, HourglassLowIcon, IconContext, IconBase, defineIcon, SSR } from 'phosphor-fluid'; import * as X from 'phosphor-fluid/extras'; import * as XS from 'phosphor-fluid/extras/ssr'; import * as M from 'phosphor-fluid/motion'; import * as P from '@phosphor-icons/react'; import { glyphOf } from './node_modules/phosphor-fluid/dist/lib/listen.js';
Object.assign(window, { R, h: R.createElement, createRoot, hydrateRoot, renderToString, flushSync, A: { BellIcon, HeartIcon, LockIcon, ArrowRightIcon, WifiHighIcon, CameraIcon, HourglassLowIcon, IconContext, IconBase, defineIcon, SSR }, X, XS, M, P: { BellIcon: P.BellIcon, HeartIcon: P.HeartIcon, LockIcon: P.LockIcon }, glyphOf });`);
execFileSync('bun', ['build', join(app, `${check}.jsx`), '--outdir', dir, '--entry-naming', 'entry.js', '--splitting', '--target', 'browser', '--define', 'process.env.NODE_ENV="development"'], { stdio: ['ignore', 'ignore', 'inherit'] });
/** Runs the check in each engine. test: ({ engine, b: browser, p: a page, open, show: put a component on the page, ok: note a result }) */
export async function inEngines(test) {
  let bad = 0; for (const engine of only ? [only] : ['chromium', 'webkit', 'firefox']) await browser(async (_, b) => {
    const log = [], errs = [], ok = (n, v) => { if (!v) bad++; log.push(`${v ? 'ok  ' : 'FAIL'} ${n}`); };
    const open = async o => { const c = await b.newContext({ viewport: { width: 500, height: 600 }, ...o }), p = await c.newPage(); p.setDefaultTimeout(6000); p.on('console', m => /error|warning/.test(m.type()) && errs.push(m.text().slice(0, 240))); p.on('pageerror', e => errs.push(e.message)); p.asked = [];
      await p.route('http://app.test/**', r => { const f = new URL(r.request().url()).pathname.slice(1); p.asked.push(f); if (!f) return r.fulfill({ contentType: 'text/html', body: '<!doctype html><meta name=viewport content="width=device-width"><style>body{font:20px sans-serif;margin:40px}button{padding:20px;display:block;margin:10px}.fill-red{fill:rgb(255,0,0)}</style><div id=app></div><script type=module src=/entry.js></script>' }); return existsSync(join(dir, f)) ? r.fulfill({ contentType: 'text/javascript', body: readFileSync(join(dir, f)) }) : r.fulfill({ status: 404 }); });
      await p.goto('http://app.test/'); await p.waitForFunction(() => window.A); return p; };
    const p = await open(), show = f => p.evaluate(async f => { window.root?.unmount(); await new Promise(f => setTimeout(f)); app.innerHTML = ''; /* in one go, the icons of the last page would turn into those of this one */ window.root = createRoot(app); flushSync(() => root.render(h(R.StrictMode, null, h(eval(`(${f})`))))); }, String(f));
    await test({ engine, b, p, open, show, ok, errs });
    ok(`no errors or warnings${errs.length ? ': ' + errs.slice(0, 3).join(' | ') : ''}`, !errs.length);
    console.log(`${engine}: ${log.filter(l => l.startsWith('ok')).length} ok, ${log.filter(l => l.startsWith('FAIL')).length} failed`); console.log(log.filter(l => l.startsWith('FAIL')).join('\n'));
  }, engine);
  process.exitCode = bad ? 1 : 0;
}
