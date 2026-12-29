// Applies the proposed player changes to a copy of src/player.js. node patch.mjs
import { readFileSync, writeFileSync } from 'node:fs'; const at = new URL('player.js', import.meta.url); let s = readFileSync(new URL('../../../src/player.js', import.meta.url), 'utf8');
const swap = (a, b) => { if (!s.includes(a)) throw Error('not found: ' + a.slice(0, 60)); s = s.replace(a, () => b); };
// 1. two fronts: grey is a thin lead in front of the solid, each with its own level
swap(`export const LOOKS = { outline: 0, duotone: .5, fill: 1 };`, `export const LOOKS = { outline: 0, duotone: .5, fill: 1 }, LEAD = 12;`);
swap(`const UP = ['go', 0, -1, 0, 80];`, `const UP = ['go', 0, -1, 6, 62];`);
swap(`(half + 6) * (2 * t - 1)`, `(half + 10) * (2 * t - 1)`);
swap(`this.held = false; this.level = this.look; this.host.innerHTML`, `this.held = false; this.level = this.goal(); this.host.innerHTML`);
swap(`this.look = this.level = LOOKS[look]; this.held = false;`, `this.look = LOOKS[look]; this.level = this.goal(); this.held = false;`);
swap(`  levelAt(t) {`, `  goal() { return [this.look && !(this.icon.bare && this.look === 1) ? 1 : 0, this.look === 1 ? 1 : 0]; } // how far grey and solid have come
  levelAt(t) { const e = t / 1000, [, , , a, b] = this.mode === 'play' && this.icon.pour || UP, up = this.to[1] >= this.from[1], both = this.to[0] !== this.from[0] && this.to[1] !== this.from[1] ? LEAD : 0;
    return this.to.map((to, k) => clamp(this.from[k] + (to - this.from[k]) * smooth(clamp((t / this.c.ms * 100 - a - (!k === up ? 0 : both)) / (b - a - both))) + this.drift[k] * e * Math.exp(-14 * e))); }
  oldLevel(t) {`);
s = s.replace(/  oldLevel\(t\)[^\n]*\n/, '');
swap(`drift = 0;`, `drift = [0, 0];`);
swap(`drift = (this.levelAt(this.t + h) - this.levelAt(this.t)) * 1000 / h;`, `const p = this.levelAt(this.t), q = this.levelAt(this.t + h); drift = q.map((v, k) => (v - p[k]) * 1000 / h);`);
swap(`this.from = this.level;`, `this.from = this.level; this.to = this.goal();`);
swap(`lv = this.level = this.levelAt(t), ph = clock / 130, tone = clamp(lv * 2), solid = clamp(lv * 2 - 1);`, `[tone, solid] = this.level = this.levelAt(t), ph = clock / 130;`);
swap(`this.level = this.look; return this.rest();`, `return this.rest();`); swap(`this.level === this.look ? 0`, `this.level + '' === this.goal() + '' ? 0`); swap(`{ this.level = this.look; this.rest(); }`, `this.rest();`);
// 2. the way back is quieter: half the force, turns run backwards, nothing is redrawn
swap(`const g = LAPS[m] ? +(force > 0) : force;`, `const back = this.mode === 'play' && this.to[1] < this.from[1], g = LAPS[m] ? (force > 0 ? back ? { turn: -1 }[m] || 0 : 1 : 0) : back ? force * .5 : force;`);
// 3. a sweep keeps time with the hand
swap(`(to - this.from[k]) * smooth(`, `(to - this.from[k]) * (this.icon.pour?.[0] === 'sweep' ? u => step(u, 0) : smooth)(`);
// 4. draw -1: from the far end. pass x,y: leaves that way, comes in from the other side
swap(`if (m === 'draw') { const w = ((v % 2) + 2) % 2; return w < 1 ? [[w, 1]] : [[0, w - 1]]; }`, `if (m === 'draw') { const w = ((v % 2) + 2) % 2, [p, q] = w < 1 ? [w, 1] : [0, w - 1]; return [a < 0 ? [1 - q, 1 - p] : [p, q]]; }`);
swap(`draw: 2, turn: 1, flow: 1 }`, `draw: 2, turn: 1, flow: 1, pass: 1 }`);
swap(`flow: u => smooth(u), draw`, `flow: u => smooth(u), pass: u => u < .4 ? .5 * (u / .4) ** 2 : 1 - .5 * (1 - step((u - .4) / .6, .3)), draw`);
swap(`case 'slide': case 'jab':`, `case 'pass': v -= Math.round(v); return \`translate(\${2 * a * v} \${2 * b * v})\`;\n    case 'slide': case 'jab':`);
swap(`const x = matrix(c, V[i]);`, `if (c[1] === 'pass') { const f = 1 - clamp(Math.abs(V[i] - Math.round(V[i])) * 2) ** 2; c[0] ? c[0].forEach(p => { F[p] *= f; }) : fade *= f; } const x = matrix(c, V[i]);`);
swap(`LAPS[c[1]] && c[1] !== 'turn' &&`, `(c[1] === 'draw' || c[1] === 'flow') &&`);
writeFileSync(at, s);
