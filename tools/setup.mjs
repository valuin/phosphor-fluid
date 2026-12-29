// npm run setup [-- webkit firefox] : gets what the repo needs but does not hold: Phosphor's drawings, the packages of the site, and the browsers the tools measure in (Chromium, plus the ones you name). Safe to run again.
import { execFileSync } from 'node:child_process'; import { existsSync, mkdirSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
const PHOSPHOR = '2b75f3ad12b420c9504ef05df8d2564a28f8500e'; // the version the scores were written for
const PLAYWRIGHT = '1.66.1';
const root = fileURLToPath(new URL('../', import.meta.url)), art = root + 'vendor/phosphor-core';
const run = (command, ...args) => execFileSync(command, args, { cwd: root, stdio: 'inherit' }), git = (...args) => run('git', '-C', art, ...args);
const has = () => existsSync(art + '/.git') && execFileSync('git', ['-C', art, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim() === PHOSPHOR;
if (!has()) { mkdirSync(art, { recursive: true }); git('init', '--quiet'); git('fetch', '--quiet', '--depth', '1', 'https://github.com/phosphor-icons/core', PHOSPHOR); git('checkout', '--quiet', PHOSPHOR); }
run('bun', 'install', '--cwd', 'site');
run('npm', 'install', '--no-save', '--no-audit', '--no-fund', `playwright-core@${PLAYWRIGHT}`);
run(process.execPath, 'node_modules/playwright-core/cli.js', 'install', '--only-shell', 'chromium', ...process.argv.slice(2));
console.log('Ready. Next: npm run build');
