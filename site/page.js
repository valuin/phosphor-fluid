// What an icon's own page does: the large icon plays, fills and empties, and the code and drawings can be copied.
import { register } from '../src/element.js';
const $ = q => document.querySelector(q), data = $('#icon');
if (data) {
  const icon = JSON.parse(data.textContent), stage = $('.stage'), big = stage.querySelector('fluid-icon'), hint = stage.querySelector('small'); register({ [icon.name]: icon });
  stage.onclick = () => { const full = big.getAttribute('look') !== 'fill'; big.setAttribute('look', full ? 'fill' : 'outline'); stage.setAttribute('aria-pressed', full); hint.textContent = full ? 'Click to empty' : 'Click to fill'; };
}
for (const b of document.querySelectorAll('[data-copy]')) b.onclick = async () => {
  const text = b.dataset.copy || b.querySelector('svg').outerHTML; try { await navigator.clipboard.writeText(text); } catch { return; }
  b.dataset.done = ''; clearTimeout(b.wait); b.wait = setTimeout(() => delete b.dataset.done, 1400);
};
