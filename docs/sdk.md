# The SDK

One sentence: **change the import, and the icons you already have start to move; open any part of that motion when you want to.**

## What the problem really is

| Framing | What it leads to |
|---|---|
| Build an animated icon library (the usual one) | A new API, a wrapper, an animation runtime, a migration nobody does |
| Keep a contract | Same names, types, props, element, ref, paths and pixels as `@phosphor-icons/react`. Phosphor's own type file and renderer are the test |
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

Everything below is optional, on the icon or on `IconContext` for a whole region.

| Prop | Question | Values |
|---|---|---|
| `trigger` | when? | `"hover" "press" "focus" "change" "busy" "view" "always"`, one or several; `false`. Without it: the first five |
| `motion` | how? | `false`, `"calm"`, `"lively"`, or `{ tempo, force, bounce }` |
| `score` | what? | a line of text, a list of clauses, or a function from this icon's own clauses to new ones |
| `moves` | with which moves? | your own, next to the built-in sixteen |
| `progress` | who holds the clock? | 0 to 1: you do (scroll, drag, a timeline) |

    <BellIcon motion={{ force: 1.4 }} />
    <BellIcon score="all swing 24 @128,32 ; 0 shake 20,0 10-100" />
    <BellIcon score={s => s.map(c => c.move === "swing" ? { ...c, amount: 24 } : c)} />
    <BellIcon moves={{ hop: move([0, 1, -.2, 0], (v, { amount }) => `translate(0 ${-amount * v})`) }} score="all hop 30" />

Text and data are the same thing: `parse(text)` and `format(clauses)` are exact inverses. A user's move gets what the built-in ones get: any time window, any part, press, and interruption without a jump, because the player carries over a move's number and not its drawing.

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

| Claim | Test | Result |
|---|---|---|
| Same names and types | every export; our types put where theirs stood, two TypeScript resolution modes | all 3,000+ names, 0 type errors |
| Same markup around the drawing | 17,010 combinations of props and context, server-rendered | 0 differences |
| Same drawing | 1,512 icons in six weights, 48 px, against Phosphor's files | 9,072 of 9,072 within 2% |
| Same behaviour in a page | 50 interactions in Chromium, WebKit and Firefox | all pass |
| Text equals data | 1,639 lines through `parse` and `format` | 0 differences |

Download for an app's icons, KB gzipped, React left out (`bench/package-size.mjs`; control `@phosphor-icons/react` 2.1.10):

| Icons in the app | Phosphor, still | First load | With the player |
|---|---|---|---|
| 10 | 7.9 | 6.4 | 14.7 |
| 20 | 14.2 | 8.6 | 16.8 |
| 52 | 32.4 | 15.3 | 23.6 |
| 90 | 52.8 | 23.5 | 31.7 |
| 292 | 172.8 | 69.1 | 77.3 |

Measured before icons could turn into each other. That added 0.4 KB to the first load and 6.9 KB to the player (`react/base.js` bundled, before and after), so the last column is now about 7.3 KB higher. The first load is smaller from about six icons, everything together from about 50. Of what is left, about three quarters is the drawings themselves and an eighth the scores.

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
