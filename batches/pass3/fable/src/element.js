// <ag-icon name="bell"></ag-icon>  attributes: name, look (outline | duotone | fill), label, still (no reaction to the pointer).
// A new name changes the drawing where it stands: what both drawings share stays, a turned copy turns, a stranger turns the sign round. aria-busy="true" on the icon or the control around it keeps an icon going whose line allows it.
// Hovering, focusing or pressing the button, link or label around an icon plays it, by pointer or keyboard. One set of listeners serves the whole page.
import { Glyph, change } from './player.js';
import { glyphOf, glyphs, listen, waits } from './listen.js';
const icons = new Map(), waiting = new Set();
export { glyphOf };
export function markup(icon, look = 'outline') { return look === 'fill' ? icon.fill : look === 'duotone' ? icon.tone : icon.line; }

/** Attach a player to any element. Existing server-rendered art is kept. */
export function attach(host, icon, look = 'outline') { const old = glyphOf(host), has = old || host.firstElementChild?.localName === 'svg'; let g = new Glyph(host, icon, look, has); if (old) g = change(old, g); glyphs.set(host, g); host.dataset.ag = ''; listen(); if (icon.loop > 1 || waits(host)) g.busy(true); return g; }
export function detach(host) { glyphs.get(host)?.destroy(); glyphs.delete(host); delete host.dataset.ag; }

const Base = typeof HTMLElement === 'undefined' ? class {} : HTMLElement;
export class AgIcon extends Base {
  static observedAttributes = ['name', 'look', 'label'];
  connectedCallback() { this.live = true; this.sync(); } disconnectedCallback() { this.live = false; waiting.delete(this); detach(this); }
  attributeChangedCallback(k, was, now) { if (!this.live || was === now) return; // attributes present from the start are read once, without playing
    if (k === 'look' && glyphOf(this)) return glyphOf(this).play(now || 'outline'); this.sync(k === 'name' && was !== null); }
  sync(fresh) {
    const label = this.getAttribute('label'); if (label) { this.setAttribute('role', 'img'); this.setAttribute('aria-label', label); } else { this.removeAttribute('role'); this.removeAttribute('aria-label'); this.setAttribute('aria-hidden', 'true'); } if (label) this.removeAttribute('aria-hidden');
    const icon = icons.get(this.getAttribute('name')); if (!icon) return void waiting.add(this); waiting.delete(this); if (glyphOf(this)?.icon === icon) return;
    attach(this, icon, this.getAttribute('look') || 'outline'); // over the icon that was here, if there was one
  }
}
// The drawing lets the pointer through to the host: WebKit drops a click when the shape under the finger is replaced before release.
/** Make icons available to <ag-icon>: register({ bell, trash }). Only imported icons reach the page. */
export function register(set) {
  for (const k in set) icons.set(set[k].name || k, set[k]);
  if (typeof customElements !== 'undefined' && !customElements.get('ag-icon')) { const s = new CSSStyleSheet(); s.replaceSync('ag-icon{display:inline-block;width:1em;height:1em;line-height:0}ag-icon>svg,[data-ag]>svg{display:block;width:100%;height:100%;pointer-events:none}'); document.adoptedStyleSheets = [...document.adoptedStyleSheets, s]; customElements.define('ag-icon', AgIcon); }
  [...waiting].forEach(e => e.sync());
}
