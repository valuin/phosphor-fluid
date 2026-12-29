// The catalogue: every icon by name, with its component, category and search words. CATALOG is written by tools/site.mjs from Phosphor's own list.
import * as Fluid from 'phosphor-fluid'; import { CATALOG } from './catalog.local.js';
export const ICONS = CATALOG.map(([name, pascal, category, words]) => ({ name, component: pascal + 'Icon', Icon: Fluid[pascal + 'Icon'], category, words }));
export const BY_NAME = new Map(ICONS.map(i => [i.name, i]));
export const say = name => name.replace(/-/g, ' ');
const LOOKS = { arrows: 'arrow-right', brand: 'github-logo', commerce: 'shopping-bag', communication: 'chat-circle', design: 'palette', development: 'code', education: 'graduation-cap', finance: 'coins', games: 'game-controller', health: 'heartbeat', map: 'map-pin', media: 'play-circle', office: 'briefcase', people: 'user', security: 'shield-check', system: 'gear', time: 'clock', weather: 'cloud-sun' };
const LABELS = { brand: 'Brands', map: 'Maps & travel', system: 'Interface', weather: 'Weather & nature' };
export const CATEGORIES = Object.keys(LOOKS).map(id => ({ id, label: LABELS[id] || id[0].toUpperCase() + id.slice(1), icon: BY_NAME.get(LOOKS[id]).Icon, count: ICONS.filter(i => i.category === id).length }));
// What people look for first comes first.
const FIRST = 'house magnifying-glass heart star bell user users gear list x check plus minus info question warning check-circle x-circle arrow-left arrow-right arrow-up arrow-down caret-left caret-right caret-up caret-down arrow-clockwise download-simple upload-simple copy arrow-square-out dots-three funnel sliders-horizontal list-bullets sign-in sign-out power envelope-simple tray chat-circle-dots paper-plane-tilt phone calendar-dots clock camera image video-camera music-note play pause pulse headphones speaker-high folder file archive clipboard paperclip trash pencil-simple link share-network bookmark-simple tag map-pin globe compass cloud sun moon cloud-rain snowflake umbrella drop thermometer fire leaf flower shield-check lock key eye eye-slash credit-card wallet bag cpu gift map-trifold wrench rocket-launch lightning lightbulb sparkle wifi-high battery-high laptop device-mobile desktop'.split(' ');
const rank = new Map(FIRST.map((n, i) => [n, i])); ICONS.sort((a, b) => (rank.get(a.name) ?? 1e4) - (rank.get(b.name) ?? 1e4) || (a.name < b.name ? -1 : 1));
/** Icons for these words: the name counts more than Phosphor's search words. */
export function search(text, category) {
  const words = text.toLowerCase().split(/[\s-]+/).filter(Boolean), all = category ? ICONS.filter(i => i.category === category) : ICONS; if (!words.length) return all;
  const whole = words.join('-'), score = i => { let s = i.name === whole ? 100 : i.name.startsWith(whole) ? 40 : 0; const parts = i.name.split('-'); for (const w of words) { const hit = parts.includes(w) ? 20 : parts.some(p => p.startsWith(w)) ? 12 : i.name.includes(w) ? 6 : i.words.some(t => t.startsWith(w)) ? 3 : 0; if (!hit) return 0; s += hit; } return s; };
  return all.map(i => [score(i), i]).filter(x => x[0]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
}
// What an icon turns into before anyone has chosen.
export const PAIRS = [['play', 'pause'], ['heart', 'star'], ['sun', 'moon'], ['list', 'x'], ['caret-down', 'caret-up'], ['arrow-right', 'arrow-left'], ['plus', 'x'], ['eye', 'eye-slash'], ['bell', 'bell-slash'], ['microphone', 'microphone-slash'], ['wifi-high', 'wifi-slash'], ['copy', 'check'], ['lock', 'lock-open'], ['toggle-left', 'toggle-right'], ['thumbs-up', 'thumbs-down'], ['folder', 'folder-open'], ['speaker-high', 'speaker-x'], ['trash', 'check'], ['gear', 'x']];
const OTHER = { left: 'right', right: 'left', up: 'down', down: 'up', plus: 'minus', minus: 'plus' };
export function partner(n) {
  const p = PAIRS.find(p => p.includes(n)), kin = ICONS.find(i => i.name !== n && i.name.split('-')[0] === n.split('-')[0]);
  return [p?.[0] === n && p[1], n + '-slash', n.replace(/-slash$/, ''), n.replace(/\b(left|right|up|down|plus|minus)\b/g, w => OTHER[w]), p?.[0], kin?.name, 'check', 'x'].find(x => x && x !== n && BY_NAME.has(x));
}
