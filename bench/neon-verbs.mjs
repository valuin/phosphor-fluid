// Random sample of Neon's automatic verbs, for judging by eye.
import fs from 'node:fs'; const root = new URL('..', import.meta.url).pathname;
let s = fs.readFileSync(root + 'docs/research/neon/probe-rig.mjs', 'utf8').replaceAll('import.meta.url', JSON.stringify('file://' + root + 'docs/research/neon/probe-rig.mjs'));
s = s.replace(/console\.log\(JSON\.stringify\(\{\s*totalIcons/, 'globalThis.__r = results; (() => {})(JSON.stringify({ totalIcons'); fs.writeFileSync(root + 'bench/.neon.local.mjs', s);
await import('./.neon.local.mjs'); let x = 7; const rnd = () => (x = x * 16807 % 2147483647) / 2147483647;
const r = globalThis.__r, pick = new Set(); while (pick.size < 100) pick.add(Math.floor(rnd() * r.length));
console.log([...pick].map(i => r[i].name + ':' + r[i].verb).join(' '));
console.log('\nALL ring:', r.filter(x => x.verb === 'ring').map(x => x.name).filter((_, i) => i % 6 === 0).join(' '));
