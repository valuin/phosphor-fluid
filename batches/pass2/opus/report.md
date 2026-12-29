# Afterglow pass 2: logic and beauty of the motion

Looked at: all 160 sample icons in outline-to-filled, filled and the way back (outline strips were rendered, but judged mainly through the select strips); then the straight, bend, elbow, U, circle, square, fat and line arrows, single and double carets, all batteries, wifi, cell signal, speakers, hourglasses, thermometers, chats, files, folders, users, calendars, text tools, and about 85 of the most used icons. Measured: all 1,512 (`stats.mjs`). Strips are in `img/`. "Frame .43" means 43% of the performance.

Two sets of evidence, kept apart: `src/player.js` as it is, and my copy `player.js` (written by `patch.mjs`), which holds the player changes in section (c).

## (a) Ten things, in order

1. **A grey area floods icons whose filled drawing is empty there, then drains out again.** The duotone art covers areas the filled art leaves white. In 210 of 1,512 icons more than half of the grey ends up empty; in 335, more than a quarter. `battery-empty` fills with grey to the top and empties (frames .25 to .54): it says "charged" and then takes it back. Also `sign-in`, `sign-out`, `download-simple`, `upload-simple`, `shuffle`, `corners-in`, `arrows-counter-clockwise`, `swap`, `text-indent`, every battery level.
   Fix: the build marks these icons, and the player skips grey between outline and filled. Before and after: `img/p-old.png`, `img/p-new.png`.
2. **Solid arrives too late, and grey reads as a separate event.** Now solid starts at 360 ms and is complete at 720 ms; for the first third of a second a pressed heart or bookmark is only grey. The action's impact (a jab or pop peaks at about 30 to 45%) has passed by then.
   Fix: one crossing, with grey as a thin lead 12% ahead of solid. Default 6-62: solid runs from about 160 to 560 ms.
3. **The fill ignores direction and cause.** Every arrow, playhead, clock, signal and light fills like a glass of water.
   Fix: `pour`, by the rules in (b). `img/r-sel.png` shows 91 rewritten icons, `img/r-un.png` the way back.
4. **Opposite arrows do not fill at the same moment.** The route is measured over the whole icon, but only the head fills. At .54 `arrow-down` is solid and `arrow-up` is still grey (`img/fam-arrows.png`). `arrow-right` with `pour right` gets its fill in the last part of the route. In 575 icons the added ink spans less than 60% of the icon in one direction; the file-type icons are the largest group, and their corner fills in one late blink.
   Fix: measure the route over the ink the fill adds. No syntax, no bytes in the player.
5. **`draw` rubs the symbol out while the tile is still arriving.** At .25 `check`, `radical`, `line-vertical`, `wave-triangle` and `circle` are a grey blob and nothing else. 162 icons draw.
   Fix: let the tile finish while the stroke is away (`pour ... 0-36`), then the stroke is written on it in white. Best seen in `check` and `checks`.
6. **The way back performs the whole action again.** Unselecting a check rubs it out and draws a new one; a clock's hand runs forward while its fill runs back.
   Fix: on the way back use half the force, run turns backwards, and do not draw or flow. `img/v2-unselect.png` against `img/v2-unselect-m.png`.
7. **Some actions say the opposite of the icon.**
   - `trend-up` dives until .43 and `trend-down` climbs.
   - `toggle-left` and `toggle-right` cross to the other side and come back: a switch that reports the wrong state halfway.
   - `chart-line-up` and `radical` are written from the far end, because the stroke begins there. Of the icons that draw straight strokes, 39 have at least one that begins at its right end; not all are wrong (the strokes of an x are fine), so look at each.
   All six are rewritten.
8. **Line and fill with different clauses tear at the crossing.** 237 icons have separate `line` and `fill` clauses. Where both layers are visible and move differently you see two icons: `caret-double-right` .54 to .66, `skip-forward` on the way back .16 to .25, `align-center-vertical`, `chalkboard-teacher`.
   Fix: split only when the drawings differ, and give both the same direction, distance and time while the pour runs.
9. **Fading or collapsing the whole object is the weakest idea in the set.** `lightning`, `moon`, `power`, `monitor-play` and `file-jpg` go grey for no reason. `calendar-blank` shrinks to a strip, `number-square-zero` becomes an I, twice.
   Fix: blink only signals, cursors and small lights. Keep dip and pinch under about 40, except where something really closes (an eye) or turns side-on (a globe).
10. **Everything is as long and as large on hover as on a real choice.** The average action ends at 91% of 0.9 s, and 166 icons have more than four clauses. A toolbar swept by a mouse becomes a fairground.
    Fix: hover plays at 0.7 force and 1.25 tempo (720 ms); choosing keeps full size. This is judgement from amounts and times: I have not watched it live.

Also seen: `lock` in filled has a dark blob inside the shackle's foot while it is open (.08 to .34). It was there before my changes and is still there.

## (b) Rules

**Order of questions:** What moves or acts? The fill comes from that. When does it act? Solid is complete at that moment. If nothing in the picture causes a fill, leave `pour` out.

| When the icon is or does | Pour | Time | Move |
|---|---|---|---|
| Arrow, caret, send, sign in/out, share | its own direction, `flat` | 10-62 | jab the same way, 18 to 26 |
| Bent or U arrow | direction of the **head** | 10-62 | same |
| Arrow in a circle or square | the arrow's direction, through the tile | 10-62 | arrow jabs, tile follows about 7 |
| Arrow against a line | toward the line | 5-52 | line gives way as solid lands |
| Two-way arrows (swap, shuffle, in/out) | none, no grey | default | parts move in their own directions |
| Play, skip, fast-forward / rewind, back | `right flat` / `left flat` | 8-64 | same way |
| Pause, stop | `down flat` | 0-45 | short and firm |
| Record, target, broadcast, camera | `out` from the lens or dot, `flat` | 5-60 | centre first, rings after |
| Battery | from the closed end: `right flat`; upright `up flat` | 10-68 | cells in the same order |
| Battery empty, signal none, wifi none | none, no grey | default | a small failed attempt |
| Cell signal, bar charts lying down | `right flat` | 10-68 | short bar first |
| Bar charts standing | `up flat` | 8-60 | from the base |
| Wifi, rss, cast | `out @` the dot, `flat` | 12-68 | dot, then waves |
| Speaker, megaphone | `right flat` (the way it faces) | 6-56 | cone, then waves |
| Speech bubble | `out @` the tail tip, `flat` | 4-52 | pops from the tail |
| Clock, timer, gauge that goes all the way round | `sweep @` the hand's axis | same as the hand | turn 360 |
| Counter-clockwise clock | needs `sweep -1`; until then no pour | | |
| Hourglass | `up`; high sand `down flat` | after the flip, 35-85 | flip first |
| Sun, bulb, star, heart | `out`, `flat` | 0-50 | pop at the same time |
| Fire, plant, tree | `up` | 5-65 | pivot at the foot |
| Leaf, feather, wing | from stem to tip, `flat` | 5-62 | same |
| Cup, flask, tube, bucket, drop, pot | `up`, liquid edge | 6-66 | tilt first, level follows |
| Thermometer | `up flat` from the bulb | 5-62 | bulb, then column |
| Lock, box, chest, bin, briefcase | `up` when things go in, `down flat` when a lid shuts | complete as it closes, 24-70 | open, close, settle |
| Falls or is pinned (pin, bookmark, lightning) | `down flat` | complete at the landing | fall, then squash 5 to 7 |
| Door, book, curtain | from the hinge or spine, `flat` | 15-66 | pinch at the hinge |
| Eye | `out`, `flat` | 4-32, while shut | shut, then open filled |
| Flag, sail | from the pole, `flat` | 6-58 | same |
| Pen, brush, marker | the way the stroke runs | 10-66 | same |
| Symbol that sits in a tile when filled (check, letters, maths) | `right flat`, or `out` in a circle | 0-36 with `draw`, 0-48 without | tile first, then the symbol |
| File, folder, calendar | `down flat` for paper hung from the top, else none | 14-58 | the symbol acts, the page barely |
| People | none | default | head, then shoulders |
| Logos | none | default | one quiet idea |
| Warning, legal, medical | none or `up flat` | complete by 55 | one firm move, no swing |

**Exceptions and limits**
- A plain or mirrored pair must be a true mirror: same clauses, times and distances. My check found 14 left/right or up/down pairs that are not. Fair, because the act differs: `thumbs-up/down`, `file-arrow-up/down`, `box-arrow-up/down`. Not fair: `arrow-u-down-left` against `arrow-u-down-right`, `hand-swipe-left/right`, `chart-line-up/down`.
- Do not `draw` a line that stays ink beside a solid shape (`trend-up` filled). It leaves slivers.
- A tilting container keeps its pour vertical. Liquid stays level; that already works because the edge does not turn with the icon.
- Within a family, change the amount or the count, not the route.

## (c) Player and defaults

All of these except hover are in my `player.js`. Minified and gzipped with the same bundler: 4,537 bytes now, 4,777 with every change here and in (d). Interrupting five icons at 30 moments each gave no jump in the fill or in any clause.

| Change | Number |
|---|---|
| Grey and solid each keep their own progress; grey leads | 12% of the time |
| Default route time | 6-62 instead of 0-80 |
| Skip grey when most of it ends empty | build flag `bare`: more than 50% |
| Route measured over added ink | build only; margin 10 units instead of 6 |
| Way back | force x 0.5, `turn` reversed, no `draw`, no `flow` |
| `sweep` uses the turn's timing | solid stays just behind the hand |
| Hover (not built) | force x 0.7, tempo x 1.25 |

Keep 0.9 s for choosing, the bounce of 0.5 and the wave height. Make the straight edge the default for a written `pour` and mark liquids instead (`wet`): in `rewrites.txt` most routes need `flat`. Cheap to do now, since no shipped icon uses `pour`.

One cost: at half force `eye` no longer shuts fully on the way back, so you see the change happen. If that bothers you, use 0.7.

## (d) Language, cheapest first

1. `draw -1`: draw from the far end. For `chart-line-up`, `chart-line`, `radical`, `not-equals`, `subset-of` and the wrong ones among the 39. Works in my copy (`img/extra-outline.png`).
2. `sweep -1`: anticlockwise. For `clock-counter-clockwise`, `arrow-counter-clockwise` and other undo icons. Not built.
3. `pass dx,dy`: leaves that way, fades, comes in from the other side. For send, download, upload, sign out, conveyor and next/previous. Works in my copy on four icons (`img/extra-select.png`). The icon is almost gone for about 90 ms, so use it only where something truly leaves, not on every arrow.

Not worth adding: a separate route per part (a `right` route already gives bars and cells their order), and a route that turns with the icon.

## (e) Leave alone

- The press, the interruptions and the return to the official drawing.
- The eye: the change happens while it is shut. It is the best idea in the set.
- `lock`, `bell`, `timer`, `trash`, `flask`, `metronome`, `hand-soap`, `airplane-takeoff`, `piggy-bank`: their actions are right, they only need the pour.
- The straight arrows: anticipation, jab and head pop are well judged and mirrored.
- Restraint in the logos, except `microsoft-word-logo`, which rubs out its W.

## What I could not judge
Everything here comes from still frames. I did not see real speed, frame drops, how the bounce feels, or hover on a real toolbar. Amounts and the 0.7 and 1.25 for hover need a live look. I viewed the rewrites in regular weight and Chromium only. `rewrites.txt` is valid with today's player; the grey flash in `sign-in`, `download-simple` and `battery-low` stays until change 1 is in.
