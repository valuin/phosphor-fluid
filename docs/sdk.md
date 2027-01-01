# The SDK

One sentence: **change the import, and the icons you already have start to move; open any part of that motion when you want to.**

## What the problem really is

| Framing | What it leads to |
|---|---|
| Build an animated icon library (the usual one) | A new API, a wrapper, an animation runtime, a migration nobody does |
| Keep a contract | Same icon names, props, element, ref, icon paths and pixels as `@phosphor-icons/react`. Phosphor's own type file and renderer are the test |
| The state is already there | People write `weight={active ? "fill" : "regular"}`. Motion is what happens between two values of `weight`. No new prop is needed for the most common case |
| A score and its performer | *When* it plays, *how* it is played and *what* is played are separate things and get separate names |
| A notation | One line of text a person or a model can read and write, with an exact data form behind it |

## What others do

| Package | Shape | Taken | Left |
|---|---|---|---|
| @phosphor-icons/react | one component per icon that *is* the `<svg>`, context, `IconBase` | all of it | 9,089 files; "too many open files" is its most discussed open issue (#45) |
| lucide-react | data node + `createLucideIcon` | icon = data + one shared base | 24 px stroke props that Phosphor does not have |
| lucide-animated | a component per icon with its own Motion code, played through a typed `ref` handle | - | `ref` is no longer the element; needs Motion; every icon is separate code |
| Lordicon | Lottie file + `trigger`, `state`, `target` | naming when it plays; keyboard counts as hover | a file per icon, choreography closed to the user |
| Hugeicons | `<HugeiconsIcon icon altIcon showAlt>` | - | a second icon to name for what `weight` already says |

Research: people do best with an animation tool that offers presets, procedural moves and keyframes together (Thompson et al., 2020), and constructors beat factories clearly (p = 0.005; Ellis et al., 2007). So: components, never `createBell()`; and three depths instead of one.

## The shape

    import { HeartIcon } from "phosphor-fluid";            // or alias the package, no code change at all
    <HeartIcon weight={liked ? "fill" : "regular"} />

All five props are optional. `IconContext` shares `trigger`, `motion` and `moves` across a region. Set `score` and `progress` on the icon itself.

| Prop | Question | Values |
|---|---|---|
| `trigger` | when? | `"hover" "press" "focus" "change" "busy" "view" "always"`, one or several; `false`. Without it: the first five |
| `motion` | how? | `false`, `"calm"`, `"lively"`, or `{ tempo, force, bounce }` |
| `score` | what? | a line of text, a list of clauses, or a function from this icon's own clauses to new ones |
| `moves` | with which moves? | your own, next to the built-in sixteen |
| `progress` | who holds the clock? | 0 to 1: you do (scroll, drag, a timeline) |
| `from` | the clock of what? | with `progress`: of the change from this weight or this icon, instead of the score |
| `onChangeEnd` | is it done? | called once a change that a prop started has ended, or was skipped |

    <BellIcon motion={{ force: 1.4 }} />
    <BellIcon score="all swing 24 @128,32 ; 0 shake 20,0 10-100" />
    <BellIcon score={s => s.map(c => c.move === "swing" ? { ...c, amount: 24 } : c)} />
    <BellIcon moves={{ hop: move([0, 1, -.2, 0], (v, { amount }) => `translate(0 ${-amount * v})`) }} score="all hop 30" />

`format(parse(text))` preserves every score shipped with the icons. `parse` also accepts custom names. The player looks them up when it plays the score, so a move can come from `IconContext`. Custom moves support the same timing, parts and interruptions as built-in moves.

### Your own drawings

`defineIcon` takes a drawing and returns an icon component. `IconBase` takes the same drawing as `weights`, and still takes the `Map` of Phosphor's custom icons, which don't move.

```tsx
import { defineIcon } from "phosphor-fluid";

export const FlagIcon = defineIcon({
  name: "MyFlag",
  line: '<path d="M56,224V40" fill="none"/><path d="M56,56H208L176,104L208,152H56" fill="none"/>',
  fill: '<path d="M48,40a8,8,0,0,1,16,0v8H208a8,8,0,0,1,6.7,12.4L185.6,104l29.1,43.6A8,8,0,0,1,208,160H64v64a8,8,0,0,1-16,0Z"/>',
  tone: '<path d="M56,56H208L176,104L208,152H56Z"/>',
  score: "1 lean 8 @56,104 ; pour right on 1",
});
```

| Field | What it holds | Left out |
|---|---|---|
| `name` | the name in messages and in React's tools | needed |
| `line` | the regular outline | needed |
| `score` | what it does | it stays still, and still changes into another icon |
| `fill` | the filled drawing | `weight="fill"` shows the outline |
| `tone` | the shade of the duotone, at 20% | the duotone is the outline |
| `value` | which part follows a number; see [below](#drawings-that-show-a-number) | it shows no number |
| `thin`, `light`, `bold` | other outlines, with the same parts in the same order | `line` with another stroke width |

How to draw:

- On a grid of 256 × 256.
- As strokes with `fill="none"`, not as shapes that outline a stroke. Leave out color and stroke width; the icon sets them.
- One element for each part that should move on its own, without groups. A score counts them from 0.
- Start each line where it should start to be drawn. `draw -1` goes the other way.
- If all open lines of two drawings end flat (`stroke-linecap="butt"`), they stay flat while one turns into the other. Otherwise the ends are round on the way.

A field that is missing or can't be used is an error that names it. The parts of a filled drawing of your own don't move one by one; moves for `all` do reach it.

### Drawings that show a number

With a `value` line, a drawing follows a number from 0 to 1. The line is written like a score, but it is played over the number instead of over time. Draw the icon as it looks at 1.

| You write | What the part does |
|---|---|
| `1 draw` | part 1 is drawn up to the number; `1 draw -1` starts at the other end |
| `1 turn 160 @128,152` | turns 160° around that point, on its way to where it is drawn |
| `1 slide 0,-40` | moves 40 up, on its way to where it is drawn |
| `1 wide` | a `<rect>` that grows to its full width and keeps its round corners; `1 tall` for its height |
| `1/2/3/4 draw` | four parts in turn, a quarter each |
| `1 draw 50-100` | follows only the second half |
| `line 1 draw ; fill 2 draw` | one rule for the outlines, another for the filled drawing |

A wide line with flat ends makes an area: a pie is a circle of radius 32 with `stroke-width="64"` and `stroke-linecap="butt"`. A bar is a `<rect>` with `wide`. One that rises from the bottom takes two rules: `1 tall ; 1 slide 0,-80` for a bar 80 high.

If the drawing has a `fill`, mark each shape that follows with `data-part="1"`, or the number of its part. A `fill` that doesn't show the value is an error, because it would show a wrong amount. The shade (`tone`) doesn't follow.

How it behaves:

- The first paint shows the right amount, also from a server and in `phosphor-fluid/extras/ssr`.
- The icon is there within `duration("change")`. It never goes past the number, and keeps its speed when the number changes on the way.
- It is there at once with `motion={false}`, without `"change"` in `trigger`, with `progress` set, or when the system asks for less motion.
- `onChangeEnd` is called once the icon shows the new number.
- A number below 0 or above 1 shows as 0 or 1, and anything that isn't a number shows as 0. Both are reported once in the console.
- If you don't know the amount yet, set `aria-busy="true"`: the icon plays its score until you remove it.
- With `role="progressbar"` or `role="meter"`, the icon sets `aria-valuenow` and its limits. Add a label yourself.

`phosphor-fluid/extras` has the icons of our own. They are made with `defineIcon`, and none shares a name with a Phosphor icon. Why it works this way: [research notes](research/value.md).

### Reusing a score in TypeScript

Use `satisfies Score` to check a list of built-in moves. For a custom move, take the allowed names from the object that defines them.

```tsx
import { BellIcon } from "phosphor-fluid/Bell";
import { move, type MotionProps, type Score } from "phosphor-fluid/motion";

const moves = {
  hop: move([0, 1, 0], (v, { amount }) => `translate(0 ${-amount * v})`),
};
const score = [
  { move: "hop", amount: 20 },
  { move: "pour", way: "up", on: 1 },
] as const satisfies Score<keyof typeof moves>;

const ring = { trigger: ["press", "focus"], moves, score } satisfies MotionProps<keyof typeof moves>;
<BellIcon {...ring} />;
```

Use `IconProps<keyof typeof moves>` when a preset also includes SVG props. To change one movement across several icons, name the callback once. Each icon supplies its own `BuiltinClause[]`. Checking `move` gives you the right fields, including both coordinates of a slide and the direction of a pour.

```tsx
import { BellIcon } from "phosphor-fluid/Bell";
import { HeartIcon } from "phosphor-fluid/Heart";
import type { ScoreEditor } from "phosphor-fluid/motion";

const doubleSwing: ScoreEditor = own => own.map(c =>
  c.move === "swing" ? { ...c, amount: c.amount * 2 } : c
);

export function Alerts() {
  return <><BellIcon score={doubleSwing} /><HeartIcon score={doubleSwing} /></>;
}
```

If you export a helper from a library, TypeScript can name the result of a filter. For example, `own.find(c => c.move === "swing")` returns `MoveStep<"swing"> | undefined`. The other cases are `DrawStep`, `LinearPour` and `CircularPour`. You can import all four types from `phosphor-fluid/motion`.

For custom moves, name the result with `type RingScore = Score<keyof typeof moves>` and use `ScoreEditor<RingScore>`. Keep constant presets and callbacks outside the component. With the same drawing and color, the player can reuse the prepared score as `progress` changes. A new callback or `moves` object on each render makes it prepare the score again.

The package root exports all icons and the shared types. If you only need a few icons, the direct paths above let TypeScript read a small group of declarations for each. Get `IconContext` from `phosphor-fluid/lib` to keep the rest of the catalogue out of the program. Static icons omit `score`, so check for it before reading an icon's original score.

An icon can use moves supplied by context, so its `score` prop accepts other names too. Use `satisfies Score` on the data to catch misspellings. For text, `parse` returns editable clauses. It can read a line with an unknown name or the wrong number of coordinates, so a successful parse alone doesn't guarantee that the line will play.

Use one trigger name, an array of names, or `false`. For a combined trigger, write `trigger={["hover", "press"]}`. A keyframe literal needs at least two frames and must start and end at zero. Arrays built at runtime still go through the endpoint checks in `move`.

## Decisions

1. **The component is the `<svg>`.** No wrapper. The player works inside one `<g>`.
2. **Ship strokes, not outlines.** Six weights as strokes are about a third of Phosphor's bytes per icon, and strokes are what moves. Cost: `className="fill-red-500"` alone does not colour a stroke; when a fill class or style is present the stroke copies the computed fill once mounted. Seen once in 3,281 real uses.
3. **Ship the filled drawing in its loops, uncut.** The loops joined are the drawing, so nothing is stored twice, and the cutting happens in the browser for whatever score is played. That is what makes `score` work on all 1,512 icons.
4. **The player arrives after the page.** The icon renders without it; it loads when the browser is idle or a pointer comes near. If it never arrives, the icons are Phosphor icons.
5. **One module per icon**, holding the drawing and its score. One third of the modules Phosphor opens.
6. `/ssr` stays what it is in Phosphor: a static drawing with no client code.
7. **The drawing lets the pointer through.** WebKit drops a click when the shape under the finger is replaced before release, and winding up replaces it. The `<svg>` itself takes the event and is never replaced.
8. **A duotone may have a line of its own.** 107 icons (arrows, carets, wifi, cell signal, halves) are drawn differently in duotone, so one line gives way to the other along the edge of the fill.
9. **Plain modules, plus one CommonJS file** for Jest and older tools.

## Proof

After building, run `node tools/sdk-types.mjs /path/to/typescript-project` with a project that has TypeScript and `@types/react` installed. The check uses its compiler and React types to test this build's public imports, every shipped score, and examples that must fail to type-check. It leaves the supplied project unchanged. The [type design notes](research/sdk-types.md) explain the boundaries and the package checks.

| Claim | Test | Result |
|---|---|---|
| Phosphor compatibility | Assign the root exports in both directions against `@phosphor-icons/react` 2.1.10 | 3,045 value exports, 0 type errors |
| Public icon paths | Check per-icon declarations with Bundler and NodeNext | 6,048 paths resolved in each mode |
| Server-rendered markup | 17,010 combinations of props and context for Bell and custom bases | Unchanged from the previous build. Compared with Phosphor, the moving Bell adds `data-fluid` to the SVG. |
| Same drawing | 1,512 icons in six weights, 48 px, against Phosphor's files | 9,072 of 9,072 within 2% |
| Same behaviour in a page | 77 checks, and 50 for numbers and the extra icons, each in Chromium, WebKit and Firefox | all pass |
| Text equals data | 1,635 lines through `parse` and `format` | 0 differences |

Download for an app's icons, KB gzipped, React left out (`bench/package-size.mjs`; control `@phosphor-icons/react` 2.1.10):

| Icons in the app | Phosphor, still | First load | With the player |
|---|---|---|---|
| 10 | 7.9 | 7.1 | 24.1 |
| 20 | 14.2 | 9.3 | 26.2 |
| 52 | 32.4 | 16.1 | 33.0 |
| 90 | 52.8 | 24.2 | 41.2 |
| 292 | 172.8 | 69.9 | 86.8 |

The first load is smaller from about eight icons, everything together from about 55. Of the first load, most is the drawings themselves. How it compares with other sets, in download, memory and work: `docs/bench/`.

Opening the whole package in Node, as a development server does: 2.4 s of processor time against 4.9 s (three runs each, busy machine). 4,557 files against 9,089.

One reader of the score language (`src/score.js`) serves the package and the compiler; the compiler adds only the rules a writer must not break.

## Considered, not adopted

- `animate`, `variants` or Motion values as the interface: a second vocabulary for the same thing, and a dependency.
- Builder functions (`swing(16).at(…)`): a third form beside text and data, with nothing new to say.
- A ref with `play()`: breaks every ref that expects an element. `play(element)` does the same.
- Everything in one module: fast to open, but bundlers cannot split it between routes.
- CSS only: cannot carry speed across an interruption or cut a filled drawing.

## Next

- Names for parts (`clapper`, `lid`) next to numbers.
- Measuring the size table again, now that icons turn into each other.
