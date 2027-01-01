<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/hero-dark.gif">
    <img src="docs/readme/hero-light.gif" alt="Twenty-four Phosphor icons, among them a bell, a trash can, a rocket and an umbrella, each performing its own movement while it fills in, then again while it empties. Text: Every Phosphor icon, in motion. 1,512 icons in six weights. Free and open source, MIT." width="100%">
  </picture>
</p>

# <img src="docs/brand/logo.svg" alt="" width="40" align="top"> phosphor-fluid

The largest animated icon set we looked at, [Lordicon](https://lordicon.com/pricing), keeps most of its 49,000 icons behind a subscription. The free, open-source sets cover a few hundred icons each, and most of them animate only the outline. Movements also get reused: in the two largest free sets we looked at, Lucide Animated and Heroicons Animated, about half the icons move exactly like another icon in the set.

phosphor-fluid animates all 1,512 [Phosphor](https://phosphoricons.com) icons in all six weights (thin, light, regular, bold, fill and duotone). It also animates the change from one weight to another, so an outline heart fills in when someone likes a post. Each icon has a score, a line of text that says how it moves, written for what the icon shows: the bell swings from its hook, the trash can tips its lid, the scissors snip. The code and the drawings are free under the MIT license, and the React package can stand in for `@phosphor-icons/react` with one line in `package.json`.

See them all at [phosphorfluid.valtrizt.com](https://phosphorfluid.valtrizt.com), where you can also change how an icon moves and copy the code.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/score-dark.png">
    <img src="docs/readme/score-light.png" alt="Five icons, each with its line of text and nine moments of its change from outline to filled. The bell swings from its hook and the clapper follows. The trash can tips its lid open and fills from the bottom. The scissors snip, then move along the cut. The umbrella folds, lifts, then opens again. The piggy bank fills from the feet, blinks and wags its tail." width="100%">
  </picture>
</p>

phosphor-fluid is at `0.1`. The names and props it shares with Phosphor stay as they are; the ones it adds may change before `1.0`. It is a community project, not made by Phosphor.

## Compared with other animated sets

| Set | Icons | Cost and license | What it animates | Icons that share a movement |
| --- | ---: | --- | --- | ---: |
| **phosphor-fluid** | **1,512** | free, MIT | all six weights, and the change from one to another | **11%** |
| [Lucide Animated](https://lucide-animated.com) | 441 | free, MIT | outline | 44% |
| [Heroicons Animated](https://www.heroicons-animated.com) | 316 | free, MIT; its site sells more styles | outline in the React package; its site also has a free solid style | 52% |
| [Iconimate](https://github.com/smammar100/iconimate) | 221 | free, MIT | one weight, Regular | 26% |
| [phosphor-animated](https://github.com/theoluciano/phosphor-animated) | 163 | free, MIT | five weights, without Fill | 4% |
| [Lordicon](https://lordicon.com/pricing) | 49,000 | subscription; 9,700 are free if you credit Lordicon | outline and solid, as separate icons | not counted |

Checked on 29 December 2026.

The last column says how many icons in a set move exactly like another icon in the same set: the same moves, equally far and at the same times, whichever part of the drawing moves. We counted every icon of the five open-source sets. phosphor-animated repeats itself least, in a set about a ninth the size of ours. We couldn't count Lordicon, because its full set isn't open. The script is [`bench/compare/motion.mjs`](bench/compare/motion.mjs), and [docs/bench](docs/bench/README.md#shared-movements) explains the method.

## Benchmarks

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/bench/card-dark.png">
    <img src="docs/bench/card-light.png" alt="Seven icon sets compared on four charts, shorter is better. Time for 500 icons to appear: phosphor-fluid 57 ms, Lucide Animated 118, Heroicons Animated 126, Lordicon 1,208. Memory for 500 icons: 1.3 MB, 6.4, 8.3 and 127.1. Download for 25 icons: 27 KB, 45, 57 and 134. Work to play 100 icons at once: 260 ms, 290, 304 and 772. Phosphor, Lucide and Heroicons, which don't move, are lighter on the first three charts and have no result on the fourth." width="100%">
  </picture>
</p>

The same 25 icons from each set, repeated to reach 100 or 500. The table has plain Phosphor and the animated sets; the chart adds plain Lucide and Heroicons.

| | Phosphor (no animation) | **phosphor-fluid** | Lucide Animated | Heroicons Animated | Lordicon |
| --- | ---: | ---: | ---: | ---: | ---: |
| Time for 500 icons to appear | 34 ms | **57 ms** | 118 ms | 126 ms | 1,208 ms |
| Memory for 500 icons | 0.9 MB | **1.3 MB** | 6.4 MB | 8.3 MB | 127 MB |
| Download before the icons show | 17.2 KB | **9.8 KB** | 45.4 KB | 56.6 KB | 134.1 KB |
| Download in total | 17.2 KB | **26.7 KB** | 45.4 KB | 56.6 KB | 134.1 KB |
| Processor time to play 100 icons at once | – | **260 ms** | 290 ms | 304 ms | 772 ms |
| Processor time when the pointer crosses 25 icons | 23 ms | **262 ms** | 258 ms | 231 ms | 449 ms |

- An icon is on the page before the code that moves it. That code loads when the browser is idle or a pointer comes near, so the first download is smaller than the total.
- While the icons move, phosphor-fluid, Lucide Animated and Heroicons Animated need about the same processor time. Their results overlap from run to run.
- Compared with plain Phosphor, phosphor-fluid downloads 9.5 KB more in total, takes 23 ms longer to show 500 icons and holds 0.4 MB more memory. A pointer crossing 25 icons costs 262 ms of processor time instead of 23 ms, because the icons move.

These are lab results: medians, headless Chrome 161 on an Apple laptop with its processor slowed 4×, 29 December 2026. We haven't measured real phones, or the other sets in Safari and Firefox. The versions we tested, all seven sets and the steps to run it again are in [docs/bench](docs/bench/README.md).

## Install

```sh
npm install phosphor-fluid
```

It keeps the icon names, drawings, SVG props, refs and per-icon imports from `@phosphor-icons/react`. Change the import:

```jsx
import { HeartIcon } from "phosphor-fluid";
```

or leave your code alone and point the old name at the new package under `dependencies` in `package.json`, then install again:

```json
"@phosphor-icons/react": "npm:phosphor-fluid"
```

If you use Phosphor's individual `dist/lib` files, import `IconContext`, `IconBase` and `SSRBase` by name from `phosphor-fluid/lib` (or `@phosphor-icons/react/lib` with the alias).

It needs React 16.8 or later.

## Use

When `weight` changes, the icon animates from one drawing to the other. The weights are Phosphor's: `thin`, `light`, `regular`, `bold`, `fill` and `duotone`.

```jsx
<HeartIcon weight={liked ? "fill" : "regular"} />
```

An icon also moves when someone points at the button, link or label around it, or reaches that control by keyboard. That movement is smaller than the one for a change of weight. While the control is held down, the icon draws back a little, as if to jump, and it moves on release. When the device asks for less motion, icons change at once and never move.

### From one icon to another

The change is also animated when one icon takes the place of another, with the code you already have:

```jsx
{playing ? <PauseIcon /> : <PlayIcon />}
<button aria-busy={saving}>{saving ? <CircleNotchIcon /> : <CheckIcon />} Save</button>
```

Lines that both drawings share stay where they are, and the others travel to their new place. An arrow that points another way turns, and the slash of an icon such as `BellSlashIcon` is drawn from its top. `aria-busy="true"` on an icon or the control around it repeats the movement for as long as the wait lasts, and the icon finishes the movement it is in before it stops.

### When and how it moves

Every prop below is optional. Set `score` and `progress` on the icon. You can also share `trigger`, `motion` and `moves` across a region with `IconContext`.

| Prop | What it sets | Values |
| --- | --- | --- |
| `trigger` | when the icon moves | one or several of the triggers below, or `false` for only from code |
| `motion` | how it moves | `"calm"`, `"lively"`, `false` for no movement, or `{ tempo, force, bounce }`: speed (0.25 to 4, normally 1), size of the movement (0 to 2, normally 1) and springiness (0 to 1) |
| `score` | what it does | a line of text, or a list of moves as `parse` returns it, or a function that gets the icon's own list and returns a new one; see [Your own movements](#your-own-movements) |
| `moves` | moves of your own, for use in `score` | see [Your own movements](#your-own-movements) |
| `progress` | how far along the movement is, when a scroll or a drag controls it | 0 to 1 |
| `from` | with `progress`: hold the change from another drawing instead of the movement | a weight, or another icon |
| `onChangeEnd` | what to do when a change of weight or icon has ended | a function |

```jsx
<BellIcon trigger="press" />
<BellIcon motion="calm" />
<BellIcon motion={{ tempo: 0.8, force: 1.4 }} />
<BellIcon score="all swing 24 @128,32 ; pour down on 1" />
<BellIcon progress={0.4} />
```

The triggers are:

- `hover`, `press` and `focus`: someone points at the control around the icon, presses it, or reaches it by keyboard.
- `change`: a new `weight`, or another icon in the same place.
- `busy`: `aria-busy="true"`, for as long as it lasts.
- `view`: the icon scrolls into sight.
- `always`: the icon repeats its movement for as long as it is on the page.

Pointing and pressing never start a movement over: a click while the icon is still moving lets it carry on, and a new `weight` pours in from there.

Without `trigger`, all are on except `view` and `always`. A `trigger` that leaves out `change` or `busy` turns that one off.

Three CSS variables set `tempo`, `force` and `bounce` from a stylesheet, for every icon inside an element:

```css
.clinic { --fluid-tempo: .8; --fluid-force: .6; --fluid-bounce: 0 }
.game   { --fluid-tempo: 1.15; --fluid-force: 1.35; --fluid-bounce: 1 }
```

`--fluid-tempo` is speed, `--fluid-force` is the size of movements, and `--fluid-bounce` runs from firm (0) to springy (1).

### Your own movements

A `score` lists moves separated by `;`. In `all swing 24 @128,32 ; pour down on 1`, the whole icon swings 24 degrees around the point 128,32 of its 256 × 256 grid, and the fill pours down in time with that first move. [docs/writing-scores.md](docs/writing-scores.md) has every move. In the [gallery](https://phosphorfluid.valtrizt.com) you can change an icon's moves with sliders and copy the line. A score written as text also works in a React server component. `parse` and `format`, from `phosphor-fluid/motion`, turn the text into a list of moves and back.

`phosphor-fluid/motion` lets you add a move. `move` takes keyframes, here up, slightly past the start and back, and a function that turns the current value and the amount from the score (30) into a transform:

```jsx
import { move, play } from "phosphor-fluid/motion";

const moves = { hop: move([0, 1, -0.2, 0], (v, { amount }) => `translate(0 ${-amount * v})`) };
<BellIcon moves={moves} score="all hop 30" />
```

In TypeScript, use `satisfies Score` to check a list of moves. See [Reusing a score in TypeScript](docs/sdk.md#reusing-a-score-in-typescript) for custom moves and presets.

`play` starts an icon from code. It takes the icon's `<svg>`, from a `ref`, and can change the weight on the way. Its promise resolves to `true` when the icon has finished, or `false` when another movement took over:

```jsx
await play(ref.current, { weight: "fill" });
```

When an icon has only just appeared, `enter` makes `draw` start from an empty line. Call `play` in a layout effect, so the finished icon never shows first. If the code that moves icons hasn't loaded yet, or the device asks for less motion, the icon is there at once:

```jsx
function Saved() {
  const ref = useRef(null);
  useLayoutEffect(() => void play(ref.current, { enter: true }), []);
  return <CheckIcon ref={ref} score="all draw" />;
}
```

### Waiting for a change, or holding it

`onChangeEnd` runs when a change that a prop started has ended. It also runs when the change was skipped, for example because the device asks for less motion. If another change takes over, it runs once, at the end of that one. `duration` tells you the length in advance, in milliseconds:

```jsx
import { duration } from "phosphor-fluid/motion";

<HeartIcon weight={liked ? "fill" : "regular"} onChangeEnd={moveRow} />
duration("change", { tempo: 1.8 }); // one icon into another
duration("play", "calm");           // a movement, or a change of weight
```

Going back to a lighter weight, such as `fill` to `regular`, takes three quarters of `play`. `duration` doesn't know about a tempo set in CSS; `onChangeEnd` does.

With `from`, `progress` runs through a change: 0 is the old drawing and 1 is the new one. Leave out `progress` and the new drawing stays:

```jsx
<HeartIcon weight="fill" from="regular" progress={0.4} />
<PauseIcon from={PlayIcon} progress={0.4} />
```

### Your own drawings

`defineIcon` turns a drawing of your own into an icon with the same props as the others. Only `name` and `line` are needed. Call it once, outside your components:

```jsx
import { defineIcon } from "phosphor-fluid";

const RingIcon = defineIcon({
  name: "Ring",
  line: '<circle cx="128" cy="128" r="96" fill="none"/>',
  score: "all pop 10",
});
<RingIcon size={24} />
```

The drawing rules and the other fields are in [docs/sdk.md](docs/sdk.md#your-own-drawings).

### Extra icons that show a number

Use these for progress, a battery or a score. They are our own, drawn to match Phosphor, and have their own import:

```jsx
import { PieIcon } from "phosphor-fluid/extras";

<PieIcon value={3 / 4} />
```

`value` goes from 0 (empty) to 1 (full). When it changes, the icon moves to the new amount from where it is.

| Icon | For example |
| --- | --- |
| `PieIcon` | 3 of 4 tasks done |
| `PieDashedIcon` | the same for a task that hasn't started |
| `BatteryLevelIcon` | a battery, one bar for each quarter |
| `GaugeLevelIcon` | speed, load or a score |

They take every prop the other icons take, and turn into other icons too: swap a full `PieIcon` for a `CheckIcon` and one becomes the other.

If the number isn't written next to the icon, say it to screen readers: `<PieIcon value={0.4} role="progressbar" aria-label="Upload" />`. The icon fills in the amount.

Your own drawings can follow a number as well. Say which part follows, and draw the icon as it looks at 1:

```jsx
const ProgressRingIcon = defineIcon({
  name: "ProgressRing",
  line: '<path d="M128,32a96,96,0,1,1,-0.01,0" fill="none"/>',
  value: "0 draw",
});
<ProgressRingIcon value={0.4} />
```

[docs/sdk.md](docs/sdk.md#drawings-that-show-a-number) has the details.

## Contributing

Is there an icon that should move differently? Its movement is one line of text, so it's a good first change. [CONTRIBUTING.md](CONTRIBUTING.md) shows how to set up the repo, change an icon and check the result.

## License

MIT. The drawings are by [Phosphor Icons](https://phosphoricons.com), also MIT: see LICENSE and LICENSE-PHOSPHOR.
