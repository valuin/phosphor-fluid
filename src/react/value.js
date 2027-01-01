// Parts that show a number. A `value` line is a score played over 0 to 1 instead of over time: `1 draw ; 3 turn 160 @128,152`. The drawing is how the icon looks at 1.
// Only drawings with such a line bring this file into an app.
const CLAUSE = /^(?:(line|fill) )?(\d+(?:[,/]\d+)*) (draw|wide|tall|turn|slide)(?: (-?[\d.]+)(?:,(-?[\d.]+))?)?(?: @(-?[\d.]+),(-?[\d.]+))?(?: (\d+)-(\d+))?$/;
const SIZE = { wide: 'width', tall: 'height' }, round = v => +v.toFixed(4), told = new Set();

/** Each part with its place on the way: { layer, part, move, a, b, x, y, from, to }. Parts in turn (1/2/3) share the way evenly, one after the other. */
function read(text) {
  return text.split(';').map(s => s.trim().replace(/\s+/g, ' ')).filter(Boolean).flatMap(s => {
    const [all, layer, who, move, a, b, x, y, from = 0, to = 100] = CLAUSE.exec(s) || [], turns = who?.split('/');
    if (!all || (move === 'turn') !== (x !== undefined) || (b !== undefined) !== (move === 'slide') || (move === 'draw' ? ![undefined, '1', '-1'].includes(a) : (a === undefined) !== (move in SIZE)) || +from >= +to || to > 100) throw Error(`cannot read "${s}". A part can \`draw\`, grow \`wide\` or \`tall\`, \`turn 90 @128,128\` or \`slide 0,-40\`, each with a range such as 0-50`);
    return turns.flatMap((g, k) => g.split(',').map(p => ({ layer, part: +p, move, a: +(a ?? 1), b: +(b ?? 0), x, y, from: (+from + (to - from) * k / turns.length) / 100, to: (+from + (to - from) * (k + 1) / turns.length) / 100 })));
  });
}

/** A size as a tag has it. */
export const sized = (tag, k) => tag.match(new RegExp(` ${k}="([\\d.]+)"`))?.[1];

/** What a drawing with a value line can do. mark(svg, layer): name the parts that follow. */
export function follow(name, text) {
  const acts = read(text), of = (layer, part) => acts.filter(c => c.part === part && (c.layer ?? layer) === layer);
  /** How one part stands at v: [style, transform]. size(name): how wide or tall it is drawn. A whole line is not dashed, so a closed one has no seam. */
  const stand = (key, v, size) => { const [layer, part] = key.split(' '); let css = '', turn = '';
    for (const { move, a, b, x, y, from, to } of of(layer, +part)) { const u = round(Math.min(1, Math.max(0, (v - from) / (to - from)))), left = round(u - 1);
      if (SIZE[move]) css += !u ? 'visibility:hidden;' : left ? `${SIZE[move]}:${round(size(SIZE[move]) * u)}px;` : ''; else if (move !== 'draw') turn += !left ? '' : move === 'turn' ? `rotate(${round(a * left)} ${x} ${y})` : `translate(${round(a * left)} ${round(b * left)})`; else if (!u) css = 'visibility:hidden'; else if (left) css = `stroke-dasharray:${u} 2${a < 0 ? `;stroke-dashoffset:${left}` : ''}`; }
    return [css, turn]; };
  return {
    parts: layer => [...new Set(acts.filter(c => (c.layer ?? layer) === layer).map(c => c.part))],
    /** The sizes a part has to have for this. */
    sizes: (layer, part) => of(layer, part).flatMap(c => SIZE[c.move] || []),
    /** Any value as a share from 0 to 1. */
    share(v) { if (!(v >= 0 && v <= 1) && !told.has(name)) { told.add(name); console.error(`${name}: \`value\` goes from 0 to 1, and this is ${v}.${v > 1 ? ' For a percentage, divide by 100.' : ''}`); } return v > 0 ? Math.min(1, v) : 0; },
    /** What a meter or a progress bar tells a screen reader. */
    says(role, v) { return role === 'progressbar' || role === 'meter' ? { 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(this.share(v) * 100) } : undefined; },
    /** The drawing as text, at v. */
    write: (svg, v = 1) => svg.replace(/<[^>]*(data-part="(\w+ \d+)")[^>]*>/g, (tag, is, key) => { const [css, turn] = stand(key, v, k => sized(tag, k)); return tag.replace(is, is + (css && ` style="${css}"`) + (turn && ` transform="${turn}"`)); }),
    /** The same on the page. */
    put(root, v) { for (const e of root.querySelectorAll('[data-part]')) { const [css, turn] = stand(e.dataset.part, v, k => e.getAttribute(k)); e.style.cssText = css; turn ? e.setAttribute('transform', turn) : e.removeAttribute('transform'); } },
  };
}
