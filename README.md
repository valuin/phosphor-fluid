<img src="docs/brand/logo.svg" width="96" alt="">

# phosphor-fluid

**Phosphor icons, in motion.** A community project, not made by [Phosphor](https://phosphoricons.com).

Each icon has its own short action, written as one line of text; one small player performs all of them, in outline, duotone and filled, and through the change from one to another. When nothing moves, the page holds the official Phosphor SVG and nothing else.

See them all, and take one apart, at [phosphorfluid.valtrizt.com](https://phosphorfluid.valtrizt.com).

## Use

```sh
npm install phosphor-fluid
```

A drop-in for `@phosphor-icons/react`: the same 1,512 icons, names, types, props, context, paths and pixels. Change the import:

```jsx
import { HeartIcon } from "phosphor-fluid";
```

or no code at all, with one line in `package.json`:

```json
"@phosphor-icons/react": "npm:phosphor-fluid"
```

```jsx
<HeartIcon weight={liked ? "fill" : "regular"} />
```

A new `weight` plays the change. Pointing at the button, link or label around an icon, or reaching it by keyboard, plays it softly; pressing winds it up. When the device asks for less motion, icons change at once and never move.

One icon taking the place of another plays too, with the code you already have:

```jsx
{playing ? <PauseIcon /> : <PlayIcon />}
<button aria-busy={saving}>{saving ? <CircleNotchIcon /> : <CheckIcon />} Save</button>
```

What both drawings share stays, a line that has moved goes there, an arrow that points elsewhere turns, a slash is drawn and withdrawn from its top. `aria-busy="true"` on an icon or the control around it keeps the icon going, and it finishes its round when the wait is over; `trigger="always"` does the same without a control. A `trigger` without `change` or `busy`, or `motion={false}`, turns these off.

Everything else is optional, on an icon or on `IconContext` for a whole region:

```jsx
<BellIcon trigger="press" />                              // when: hover press focus change busy view always, or false
<BellIcon motion="calm" />                                // how: calm, lively, false, or { tempo, force, bounce }
<BellIcon score="all swing 24 @128,32 ; pour down on 1" />  // what: text, data, or a function from the icon's own
<BellIcon progress={0.4} />                               // you hold the clock
```

```jsx
import { move, parse, format, play } from "phosphor-fluid/motion";
const moves = { hop: move([0, 1, -0.2, 0], (v, { amount }) => `translate(0 ${-amount * v})`) };
<BellIcon moves={moves} score="all hop 30" />
await play(ref.current, { weight: "fill" });              // ref is the <svg>
```

`score` as text also works from a server component, since it is only a string. The gallery's panel pulls an icon apart and gives you the line to copy.

## Character

`motion` sets it from React. Three inherited CSS variables do the same from a stylesheet:

```css
.clinic { --fluid-tempo: .8; --fluid-force: .6; --fluid-bounce: 0 }
.game   { --fluid-tempo: 1.15; --fluid-force: 1.35; --fluid-bounce: 1 }
```

`--fluid-tempo` is speed, `--fluid-force` is the size of movements, `--fluid-bounce` runs from firm (0) to springy (1).

## Work on it

Why the package has this shape: [docs/sdk.md](docs/sdk.md). Without React there is a page element, `<fluid-icon name="bell" look="fill" label="Alerts">`, in `src/element.js`; it is not in the package.

Phosphor's drawings are not in this repo. Get them first, at the version the scores were written for:

```sh
git clone https://github.com/phosphor-icons/core vendor/phosphor-core
git -C vendor/phosphor-core checkout 2b75f3ad12b420c9504ef05df8d2564a28f8500e
node tools/sdk.mjs && bun install --cwd site && node tools/site.mjs
```

- `src/scores/*.txt`: the actions. How to write one: [docs/writing-scores.md](docs/writing-scores.md).
- `src/player.js` performs one icon, `src/become.js` turns one into another. `src/react/` is the package, `src/element.js` the page element, `src/listen.js` the pointer and keyboard for both. `src/compile/` turns scores and official drawings into icon data.
- `bun install --cwd site`, then `node tools/site.mjs`, writes the gallery and its sandbox to `dist/site.html`, one file that opens anywhere. The sandbox shows an icon turning into another, or an outline filling in, inside twelve working samples (a music player, a copy button, a tab bar and so on) with your own icons in them. Its Benchmark page draws `docs/bench/results.json`, our measurements next to six other icon sets ([docs/bench](docs/bench/README.md)). It is built with the package itself, and with [Base UI](https://base-ui.com) for its menus, sliders and buttons; the package has no such dependency. `dist/site-frame.html` is the same page for showing inside another one. `bunx wrangler deploy` puts `dist/web` online at [phosphorfluid.valtrizt.com](https://phosphorfluid.valtrizt.com) (`wrangler.jsonc`).
- `node tools/sdk.mjs` writes the package to `dist/package` (`--pack` skips measuring), ready for `npm publish` from there. Its version is the one in `package.json`; its README is this one, up to "Work on it". `node tools/build.mjs` writes data for the element.

| Check | What it proves |
|---|---|
| `check.mjs`, `scan.mjs`, `specks.mjs` | each score starts and ends right, can be seen at 24 px, leaves nothing behind |
| `interrupt-check.mjs`, `duotone-check.mjs` | no jump when a change is interrupted, or on the way through duotone |
| `moves-check.mjs` | every icon moves in every weight, and ends on the official drawing |
| `swap/sweep.mjs`, `swap/interrupt.mjs`, `swap/react.mjs <app>` | any icon can become any other, from any moment, and ends on the official drawing |
| `swap/tap.mjs <look> <hover, press or rest>` | the same through `<fluid-icon>` with the official files, caught in a hover or a press: nothing shows that is in neither drawing |
| `pixels-check.mjs` | every drawing in six weights equals Phosphor's file |
| `notation-check.mjs` | text and data of a score say the same |
| `sdk-check.mjs <app>` | the package in a real page, in three browser engines |

## License

MIT. The drawings are by [Phosphor Icons](https://phosphoricons.com), also MIT: see LICENSE and LICENSE-PHOSPHOR.
