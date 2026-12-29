import { readFileSync as r } from 'fs'
const load = f => new Map(r(f, 'utf8').trim().split('\n').map(l => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).split(';').map(s => s.trim())]))
const a = load('batches/04/review/before.txt'), b = load('src/scores/batch-04.txt')
const mode = (c, m, o) => c.filter(s => !s.startsWith(o + ' ')).map(s => s.replace(m + ' ', '')).join(';')
for (const [m, o] of [['line', 'fill'], ['fill', 'line']]) { const ch = [...b].filter(([n, c]) => !n.includes('@') && mode(c, m, o) !== mode(a.get(n), m, o)).map(x => x[0]); console.log(m, ch.length, ch.join(' ')) }
console.log('bold outline changed', [...b].filter(([n, c]) => n.includes('@') && mode(c, 'line', 'fill') !== mode(a.get(n), 'line', 'fill')).map(x => x[0]), a.size, b.size)
