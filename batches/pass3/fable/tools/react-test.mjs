// node tools/react-test.mjs [engine] : the conditional people already write, {on ? <PauseIcon /> : <PlayIcon />}, in React 19 under StrictMode, with this folder's library.
// Time is held by the test (performance.now and requestAnimationFrame), so every moment can be looked at twice. Needs app/out.js: node tools/app.mjs, then bun build in app/.
import { readFileSync } from 'node:fs'; import { browser } from './kit.mjs';
const engine = process.argv[2] || 'chromium', js = readFileSync(new URL('../app/out.js', import.meta.url), 'utf8');
await browser(async page => { const errors = []; page.on('console', m => (m.type() === 'error' || m.type() === 'warning') && errors.push(m.text())); page.on('pageerror', e => errors.push(String(e)));
  await page.setContent('<body></body>'); await page.evaluate(() => { let T = 1000, id = 0; const q = new Map(); performance.now = () => T; window.requestAnimationFrame = f => { q.set(++id, f); return id; }; window.cancelAnimationFrame = i => q.delete(i);
    window.tick = (ms, step = 16) => { for (const e = T + ms; T < e;) { T = Math.min(e, T + step); const run = [...q]; q.clear(); run.forEach(([, f]) => f(T)); } }; window.waiting = () => q.size; });
  await page.addScriptTag({ content: js });
  const rows = await page.evaluate(async () => { const out = [], ok = (name, pass, note = '') => out.push([pass ? 'ok  ' : 'FAIL', name, note]), real = ms => new Promise(r => setTimeout(r, ms)), S = 48, $ = s => document.querySelector(s);
    const pic = async svg => { const v = svg.cloneNode(true); v.setAttribute('width', S); v.setAttribute('height', S); v.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); v.removeAttribute('fill'); const im = new Image(); im.src = 'data:image/svg+xml,' + encodeURIComponent(new XMLSerializer().serializeToString(v)); await im.decode(); const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'); x.drawImage(im, 0, 0); return x.getImageData(0, 0, S, S).data.filter((_, i) => i % 4 === 3); };
    const apart = (p, r) => { let e = 0, u = 1; p.forEach((v, i) => { e += Math.abs(v - r[i]); u += Math.max(v, r[i]); }); return +(100 * e / u).toFixed(1); }, box = s => $(s + ' svg').lastElementChild, plain = s => !box(s).querySelector('mask,defs,[data-c],[transform]') && box(s).children.length < 3;
    // server first: the markup is what it was
    const [now, was] = T.ssr(); ok('server markup is unchanged', now === was, `${now.length} characters`);
    T.mount(); await real(400); tick(50);
    ok('nothing changes on mount under StrictMode', ['#pp', '#eye', '#save', '#sync', '#page', '#rekey', '#vol', '#lock'].every(plain));
    // 1. play > pause
    const play = await pic($('#pp svg')), svg0 = $('#pp svg'); refs.length = 0; set({ on: true }); const svg1 = $('#pp svg'), first = await pic(svg1);
    ok('a new <svg> element, as React made it', svg1 !== svg0 && !svg0.isConnected);
    ok('refs: the old one let go, the new one holds its own <svg>', refs.some(([n, e]) => n === 'play' && e === null) && refs.some(([n, e]) => n === 'pause' && e === svg1), refs.map(([n, e]) => n + ':' + (e ? 'svg' : 'null')).join(' '));
    ok('the first picture of the new element is the old drawing', apart(play, first) < 2, apart(play, first) + '% apart'); await real(60);
    tick(150); const mid = await pic(svg1); ok('half way it is neither', apart(mid, play) > 20, apart(mid, play) + '% from play'); tick(1500); await real(20);
    const pause = await pic(svg1); ok('it ends as the plain drawing of pause', plain('#pp') && apart(pause, play) > 30, box('#pp').innerHTML.length + ' characters, no stage');
    // 2. turned back in the middle, both directions
    for (const [from, to] of [[true, false], [false, true]]) { set({ on: from }); tick(1500); await real(60); tick(1500); const rest = await pic($('#pp svg'));
      set({ on: to }); await real(60); tick(130); const a = await pic($('#pp svg')); set({ on: from }); const b = await pic($('#pp svg')); await real(60); const b2 = await pic($('#pp svg'));
      ok(`${from ? 'pause>play' : 'play>pause'} turned back at 130 ms: no jump`, apart(a, b) < 2 && apart(a, b2) < 2, `${apart(a, b)}% and ${apart(a, b2)}% apart; ${apart(a, rest)}% from rest`); tick(120); const c = await pic($('#pp svg')); tick(2000); await real(20); const end = await pic($('#pp svg'));
      ok('  and it moves back toward where it came from', apart(c, rest) < apart(a, rest), `${apart(a, rest)}% > ${apart(c, rest)}%`); ok('  and ends on the plain drawing', plain('#pp') && apart(end, rest) < 1, apart(end, rest) + '%'); }
    const g = T.glyphOf($('#pp svg')); ok('the icon in charge afterwards can be played', !!g && await Promise.race([T.M.play($('#pp svg')).then(() => 1), real(50).then(() => { tick(1200); return real(30); }).then(() => 2)]) > 0 && plain('#pp'));
    // 3. a real click: press winds up, the click changes the icon
    set({ on: false }); tick(1500); await real(60); tick(1500);
    const hit = $('#pp'), r = hit.getBoundingClientRect(), ev = (t, C = PointerEvent) => hit.dispatchEvent(new C(t, { bubbles: true, clientX: r.x + 5, clientY: r.y + 5, pointerType: 'mouse', button: 0, pointerId: 1 }));
    ev('pointerdown'); tick(200); const held = await pic($('#pp svg')); ev('pointerup'); ev('click', MouseEvent); const after = await pic($('#pp svg')); await real(60); tick(16);
    ok('pressed, then clicked: the wound-up drawing carries on into the change', apart(held, after) < 3, apart(held, after) + '% apart'); tick(2000); await real(20); ok('  ends plain', plain('#pp'));
    // 4. shared ink: eye > eye-slash with a neighbour before it; then a change of weight meanwhile
    const eye = await pic($('#eye svg')); set({ hid: true }); const e0 = await pic($('#eye svg')); await real(60); tick(140); const e1 = await pic($('#eye svg')); tick(1500); await real(20); const e2 = await pic($('#eye svg'));
    ok('eye > eye-slash: starts as eye, most ink never moves', apart(eye, e0) < 2 && apart(e1, eye) < 45 && apart(e1, e2) > 3 && plain('#eye'), `mid: ${apart(e1, eye)}% from eye, ${apart(e1, e2)}% from eye-slash`);
    // 5. too small to see: lock > lock-open cuts and performs
    set({ open: true }); await real(60); tick(16); const moving = !plain('#lock'); tick(1500); ok('lock > lock-open: its own action plays, then rest', moving && plain('#lock'));
    // 6. a third icon in the middle
    set({ vol: 1 }); await real(60); tick(120); const v1 = await pic($('#vol svg')); set({ vol: 0 }); const v2 = await pic($('#vol svg')); await real(60); tick(2000); await real(20);
    ok('speaker-high > low > x, third in the middle: no jump, ends plain', apart(v1, v2) < 2 && plain('#vol'), apart(v1, v2) + '% apart');
    // 7. not a replacement
    set({ page: 1 }); ok('another icon in a parent that was itself replaced: no change played', plain('#page')); set({ key: 1 }); ok('the same icon under a new key: nothing played', plain('#rekey'));
    // 8. waiting
    set({ sync: true }); await real(60); tick(300); const t1 = box('#sync').innerHTML; tick(300); const t2 = box('#sync').innerHTML; ok('aria-busy on the button: arrows-clockwise keeps turning', !plain('#sync') && t1 !== t2);
    tick(3000); ok('  still going after 3 s', !plain('#sync')); set({ sync: false }); await real(30); let n = 0; while (!plain('#sync') && n < 200) { tick(16); n++; } ok('  busy over: it finishes the round and rests', plain('#sync') && n > 10, `${n * 16} ms after`);
    set({ busy: true }); await real(80); tick(1500); await real(30); tick(200); const s1 = box('#save').innerHTML; tick(200); ok('spinner put in place of copy: goes round by itself', !plain('#save') && s1 !== box('#save').innerHTML);
    const sp = await pic($('#save svg')); set({ busy: false, done: true }); const ck = await pic($('#save svg')); ok('spinner > check: the turning spinner is the first picture of the new element', apart(sp, ck) < 6, apart(sp, ck) + '% apart (measured on a copy drawn as an image; WebKit draws a turning drawing behind a mask about 4% softer there. On screen it is 0 of 255: tools/mask-check.mjs)'); await real(60); tick(2500); await real(20); ok('  ends as the plain check', plain('#save'));
    ok('nothing left running', waiting() === 0, waiting() + ' frames asked for');
    // 9. hydration
    const el = T.hydrate(); await real(300); tick(50); ok('hydrates', el.querySelectorAll('svg').length === 8);
    return out; });
  console.log(engine + '\n' + rows.map(r => r.join(' ')).join('\n')); const bad = errors.filter(e => !/Download the React DevTools/.test(e)); console.log(bad.length ? 'console: ' + bad.slice(0, 6).join('\n') : 'console: clean'); process.exitCode = rows.some(r => r[0] === 'FAIL') || bad.length ? 1 : 0; }, engine);
