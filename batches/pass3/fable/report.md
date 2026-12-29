# Pass 3, answer "fable"

Everything here lives in `batches/pass3/fable/`. Nothing outside this folder was changed. The answer in `batches/pass3/opus/` was not read.

The short version: when one icon takes another's place, the player now changes the drawing instead of cutting, with no data about pairs and no new code for the developer. Icons that mean "waiting" keep going. Both are proven in Chromium, WebKit and Firefox. **The size limit is not met**: the two together cost 1.3 KB on the web component, not 1 KB. The change of icon alone is 1,028 bytes there, four over. Section 5 has the numbers and section 9 the choice.

## 1. Rules: one icon takes another's place

Nothing is stored about pairs. The player reads the two names and the two drawings when the change happens, and picks one of four things.

| The pair | Example | What happens |
|---|---|---|
| The same thing, one struck out. One name ends in `-slash`, and both names start with the same word | eye, eye-slash; wifi-high, wifi-slash | The thing stays where it is. The slash is written across it from top left to bottom right, the way every slash in the set is drawn. Taken off, it goes back the way it came |
| Strokes in common: at least a third of the strokes of the smaller drawing are the very same strokes | speaker-high, speaker-x; check-circle, x-circle; battery-low, battery-full | The common strokes stay. The rest is written across in the same direction. If the new drawing has fewer strokes, the crossing runs backwards, so what leaves goes back the way it would have come |
| The same, and more than half of both drawings is common | lock, lock-open; speaker-high, speaker-low | Too small to see as a crossing (under the 18 pixels `docs/writing-scores.md` calls dead). The new drawing is put in at once and does its own action softly |
| The same name but for its last word, and that word is left, up, right or down | caret-right, caret-down; caret-down, caret-up; arrow-left, arrow-right | A quarter apart: the drawing turns 90 degrees. Opposite: it turns over, sideways for left and right, top over bottom for up and down |
| Everything else: strangers, results, opposites with different names | play, pause; copy, check; sun, moon; list, x | The sign turns round to show its other side: the old drawing narrows to a line, the new one opens from it |

How the brief's five kinds map onto this: a slash is row 1. Another state of the same object is row 2 or 3 when the drawings share strokes, and row 5 when Phosphor redrew the object (folder and folder-open, heart and heart-break share no stroke). A result such as copy to check is row 5. Opposites are row 4 when the names say so and row 5 otherwise. Unrelated icons are row 5.

**Speed.** The change is pulled toward its end like a weight on a spring that does not swing. At the normal tempo it is 95% done after 365 ms and finished after 650 ms. It follows `--ag-tempo` and the `motion` prop like every other movement.

**Interruption.** Turning back in the middle (pause, then play again) reverses the same change from where it is and at the speed it had. A third icon in the middle freezes what is showing and treats that picture as the drawing that leaves. A change of look in the middle is allowed. Measured jump in all of these: 0.00% of the ink.

**Reduced motion.** The new drawing is there at once.

**At rest** the host holds the untouched official SVG again, with no stage, mask or timer left.

**Why a crossing has no seam.** Two layers are each seen through one of two masks that share one hard-edged shape. Every pixel belongs to exactly one drawing, so where the two drawings are alike nothing is seen to happen. Clip paths left a hairline of up to 112 of 255 at the edge; the two masks leave 0 in all three engines.

### What a developer writes

React, nothing new:

```jsx
{playing ? <PauseIcon /> : <PlayIcon />}
```

An icon that is put where another icon was taken away in the same render takes over from it. "Where" means the same parent element and the same element before it. The new `<svg>` is React's own, refs behave as before (the old ref gets `null`, the new one its element), server markup is byte for byte what it was, and under StrictMode nothing plays on mount. The same icon under a new `key` does nothing, and an icon inside a parent that was itself replaced does nothing.

To switch it off: `trigger` without `"change"`, or `motion={false}`. Both props exist already.

Web component: change the name.

```html
<ag-icon name="eye"></ag-icon>   <!-- later: el.setAttribute('name', 'eye-slash') -->
```

### Where a written line would be worth it

Not in this pass. I built it (`after <icon> flip | turn 90 | <route>`), measured it at about 210 bytes more, and took it out to save size. The pairs that would gain most from one are in section 8, point 2. The route of a crossing can already be steered without new data, by the names.

## 2. Rules: waiting

Two words at the end of an icon's line:

- `wait`: a waiting sign. It goes for as long as it is on the page. Proposed for `spinner`, `spinner-gap`, `spinner-ball`, `circle-notch`.
- `loop`: the icon may keep going while its control is busy. Proposed for `arrows-clockwise`, `arrows-counter-clockwise`, `arrow-clockwise`, `arrow-counter-clockwise`, `cloud-arrow-up`, `cloud-arrow-down`, `hourglass`, `hourglass-simple`, `hourglass-medium`, `download`, `download-simple`, `upload`, `upload-simple`, `dots-three`, `gear`.

The lines are in `scores/waiting.txt`.

**Which icons may loop:** only those whose action can repeat without changing what it says: going round, going up or down, sand running, dots hopping. **Which never:** results (check, x, warnings), locks, bells and alarms (a bell that rings without end is an alarm), hearts, logos, anything medical or legal, and every slash icon.

**How busy is asked for.** With the attribute that already means it: `aria-busy="true"` on the icon or on the button, link, label or tab around it, and no further out.

```jsx
<button aria-busy={saving}><ArrowsClockwiseIcon /> Sync</button>
<button>{saving ? <SpinnerIcon /> : <FloppyDiskIcon />} Save</button>
```

**What busy looks like.** An icon whose line begins with a turn gets up to speed over the first 0.4 of a round and then goes one lap per round at a steady speed: no stop between laps. Other icons repeat their action with a breath of 0.4 of a round between. While it goes, hovering and pressing do nothing.

**How it ends.** It does not stop where it is. It carries on forward to the next place where the drawing is at rest, slowing down (measured: `arrows-clockwise` rests 1.4 s after busy ends). If another icon takes its place while it turns (spinner to check), the turning drawing leaves through the change of section 1; the first picture of the change is the spinner exactly as it was.

**Reduced motion:** nothing loops. **A page that already spins the icon with CSS** (`animate-spin`): the React icon notices the running CSS animation and does not loop as well.

## 3. Duotone

I looked at 60 icons from different families, 24 of them with a duotone line of their own, each through outline, duotone, filled and back, large and at 24 px (`strips/d1.png` to `d5.png`, `strips/d6-fine.png`).

- **It holds up.** All 60 changes read as one movement, and every one ends on the official drawing. Duotone is quieter than filled because the wave runs through a 20% shade. That suits it.
- **A duotone line of its own looks right.** Seen in twelve close moments on six icons (`d6-fine.png`): the outline gives way and the duotone's line appears along the edge of the shade as it passes. `caret-down` closes into its triangle from the top, `cell-signal-high` turns from bars into its wedge from left to right, `wifi-high` opens from the dot.
- **Fault 1, the plate.** `check` and `x` have a pale square behind the stroke in duotone. When the icon does its action, the square tilts and grows with the stroke; in filled the square stands still (`strips/d7-plates.png`). The cause is in the compiler, where a shade is given to the outline part whose box it matches: the square and the stroke across it have the same box. Writing the clauses per layer in the score does not cure it (tried). `plus`, `minus` and `equals` are right. At least 35 icons have such a plate; I checked these five only.
- **Fault 2, small.** Fills that close on a point (`star`, `heart`, `magnifying-glass`, `sun`) leave a black dot in the middle of the pale shape for about 100 ms on the way from filled to duotone. At 24 px it looks like a pupil.

## 4. The 36 slash icons

**Do they tell one story today? No.** Fourteen redraw the slash, seventeen poke it, four swell it, one does nothing with it. Under that, the thing does its own action: `bell-slash` swings its bell, `wifi-slash` blinks its waves as if searching. That says the opposite of "off" (`strips/sl-now.png`).

**One rule.** A slash icon is a thing that is off. It never does the thing's own action and never loses its slash, not for a moment. A gap runs down the slash from its dot at the top left, as if it were struck again, and the whole drawing gives a little along the cut:

```
bell-slash: 0 flow 1 0-62 ; all jab 9,10 38-90 ; pour down on 1
```

Lines for all 36 are in `scores/slash.txt` (`strips/sl-rule.png`). `calendar-slash` keeps today's line: its slash is the edge of the cut body, not a stroke. Writing the slash is left to the change from the plain icon (section 1), which is where turning something off actually happens.

The repo's own check (`tools/check.mjs`) passes these lines with one remark: "shared recipe across unrelated icons". That is the point of the rule, so the check needs to treat `-slash` as one family.

The other reading, erase the slash and draw it again, is in `scores/slash-draw.txt` (`strips/sl-draw-variant.png`). It is easier to see, but for about 100 ms the bell stands there without its slash.

## 5. Size

Minified as the package build does it, gzip level 9, against the repo's files as they were on 2026-12-29 05:57 (`node tools/size.mjs`, output in `data/size.txt`).

| Download | Before | After | More |
|---|---|---|---|
| Web component (player, listeners, element) | 6,805 | 8,138 | **+1,333** |
| React, with the page (base, listeners) | 2,293 | 2,757 | +464 |
| React, after the page (stage, player, score) | 8,530 | 9,828 | **+1,298** |

By part:

| | Web component | React, after the page |
|---|---|---|
| Change of icon only | +1,028 | +1,069 |
| Waiting only | +366 | +323 |

What the bytes are used for: the change itself is 1,021 bytes in the player. Roughly, from taking each piece out in turn: the rule 250, the two masks and layers 180, the drawing of each moment 230, the spring and its loop 110, turning back and a third icon 150, the end 70. Waiting is 203 bytes in the player, 132 for watching `aria-busy` on the page, 61 for the two words in the score reader. React's taking over costs 352 with the page.

No new dependency. Nothing was added to the data of any icon except the one word `loop` or `wait` on 19 lines.

A first version read the relation from two 64 px pictures of the drawings at run time. It found three times as many related pairs and cost +2,125 bytes in the player alone. It is kept in `data/player-runtime-derive.js` for reference only.

## 6. Evidence

Every tool takes the engine as its argument and was run with `AG_BROWSERS=2` in Chromium, WebKit and Firefox. Outputs are in `data/`.

| Check | Tool | Result in all three engines |
|---|---|---|
| React: the conditional people write, React 19, StrictMode, hydration | `tools/react-test.mjs` | 29 of 29, console clean. Server markup unchanged (1,451 characters). First picture of the new element is the old drawing (0% apart). Turned back at 130 ms both ways: 0% jump, moves back, ends plain. Third icon in the middle: 0%. Press then click carries the wound-up drawing on. `aria-busy` keeps `arrows-clockwise` going, 3 s later still going, then rests. Spinner to check. Nothing left running |
| Web component: 420 interruptions (7 pairs, 3 looks, back and on to a third, 10 moments each) | `tools/wc-test.mjs` | Worst jump 0.00% of the ink. All 420 end on the untouched official drawing with nothing running. Look changed in the middle: 0.00%. Reduced motion: at once, spinner still. A spinner keeps going when its button's wait ends |
| The first moment under the mask, and ink in four colours, on screen | `tools/mask-check.mjs` | Worst pixel 0 to 1 of 255 at the first moment; at most 7 of 255 at 99% of the way, in black, near-black, white on dark, and red |
| Seam at the edge of a crossing | `tools/seam-dom.mjs` | Clip paths 63 to 112 of 255; two masks with one hard shape: 0, for solid ink and for the 20% shade |
| The rule over all 2,284,632 ordered pairs, against 64 px pictures | `tools/census.mjs` | 12,560 pairs get something better than turning round: 11,516 crossings (10,162 confirmed by the pictures), 440 too small, 420 slash, 72 turns (68 confirmed), 112 turned over. 867 icons have a relative, median 4 |
| The 36 slash lines | repo `tools/check.mjs` on `scores/slash.txt` | 1 remark, the shared recipe |
| Demo page from disk, no network | `tools/demo-check.mjs` | 20 pairs, 10 waiting icons, 0 page errors, 0 requests |

Strips I looked at myself, all large and at 24 px: `s1.png`, `s2.png` (the brief's 14 pairs in outline, duotone and filled), `w1.png` (10 waiting icons: start, steady, let go, landing), `d1` to `d7` (duotone), `sl-*.png` (slash), `demo-*.png`.

Three faults were found by these checks and fixed:

1. A spinner stopped when its button's `aria-busy` ended. Fixed in the player's `busy`; the listeners and the React base both go through it, so no other file had the fault.
2. The old drawing showed through as a ghost when the text colour was not black, fully so with white text. The cut-out in my new mask took the text colour. Fixed; the masks the player already had name black and white outright, so they never had it. The image-copy tests could not see this, which is why `mask-check` works from screenshots.
3. Under StrictMode the rehearsed unmount made a second player. Fixed in the React base.

## 7. What still frames cannot show

- Whether 365 ms feels right, and whether the middle of a turn-over is too fast to read or reads as a blink.
- Smoothness on a real phone, and what twenty masked changes at once cost. Not measured.
- Whether one lap per round is calm or slow. `spinner` turns 90 degrees per round, which is 100 degrees a second; most CSS spinners do 360.
- How a crossing's hard edge looks in motion on a low-density screen. Stills are exact; motion may shimmer.
- How the change sits beside a button that changes colour or width at the same moment.
- Nothing was tried with a screen reader. `aria-busy` is read by them already, so nothing new is announced, but I did not listen.

## 8. Weakest points

1. **Size.** Over the limit, see above.
2. **The rule sees a third of what the eye sees.** Strokes must be the very same strokes. Phosphor often redraws: `folder` and `folder-open`, `heart` and `heart-break`, `user` and `user-plus` share no stroke, so the sign turns round where it could have kept the body. These are the pairs a written line would be for.
3. **One direction for every crossing.** `toggle-left` to `toggle-right`: the knob is wiped away and written in, it does not slide. `battery-low` to `battery-full` fills on the diagonal.
4. **Names carry meaning.** The slash and turn rules trust Phosphor's naming. Four turns are doubtful (`caret-line-down` with `-left` and `-right`: the line does not turn about the centre). 214 slash pairs join two different things with the same first word (`microphone-stage`, `microphone-slash`); they get a plain diagonal crossing, which is harmless.
5. **React takes over by place, not by identity.** Two unrelated icons that swap at the same spot in one render will play a change. That is usually right, and it can be switched off per icon.
6. **"Too small" is counted in strokes, not pixels.**
7. **`before/` is a snapshot.** The repo's player changed while I worked. I merged onto the version of 05:57; two one-line conflicts, both resolved. If it has moved again, merge again.
8. **Icon data needs one word.** `tools/compile.mjs` has to write `loop` into each icon (`loop()` is ready in `src/compile/score.js`). I could not edit it. In my tools the kit adds it.

## 9. What the owner has to decide

1. **Size.** Raise the limit to 1.4 KB and take both, or ship the change of icon alone (1,028 bytes, four over), or waiting alone (366).
2. **Where busy is read.** On the control (as built, 132 bytes, nothing to write on the icon) or on the icon only (about 100 bytes less).
3. **Reduced motion and the spinner.** It stands still, as the limit says. A still spinner can look stuck.
4. **Slash:** the gap that runs down the slash (proposed) or erase and redraw (clearer, but shows the thing on for a moment). Either way the check needs to accept one recipe for the family.
5. **Written pair lines**, about 210 bytes: yes or no.
6. **The plate** behind `check` and `x`: fix in the compiler, where a shade is matched to a part.
7. **The list of icons that may loop.**
8. **Helper files** in this folder that can go: `app/node_modules` (7.5 MB, React copied from the bun cache for the test), `app/out.js`, `data/raster.json` (8.3 MB). I did not delete folders.

## 10. Files

- `src/`: changed copies. `player.js` (the change, waiting), `listen.js` (`aria-busy`), `element.js`, `score.js` (`loop`, `wait`), `react/base.js` (taking over), `react/stage.js`, `compile/score.js` (writers' side). `kin.js` is the picture rule the census uses as its reference; it is not part of the library. `before/` holds the repo's files they were changed from.
- `scores/`: `slash.txt` (36 lines proposed), `slash-draw.txt` (the other reading), `waiting.txt` (19 lines with `wait` or `loop`), and copies of the lines the tools needed.
- `demo.html`: 144 KB, self-contained. 20 pairs and 10 waiting icons, today on the left and this pass on the right, slow motion, look, size.
- `tools/`, `strips/`, `data/`: as named above.
