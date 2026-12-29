// node results.mjs : gathers docs/bench/results.json, what the card and the site's benchmark page draw, from the measurements beside it. A value is [middle, lowest, highest] of the runs, null for a set that has nothing to play.
import { readFileSync, writeFileSync } from 'node:fs'; import { root } from '../../tools/browser.mjs';
const at = p => new URL('docs/bench/' + p, root), json = f => JSON.parse(readFileSync(at(f))), round = v => +v.toPrecision(4);
const sets = { phosphor: { name: 'Phosphor', mark: 'phosphor.png' }, lucide: { name: 'Lucide', mark: 'lucide.svg', dark: 'lucide-dark.svg' }, heroicons: { name: 'Heroicons', mark: 'heroicons.png' }, fluid: { name: 'phosphor-fluid', moves: true }, 'lucide-animated': { name: 'Lucide Animated', mark: 'lucide-animated.svg', moves: true }, 'heroicons-animated': { name: 'Heroicons Animated', mark: 'heroicons-animated.svg', moves: true }, lordicon: { name: 'Lordicon', mark: 'lordicon.svg', moves: true } };
const each = f => Object.fromEntries(Object.keys(sets).map(k => [k, f(k)])), runs = (file, field, unit = 1) => { const { out } = json(file); return each(k => { const a = out[k].map(r => r[field] / unit).sort((x, y) => x - y); return [a[a.length >> 1], a[0], a.at(-1)].map(round); }); };
const sizes = json('sizes.json'), kb = field => each(k => { const v = round(sizes[k][25][field] / 1024); return [v, v, v]; }), play = runs('all.json', 'task');
const panels = [
  { name: 'Time to appear', about: '500 icons at once', unit: 'ms', end: 160, words: ['faster', 'slower'], values: runs('mount.json', 'paint') },
  { name: 'Memory', about: '500 icons on the page', unit: 'MB', digits: 1, end: 10, words: ['less', 'more'], values: runs('mount.json', 'heap', 1e6) },
  { name: 'Download', about: '25 icons, compressed, without React', unit: 'KB', end: 134.1, words: ['smaller', 'larger'], values: kb('all'), first: kb('first').fluid[0] },
  { name: 'Work to play', about: '100 icons moving at once, first 0.8 s', unit: 'ms', end: 771.5, words: ['less', 'more'], values: each(k => sets[k].moves ? play[k] : null) },
  { name: 'Work under a pointer', about: 'Crossing 25 icons', unit: 'ms', end: 448.6, words: ['less', 'more'], values: runs('sweep.json', 'task') },
];
writeFileSync(at('results.json'), JSON.stringify({ sets, panels }, null, 1).replace(/\[\s+([\d.]+),\s+([\d.]+),\s+([\d.]+)\s+\]/g, '[$1, $2, $3]') + '\n');
