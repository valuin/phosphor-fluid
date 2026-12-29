// One set of listeners serves the whole page. Pointing at, focusing or pressing the button, link or label around an icon plays it.
export const glyphs = new WeakMap(), HOST = '[data-ag]'; const ZONE = 'button,a,label,summary,[role=button],[role=tab],[role=menuitem],[data-ag-zone]';
export const glyphOf = host => glyphs.get(host);
/** Is something under way here? aria-busy="true" on the icon itself or on the control around it, no further out. */
export const waits = host => { const b = host.closest('[aria-busy=true]'); return !!b && (b === host || b === host.closest(ZONE)); };
let listening = false, pressed = [], under = null, byKey = false;
export function listen() {
  if (listening) return; listening = true;
  const zone = t => t instanceof Element ? t.closest(ZONE) || t.closest(HOST) : null, live = (z, why) => z ? (z.matches(HOST) ? [z] : [...z.querySelectorAll(HOST)]).filter(h => !h.hasAttribute('still')).map(glyphOf).filter(g => g && (!g.when || g.when.includes(why))) : [];
  const on = (type, f) => document.addEventListener(type, f, { passive: true, capture: true }), release = ok => { const was = pressed; pressed = []; queueMicrotask(() => was.forEach(g => g.held && (ok ? g.play() : g.drop()))); };
  on('pointerover', e => { if (e.pointerType !== 'mouse' || e.buttons) return; const z = zone(e.target); if (z && !(e.relatedTarget instanceof Node && z.contains(e.relatedTarget))) live(z, 'hover').forEach(g => g.play(undefined, true)); });
  // The keyboard gets the same: arriving on a control plays it like a pointer passing by, a key held down winds it up.
  on('focusin', e => { const z = zone(e.target); if (z === e.target && !pressed.length && z.matches(':focus-visible')) live(z, 'focus').forEach(g => g.play(undefined, true)); });
  on('keydown', e => { const z = zone(e.target); if (e.repeat || pressed.length || z !== e.target || !(e.key === 'Enter' || e.key === ' ' && z.localName !== 'a')) return; byKey = true; pressed = live(z, 'press'); pressed.forEach(g => g.hold()); });
  on('keyup', () => byKey && setTimeout(release, 0, !(byKey = false))); on('focusout', () => { if (byKey) { byKey = false; release(false); } });
  on('pointerdown', e => { if (e.button) return; byKey = false; under = zone(e.target); pressed = live(under, 'press'); pressed.forEach(g => g.hold()); });
  new MutationObserver(m => m.forEach(({ target: t }) => (t.matches(HOST) ? [t] : t.matches(ZONE) ? [...t.querySelectorAll(HOST)] : []).forEach(h => glyphOf(h)?.busy(waits(h))))).observe(document, { subtree: true, attributes: true, attributeFilter: ['aria-busy'] }); // busy begins and ends
  on('pointerup', e => setTimeout(release, 0, !!under?.contains(e.target))); on('pointercancel', () => release(false)); // the click handler may change the look first; then it plays into that
}
