// Icons that Phosphor does not have. Each is a drawing, as defineIcon takes it: see "Extra icons" in CONTRIBUTING.md.
const line = (d, more = '') => `<path d="${d}" fill="none"${more}/>`, flat = w => ` stroke-width="${w}" stroke-linecap="butt"`, ink = (s, w = 16) => s.replace(/\/>/g, ` stroke="currentColor"/>`).replace(/<(?![^>]*stroke-width)(\w+)/g, `<$1 stroke-width="${w}"`).replace(/<(?![^>]*stroke-linecap)(\w+)/g, '<$1 stroke-linecap="round" stroke-linejoin="round"'), marks = (i, s) => s.replace('<path', `<path data-part="${i}"`);

// A slice is a closed line as wide as the pie is deep. Safari leaves a pixel open where it meets itself in the middle, so a full pie gets a short line across.
const slice = r => line(`M128,${128 - r}a${r},${r},0,0,1,0,${2 * r}a${r},${r},0,0,1,0,${-2 * r}Z`, flat(2 * r)), middle = line('M120,128H136', flat(16)), disc = '<circle cx="128" cy="128" r="96"/>';
const ring = '<circle cx="128" cy="128" r="96" fill="none"/>', dashes = ['M104,35a95.51,95.51,0,0,1,48,0', 'M196.51,60.73a95.54,95.54,0,0,1,24,41.58', 'M220.51,153.7a95.54,95.54,0,0,1-24,41.56', 'M152,221a95.51,95.51,0,0,1-48,0', 'M59.49,195.27a95.54,95.54,0,0,1-24-41.58', 'M35.49,102.3a95.54,95.54,0,0,1,24-41.56'].map(d => line(d)).join('');
const pie = (name, edge, n, r) => ({ name, line: edge + slice(32) + middle, value: `${n} draw ; ${n + 1} draw 99-100`, score: 'all pop 9 ; pour sweep on 1', fill: ink(edge + marks(n, slice(r)) + marks(n + 1, middle)), tone: disc });

// Phosphor's own battery: its bars stand for a quarter each, and its filled drawing has one solid level.
const battery = (x, top, foot) => `<rect x="${x}" y="64" width="200" height="128" rx="16" fill="none"/>` + [40, 80, 120, 160].map(k => line(`M${x + k},${foot}V${top}`)).join('') + line(`M${x + 232},${top}V${foot}`);

const gauge = line('M24,176V153.13C24,95.65,70.15,48.2,127.63,48A104,104,0,0,1,232,152v24a8,8,0,0,1-8,8H32A8,8,0,0,1,24,176Z'), ticks = line('M128,48V80') + line('M200,136H230.78') + line('M25.39,136H56'), needle = line('M128,152L175.27,143.66'), short = line('M128,152L167.39,145.05'); // the bold one keeps clear of the marks

export const Pie = pie('Pie', ring, 1, 48), PieDashed = pie('PieDashed', dashes, 6, 36);
export const BatteryLevel = {
  name: 'BatteryLevel', line: battery(16, 96, 160), bold: battery(12, 104, 152), value: 'line 1/2/3/4 draw ; fill 1 wide',
  score: 'all slide -7,0 0-60 ; pour right on 1', tone: '<rect x="16" y="64" width="200" height="128" rx="16"/>',
  fill: ink('<rect x="16" y="64" width="200" height="128" rx="16" fill="none"/>' + line('M248,96V160')) + '<rect x="40" y="88" width="152" height="80" rx="8" data-part="1"/>',
};
export const GaugeLevel = {
  name: 'GaugeLevel', line: gauge + ticks + needle, bold: gauge + ticks + short, value: '4 turn 160 @128,152 ; fill 1 draw', score: '4 swing 9 @128,152 ; pour right 18-62',
  fill: ink(gauge + marks(1, line('M88.61,145.05a40,40,0,0,1,78.78,0', flat(80))) + marks(4, line('M128,152L206.78,138.11'))), tone: gauge.replace(' fill="none"', ''),
};
