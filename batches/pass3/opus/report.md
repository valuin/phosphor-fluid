# Changing, waiting and being off

Open `demo.html` first. In every box the left icon is what the library does today and the right one is the proposal.

## 1. The rules

### One icon replaces another

Lines travel, areas are crossed. It takes 360 ms, 40% of a normal performance, and follows the icon's own tempo.

1. **What both drawings share stands still.** The bell stays when it gets a slash; only the gap opens.
2. **A stroke with a counterpart goes there.** Counterparts are strokes of the same kind: closed, straight, or bent about as much. One may become two (play to pause) and three may become two (list to x).
3. **A stroke without a counterpart draws back into its start; a new one is drawn from its start.** Leaving begins first and arriving ends last, with an overlap, so the place is never empty.
4. **Areas are crossed once by the edge of the new icon.** This covers shades, dots and filled drawings. The edge takes the way that icon's `pour` already describes.
5. **Turning back is a new change from what shows now.** The same goes for a third icon, or a change in the middle of a hover or a press.

| Kind of pair | What follows from the rules |
|---|---|
| Same thing, off (eye, eye-slash) | The thing stays, the slash is drawn from top left, the gap opens with it |
| Same thing, other state (lock, folder, heart) | Only the part that differs moves |
| A result (copy to check) | The old one withdraws, the result is drawn |
| Opposites (caret, sort) | They fold through a flat line |
| Play and pause, list and x, sun and moon | One shape becomes the other |
| Nothing in common (trash to check) | Withdraw, then draw |

No line is written for any pair. I would not add a way to write one now: none of the 35 changes I looked at needed it.

### Waiting

- **It starts from standing still.** A turn reaches its speed in about 60 ms.
- **A turn that fills its round goes on at one speed.** Everything else repeats its own action. The hourglass turns, rests and turns again.
- **Told to stop, it finishes the round under way**, at most 0.9 s, swings a little too far (under 10 degrees) and settles.
- **If a result replaces it, it does not wait.** The change starts from the angle it has.
- **Reduced motion: it stands still.**

May go round, because the drawing shows something being done: `spinner`, `spinner-gap`, `spinner-ball`, `circle-notch`, `arrow(s)-clockwise`, `arrow(s)-counter-clockwise`, `gear`, `fan`, `cloud-arrow-up`, `cloud-arrow-down`, `download(-simple)`, `upload(-simple)`, `hourglass`, `dots-three`, `broadcast`, `magnifying-glass`.

Never: results (`check`, `x`), warnings, locks, anything with a slash, people, logos. This is advice for the documentation. The code does not stop anyone.

### Off: the 36 slash icons

**The thing starts its own movement, smaller, and the slash strikes it still. The slash never disappears.**

Today they tell several stories. In 14 of 36 the slash erases itself and is drawn again, so for a moment the icon says "on". In 17 it strikes. The rest do something else. The filled colour comes in from eight different directions.

`slash.txt` has all 36 lines. Each has the same three parts: `<its own verb, smaller> 0-60 ; <slash> jab 11,12 22-84 ; pour down-right`. The pour matters twice, because a filled `bell` that becomes `bell-slash` is then crossed along the slash too.

Two exceptions: `calendar-slash`, where the slash and the left edge are one stroke, so the whole icon is struck; and `waveform-slash`, where the slash goes a little further to be seen.

### Duotone

As good as outline and filled in 56 of the 60 icons I looked at. Lines that belong only to the duotone give way along the edge, and that looks right: arrowheads and carets close as the edge passes. Four icons are not right:

| Icon | What is wrong | State |
|---|---|---|
| `check` | The grey tile leans, the check on it does not | Data change tried, works: `toneOf [-1]`, `duoOf [0]` |
| `bandaids` | One strip turns, its shade stays behind | Data change tried, works: `toneOf [-1,-1,0,0,2]` |
| `drop-half-bottom` | The dividing line rubs itself out and returns | Left; needs another line |
| `cell-signal-none` | The outline fades to half on the way to filled | Left |

Three more have the fault behind `check` and `bandaids` in their data, a shade tied to a part whose line is not: `heart-half`, `intersect-square`, `star-half`. In the strips they look fine, so I left them. The other 1,452 icons were not looked at in duotone.

## 2. What a developer writes

```jsx
{playing ? <PauseIcon /> : <PlayIcon />}          // what they already have; it now moves
{busy ? <CircleNotchIcon trigger="always" /> : <CheckCircleIcon />}
<ag-icon name="play">                             // set name="pause"; it moves
```

React removes the old icon and adds the new one in one step. The new one looks whether an icon has just left the same place: same parent, same next neighbour. If so it takes over the drawing. The player loads after the page is idle; a change before that cuts at once, as today. There are no wrappers and no keys, and server markup does not change.

`always` is one more value for the existing `trigger`. `trigger` without `change`, or `motion={false}`, cuts at once as today. For `<ag-icon>`, going round is only available from code: `glyphOf(el).busy(true)`.

## 3. Size

**1,019 bytes gzipped more** for everything a React page downloads: 11,109 to 12,128. The limit was 1,024. 871 of them are in the part that loads later. `node tools/size.mjs` measures it.

Some bytes were won back by removing repeated code in `player.js`, `react/stage.js` and `react/base.js`. There is no room left: any addition needs a decision.

## 4. What was tested

Control artifact: `base/`, a copy of `src/` taken on 29 December 2026 (the folder has no commits).

| What | Result |
|---|---|
| Interruptions: 16 pairs, 3 looks, 720 moments; back, back again, third icon, from hover, from press | Turning back: at most 1.6% of the ink changes. Third icon, hover, press: median 0%, 19 of 336 above 2%, worst 15%. The worst ones, looked at enlarged, keep their place; the line gets slightly thicker |
| The same in WebKit and Firefox | Same picture: worst 16.4% and 15.2%. Run on the version just before the last merge with the shared player, which changed one mask width for filled icons |
| React 18 and 19 in Chromium, 19 in WebKit and Firefox; development with StrictMode, and production | 22 of 22 each. One Firefox test failed now and then because it changed the icon before the player had loaded; `tools/cold.mjs` reproduces that, and with the player loaded 30 of 30 changes moved |
| Rendering on a server, React 18 and 19 | No warnings |
| The project's own `sdk-check`, three engines | 50 of 50 each |
| Ordinary playing, old player against new, 76 icons, 2,584 frames | Same, except 21 frames of `speaker-x`, where a line is noted as 99.995% drawn instead of whole |
| Afterwards the page holds the official drawing | Yes, in every interruption test |
| Slash lines: `check`, `scan` | 0 remarks; `waveform-slash` filled is just under what the eye needs at 24 px (14 to 16 pixels, wanted 18) |

The interruption figure counts pixels that change by more than a third.

**Found on the way, already in today's version:** in production an icon coloured by a class such as `fill-red` starts in the text colour and only turns red after it has played once. Development hides it. Fixed in my copy of `react/base.js`; the original still has it.

## 5. What still frames cannot show

- Whether 360 ms feels right under a finger, and whether list to x feels lively or busy.
- Whether the strike of the slash reads as "stopped" or as a twitch.
- Whether the start is felt on a real phone, see below.
- Whether the settle at the end of a spin is pleasant.

## 6. Weakest points

1. **The first frame is expensive.** Reading both drawings took 10 to 46 ms on this Mac, depending on the engine, and 23 to 98 ms in Chromium with the processor slowed four times. That is one to six lost frames before anything moves. Fewer points hardly helped. A list where 30 icons change at once will probably stutter; I did not measure one.
2. **Filled carets and arrows** are cut by a straight edge instead of folding.
3. **Trash to check, sidebar to x** show loose strokes for about 100 ms.
4. **In duotone** a faint line shows where the edge passes an unchanged shade.
5. **Speed is not carried over** when a change is interrupted: the place is kept, the movement starts gently again.
6. **Two icons side by side in one parent that both change:** only the last one moves, the other cuts. About 20 bytes would fix it.
7. **An icon spun by CSS** (`animate-spin`) is taken over from upright.
8. **A change in the first moments of a page** cuts at once, because the player is still loading. If it arrives just after that and a pointer passes, the new icon plays its ordinary hover.
9. **Old browsers:** the edge uses `clip-path: path() view-box`. Where that is missing, both drawings show for 360 ms. I tested only the current engines.

## 7. For the owner to decide

1. **Moving by default, or only on request?** I propose by default. Everyone who upgrades then sees their conditional icons move.
2. **1 KB, or 2 KB?** With about 1 KB more, plain filled shapes change shape instead of being cut (play to pause, carets). `strips/s5-fill.png` shows this in the 5 KB version; `big/swap-2kb.js` is the smaller one. Neither has been tested in React.
3. **The word `always`.** `busy` would say more, but it is not a moment like the other triggers.
4. **All 36 slash lines, or only the 14 that erase the slash?** I propose all.

## Files

- `src/`: changed copies. `player.js`, `element.js`, `react/base.js`, `react/stage.js`, `react/types.d.ts`. `tools/build-player.py` puts the player changes into a newer player.
- `slash.txt`: the 36 lines.
- `strips/`: `final-*` large, `final-24-*` at 24 px, `slash-*`, `duo-*`, `wait`, `jump` (just before and just after an interruption).
- `out/`: test builds, can be deleted.
