// <fluid-icon name="bell"></fluid-icon>  attributes: name, look (outline | duotone | fill), label, still (no reaction to the pointer).
// A new name turns the drawing into the other one where it stands. aria-busy="true" on the icon or the control around it keeps it going.
// Hovering, focusing or pressing the button, link or label around an icon plays it, by pointer or keyboard. One set of listeners serves the whole page.
import { Glyph } from './player.js';
import { glyphOf, glyphs, listen, waits } from './listen.js';
const icons = new Map(), waiting = new Set();
export { glyphOf };
export function markup(icon, look = 'outline') { return look === 'fill' ? icon.fill : look === 'duotone' ? icon.tone : icon.line; }

/** Attach a player to any element. Existing server-rendered art is kept. */
export function attach(host, icon, look = 'outline') { const has = host.firstElementChild?.localName === 'svg', g = new Glyph(host, icon, look, has); if (has) host.drawn ??= g.art(); glyphs.set(host, g); host.dataset.fluid = ''; listen(); if (waits(host)) g.busy(true); return g; }
export function detach(host) { glyphs.get(host)?.destroy(); glyphs.delete(host); delete host.dataset.fluid; }

const Base = typeof HTMLElement === 'undefined' ? class {} : HTMLElement;
export class AgIcon extends Base {
  static observedAttributes = ['name', 'look', 'label'];
  connectedCallback() { this.live = true; this.sync(); } disconnectedCallback() { this.live = false; waiting.delete(this); detach(this); }
  attributeChangedCallback(k, was, now) { if (!this.live || was === now) return; // attributes present from the start are read once, without playing
    if (k === 'look' && glyphOf(this)) return glyphOf(this).play(now || 'outline'); this.sync(); }
  sync() {
    const label = this.getAttribute('label'); if (label) { this.setAttribute('role', 'img'); this.setAttribute('aria-label', label); } else { this.removeAttribute('role'); this.removeAttribute('aria-label'); this.setAttribute('aria-hidden', 'true'); } if (label) this.removeAttribute('aria-hidden');
    const icon = icons.get(this.getAttribute('name')); if (!icon) return void waiting.add(this); waiting.delete(this); const g = glyphOf(this); if (g) return g.icon === icon || g.become(icon);
    attach(this, icon, this.getAttribute('look') || 'outline');
  }
}
// The drawing lets the pointer through to the host: WebKit drops a click when the shape under the finger is replaced before release.
/** Make icons available to <fluid-icon>: register({ bell, trash }). Only imported icons reach the page. */
export function register(set) {
  for (const k in set) icons.set(set[k].name || k, set[k]);
  if (typeof customElements !== 'undefined' && !customElements.get('fluid-icon')) { const s = new CSSStyleSheet(); s.replaceSync('fluid-icon{display:inline-block;width:1em;height:1em;line-height:0}fluid-icon>svg,[data-fluid]>svg{display:block;width:100%;height:100%;pointer-events:none}'); document.adoptedStyleSheets = [...document.adoptedStyleSheets, s]; customElements.define('fluid-icon', AgIcon); }
  [...waiting].forEach(e => e.sync());
}
