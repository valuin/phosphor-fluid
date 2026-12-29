# Pass 2 assessment: logic and beauty of the motion

Looked at: the 169 icons of `sample.txt` in outline, filled, select and unselect (`strips/s_a?-*.png`), all 121 arrows and 22 carets, every battery, wifi, cell-signal, speaker, hourglass and thermometer, and the chat, bell, lock, cloud, heart, star, clock and media-control families in select (`strips/fam-*.png`). Then 55 trial lines and 100 final lines with `pour`, in select and unselect, on the shipped player and on three trial copies of it.

Frame times in the strips: 0, 8, 16, 25, 34, 43, 54, 66, 80, 97 % (tool strips) or twelve even steps (my `zoom.mjs`).

## Verdict in four sentences

The movement of single icons is mostly good: causes come before effects, pivots sit on hinges, and the filled drawings have ideas of their own. The fill is the weak half. It is one gesture (rise from the bottom, grey, then solid, done at 80 %) laid over 1,512 different actions, so it tells a second story, arrives after the action is over, and in a third of the icons the grey step paints a shape the filled icon does not have. `pour` fixes direction; three small player changes fix the rest.

## (a) The ten things, in order

### 1. The fill finishes when the action is already over
Solid ink is complete at 80 % of the time. Almost every action has its impact between 30 and 50 % (a `jab` lands at 47 % of its span, `slide`/`tilt` arrive at 40 %, `pop` peaks at 28 %). So the icon moves, comes home, and then the fill is still crawling up.
Evidence: `strips/t-def.png`. house is back on the ground at frame 7 (52 %) with the fill halfway; trash has its lid nearly shut; camera's shutter has fired. `strips/t-fast.png` is the same eight icons with the fill ending at 52 %: the fill lands while the lid is open, the roof is up, the shutter is closed.
Fix: the solid front ends **on the impact**. Default window 0-55 instead of 0-80 (player), and every `pour` is timed from the main clause (rule table in b). In `rewrites.txt` all 100 lines do this.

### 2. The grey step shows ink that belongs to neither end
The grey pass is Phosphor's duotone shade. Phosphor often shades exactly the area the filled drawing leaves open, or a backdrop the filled drawing does not have. Measured on all 1,512 (`ghost.mjs` → `ghost.tsv`, 64 px raster): in **248 icons at least half** of the grey lies where the filled icon has no ink, in **529 at least a fifth**.
Evidence (`strips/t-now.png`, `fam-arrows2-select.png`, `fam-level-select.png`): arrows-out, arrows-in, all `arrows-*-line-*`, vector-three, recycle flash a grey square that vanishes; battery-low and battery-empty fill to "full" in grey, then empty again; bookmark shades the band that ends white; sign-out, arrow-square-out, clock-clockwise, calendar, all `file-*`, folder, thumbs-up, car, bus, globe.
Fix (player, tried in `player-pale.js`, result `strips/t-pale.png`, `try1-pale.png`): during outline ↔ filled, the grey is **the filled drawing itself at 20 %**, not the duotone art. It can then never show a foreign shape, battery-low shows grey only on its one bar, and the 1,512 icons behave alike. Duotone art stays for trips that start or end at duotone.

### 3. Two full passes read as two events
Grey crosses the whole icon (0-40 %), then solid starts again at the bottom (40-80 %). The eye sees a restart. Half the fill time is spent on a state nobody asked for.
Evidence: `strips/t-now.png` heart, folder, file: frames 4-6 are a complete grey icon.
Fix (player, `player-lead.js`, result `strips/t-lead.png`): one front. Grey leads solid by 30 % of the way: `tone = clamp(level·1.3)`, `solid = clamp(level·1.3 − .3)`. With fix 2 this is a soft lip on the edge of the ink, which is what the name Afterglow promises. On clock and timer it is the best frame in the set: the hand drags a grey wedge with black behind it (`try1-pale.png`, rows timer, clock).

### 4. The fill ignores what the icon means
No score uses `pour`. All 121 arrows fill bottom to top whatever they point at; arrow-up gets its head last, arrow-down first. Horizontal batteries charge from the floor. Hourglass sand rises. Timers and clocks fill like cups. Wifi fills from below its dot. Sun and lightbulb fill like water. Circle and square arrows show liquid rising behind an arrow that darts sideways: two stories.
Evidence: `fam-arrows1-select.png`, `fam-arrows2-select.png`, `fam-level-select.png`.
Fix: the rules in (b). Proven in `rewrites.txt` (`strips/rw-select-a.png`, `-b.png`): arrows fill along their direction and are whole as the dart lands; batteries charge from the left; the timer sweeps with its hand; wifi radiates from the dot; the eye fills as it reopens after the blink; the toggle's track fills behind the returning knob.

### 5. The way back replays the celebration, and rewinds things that only go forward
Unselect plays the whole action at full size again: the hammer strikes, the thumb jabs up, the hourglass flips, to say "off". And "same route in reverse" is right for a level or a cup, wrong for anything that travels or turns: on unselect the clock hand goes clockwise while the fill retreats counter-clockwise (`strips/try1-unselect.png`, clock frames 2-6); an arrow darts right while its fill runs left.
Fix: (1) player: on the way to a lighter look, half force and two thirds of the time (600 ms). (2) language: `through` on a pour, so the dry side enters where the fill entered and leaves the same way out. Tried in `player-next.js` (`strips/next-unselect.png`): the hand wipes the dial clean; the arrow empties tail first. It must be opt-in: battery-full in the same strip drains the wrong way with it.

### 6. `draw` on the only symbol makes the icon disappear
`draw` erases for 30 % of its span before it redraws. On 28 icons it covers the whole outline: check, checks, circle, function, hash, hash-straight, intersection, line-vertical, number-five, number-two, pentagram, pi, prescription, pulse, radical, rainbow, scribble, scribble-loop, sigma, signature, steps, translate, triangle, triangle-dashed, union, wave-sawtooth, wave-triangle, x. `at` draws its larger part.
Evidence: `strips/t-hg.png`: filled radical and wave-triangle are an empty black tile at frame 4. `s_ab-select.png`: triangle and line-vertical are a grey blob with no symbol at frames 4-6; `at` is an "o" for a third of the time. In select this is worst: the control goes blank at the moment it should confirm.
Fix: rule "never draw the only symbol; draw at most a third of the ink, the secondary stroke". Use `flow` when the whole icon is one line (the line stays, a gap travels), or a move. In `rewrites.txt`: at, radical, wave-triangle, triangle. A check for `tools/check.mjs` is proposed in (d).

### 7. Liquid edge on everything, and a pentagon on `out`
The wavy edge is right for a pot, a drop, a flag, a flame. It is on books, tiles, receipts, arrows and logos too. At 24 px it is under one pixel, so it costs nothing there, but at 40 px and up a terminal window sloshes. Separately, `out`/`in` without `flat` wobble with five lobes, which in every frame is a pentagon inside the heart, star and bulb (`strips/try1-select.png`, heart frames 2 and 4, lightbulb frame 5).
Fix: rule: liquid edge only for liquids, cloth and flame; everything else `flat`. Player: round routes always smooth (delete the wobble branch; saves bytes).

### 8. Counter-clockwise icons cannot sweep their own way
`sweep` only runs clockwise from the top. arrow-counter-clockwise, arrows-counter-clockwise, clock-counter-clockwise, and the rewind/undo icons would fill against their own turn. Language addition in (d).

### 9. Mirrors that are not mirrors, families that tell different stories
Of 94 name pairs (left/right, up/down, in/out, clockwise/counter), **22 use different moves or timings**: thumbs-up/down (down has no pop), sign-in/out, arrows-in/out and all four of their relatives, corners-in/out, cloud-arrow-up/down, file-arrow-up/down, tray-arrow-up/down, box-arrow-up/down, hand-arrow-up/down, hand-swipe-left/right, mouse-left/right-click, chart-line-up/down, six `arrow-u-*`, arrow-square-in/out. Some differences are deliberate (in versus out), most are drift.
States of one object also drift: filled battery-low and -medium blink, -high and -full pinch; the hourglass family has four unrelated stories (simple: flip; high: tilt and, filled, a 360 turn with the sand glued in place; medium: flow; low: shake and swing).
Fix: one line per family written first, the rest derived by sign and count; a pair check in the checker (d).

### 10. Too much for something seen fifty times a day
What I would calm, from the frames: whole-icon turns of 360 where turning is not the meaning (31 icons turn everything 360; fine for circle-notch, spinner, arrow-clockwise, balls; not for `at` filled, globe filled, hourglass-high filled, copyright, chart-pie, chart-donut, currency-circle-dollar, intersect-three, the logos); battery-full (four bars collapsing in cascade, a pinch and a sliding cap at once); clock-clockwise (hands and arrow at two speeds); fast-forward (the triangles turn grey for three quarters of the time: fading as the event). Amount caps are in (b).

## (b) Rules

### Route: take the first row that fits

| The icon is / does | pour | Edge | Examples |
|---|---|---|---|
| A level: charge, signal, volume, temperature, progress | from the zero end: horizontal battery `right`, vertical `up`, cell-signal `right`, thermometer `up`, speaker `right`; wifi, rss, broadcast `out @the dot` | flat | battery-*, cell-signal-*, wifi-*, speaker-* |
| Turns, or measures time with a hand | `sweep @pivot`, same span as the turn | flat | timer, clock, clock-clockwise, arrow-clockwise, circle-notch, swap |
| Points or travels: arrow, caret, play/skip, send, launch, sign-in/out, up/download, cursor | the pointing direction (`right`, `up-left`...) | flat | all arrows and carets, play, paper-plane-right, rocket-launch, export |
| ...inside a circle or square | same direction as the arrow, not `up` | flat | arrow-circle-*, caret-circle-*, arrow-square-* |
| ...bent, elbow or U | direction of the head; for an elbow the diagonal of its two legs | flat | arrow-bend-*, arrow-elbow-right-up → `up-right` |
| Several arrows apart / together | `out` / `in` | flat | arrows-out, arrows-in, corners-* |
| Radiates: light, heat source, flash, ping, impact, selection dot | `out @source` | flat | sun, lightbulb, power, radio-button, record, target, camera, eye |
| Speaks | `out @tip of the tail` | flat | chat-* (tail at 32,232; circle 32,224; teardrop 40,216) |
| Confirms with a mark | `out @elbow of the mark`, ending when the mark is complete | flat | check-circle, check-square, seal-check |
| Holds liquid or loose goods (container beats direction) | `up` | liquid | cooking-pot, coffee, flask, paint-bucket, drop, shopping-cart; trash `up flat` |
| Lets something fall through or down | `down` | liquid if it is liquid or sand | hourglass, funnel, cloud-rain, shower; lightning `down flat` |
| Drops, clicks shut, is pinned or stamped | from where the weight comes, usually `down` | flat | bookmark, map-pin, push-pin (`down-left`), anchor, lock, printer paper |
| Grows | from the root: `up`, along the stem for a leaf, `out` for a flower head | liquid for leaves, flat for a conifer | plant, leaf, tree-evergreen |
| Cloth, flame | away from the pole; `up` for fire | liquid | flag, fire, flame |
| Symbol that becomes a tile when filled | `out` from the middle, short | flat | text-*, number-*, at, hash, question-mark, math signs |
| Switch | toward the on side, behind the knob as it returns | flat | toggle-right `right`, toggle-left `left` |
| Has a phase or a half | across the dividing line | flat | moon `left`, circle-half, star-half, heart-half |
| Anything else: rigid objects, people, buildings, logos | no pour (the default rise) | default | bell, house, user, briefcase |

Exceptions. A container with an arrow on it (tray-arrow-down, box-arrow-up) follows the arrow. A slashed or crossed icon (`*-slash`, `*-x`) keeps the route of its base icon. Icons whose filled drawing has no more ink than the outline (battery-empty, cell-signal-none, most plain line arrows' shafts) need no thought about edge, only about time.

### Time

| Main clause | Solid must be complete at | Typical window |
|---|---|---|
| `jab`, `strike` a-b | a + 47 % of the span | impact − 32 … impact (`jab 0-78` → `6-38`) |
| `slide`, `tilt`, `dip`, `pinch`, `stretch` | a + 40 % | arrival − 34 … arrival |
| `pop`, `squash` | a + 28 % | `0` … peak + 6 |
| `turn`, `draw`, `flow` | the end of the clause | the clause's own span |
| Sequence over parts (`3/2/1`), levels | when the last part has acted | 8 … 70-80 |
| Something closes, then opens (eye, shutter) | as it reopens | closed … open (eye: `55-92`) |

- Small or line-only icons: 30 to 34 % long. Large bodies: 40 to 50 %. Never the default 0-80.
- A wind-up comes first: start the pour 4 to 6 % in, not at 0.
- When there are two beats, the fill lands on the larger one, and the larger one comes second (heart: small pop, then big pop with the fill).

### Movement

- Cause, then effect 8 to 15 % later, overlapping. Already mostly true; keep it.
- A mirrored name is a mirrored line: same clauses, same times, signs and pivots flipped. Up/down pairs flip y and the pivot (`@x, 256−y`).
- States of one object use one verb; only the count or amount changes. Write the fullest state first.
- Never `draw` the only symbol. `draw` at most a third of the ink. One line that is the whole icon: `flow`.
- Whole icon `turn 360` only when turning is what the icon means. Otherwise 90 or 180, or turn one part.
- `blink` is for light, signal and cursors. Not as a second event on solid objects.
- Caps for icons that sit in navigation, toggles and lists: whole-icon slide or jab ≤ 26, tilt ≤ 18, pop ≤ 14, at most three clauses in each of line and fill, nothing still moving after 90 %.
- Warnings, locks, medical, legal, logos: one clause, flat edge, no swing after the impact.

### Way back (after the player change in c)

- Travels or turns (`through`): the fill leaves the way it was going.
- Level, container, light, tile, mark: same route in reverse (the default).
- The action plays at half size and ends by 600 ms.

## (c) Player changes, exact

Byte costs are from gzip of the unminified trial copies against `src/player.js` (6,464 B gz unminified): lead +30 B, lead and pale +45 B, all of `player-next.js` +130 B including two debug switches. Minified it will be less. I did not run the build.

1. **One front with a grey lip.** In `paint`: `tone = clamp(lv * 1.3), solid = clamp(lv * 1.3 - .3)` for trips between outline and filled. For trips that begin or end at duotone keep today's `lv * 2` and `lv * 2 - 1`. Cleanest form: animate two numbers, tone and solid, each from its current value, solid delayed by 30 % of the window; then an interruption cannot jump.
2. **The lip is the filled drawing at 20 %.** In `mount`, give the fill group an id and add `<use href="#…f" opacity=".2"/>` inside the tone clip group; show it instead of the duotone art when the trip is outline ↔ filled. In `paint`, update the fill layer's transforms whenever `lv > 0`, not only when `solid > 0`. Working copy: `player-pale.js` (it drops the duotone art entirely, which the real change must not).
3. **Default window** `UP = ['go', 0, -1, 0, 55]` (was 80). Same default in `src/compile/score.js` (`span = [0, 55]`).
4. **Quieter way back.** In `begin`, when `mode === 'play'` and `this.look < this.from`: `force *= .5` and `ms *= .67`.
5. **`through`** (with d1): going back, call `edge(P, box, 1 - v, phase, !above)`.
6. **Round routes smooth.** In `edge`, drop `A` for `out`/`in`; `flat` then only matters for straight routes.
7. **Keep** `MS = 900`, the `hit`, `trip`, `ring` clocks, the 16/s decay of an interruption, the press at −7 %, and the straight-route wave at 8 % of half the travel.

## (d) Language additions

Only two cost player bytes.

1. **`through`** on a pour: `pour right flat through 6-38`. One more element in the pour array. Needed by everything in the "turns" and "points or travels" rows: about 121 arrows, 22 carets, 25 media controls, 30 clocks and rotations, 50 vehicles and send/share/sign icons; roughly 250.
2. **`sweep` the other way**: `pour unsweep @x,y` (or `sweep -1`). In `edge`, negate the angle. Needed by arrow-counter-clockwise, arrows-counter-clockwise, clock-counter-clockwise, arrow-arc-left, arrow-u-*-left where treated as a turn, rewind-circle, skip-back-circle, the undo-like icons: about 15.
3. **`on <clause>`** instead of a time, compile only, no player bytes: `pour right flat on 1` sets the window from clause 1 with the table in (b). This turns the most important rule into something nobody has to compute, for all 1,512.
4. **Checker**, compile only:
   - *Vanish*: fail when any frame of the outline action has under 40 % of the resting ink. Fails `radical: 0 draw 0-80`; passes `check-circle: 0 draw 0-75` (the circle stays).
   - *Pairs*: for names that differ by left/right, up/down, clockwise/counter-clockwise, fail when moves and times differ. Fails today's `thumbs-down`; passes `caret-left`/`caret-right`. `in`/`out` pairs are listed, not failed.
   - *Late fill*: remark when a pour ends more than 15 % after the last impact of the main clause.

Not needed: a "no grey" flag (change c2 removes the reason), a level stop (the filled drawing already stops at the level), a `draw` without erasing (both ends must match; `flow` covers the case).

## (e) Good, do not touch

- Rest is the official SVG; position and speed carry over an interruption; press winds up and release plays.
- The `jab` clock: a third of the travel as anticipation, a fast dart, an unhurried return. Arrows and carets are right as movement; they only needed the fill.
- Turning hands: clock, timer (button press, squash, hand, button again).
- lock (shackle up, drop, body squash, keyhole), trash (lid on its hinge, contents settle), bell (body and clapper out of phase), eye (pupil glance, then blink), toggle (knob stretches, travels, pops), house, camera shutter.
- wifi (dot, then arcs outward), cell-signal (bars in order), speaker (cone kick, then waves): cause and order are right.
- Filled drawings with their own idea where the ink is fused: triangle rolling onto a corner, caret-double-right's double dart, at's turn inside its tile, cut-out marks that move inside the tile.
- Restraint on logos: apple's leaf, dropbox's four tiles.
- `flat` against liquid as a choice in the language, and `sweep` as a route.

## What I could not judge from still frames

- Spring feel at the default bounce, and whether the settle after 80 % is felt or only seen.
- The wave in motion (its phase turns once in about 0.8 s); stills show its height, not whether it shimmers.
- Whether 900 ms on hover feels long in a dense toolbar. My numbers for the way back (half force, 600 ms) are judgment, checked only for looking coherent in `next-unselect.png`.
- Anything at 16 to 24 px: my strips are 44 to 90 px. The grey lip may be invisible at 16 px, which is fine, but untested.
- Cost of `<use>` of a masked group in WebKit and Firefox. Chromium only here.
- Dark backgrounds: 20 % grey on dark was not rendered.
- Bold, light and thin weights were not looked at.

## Notes on `rewrites.txt`

100 lines, `node tools/check.mjs batches/pass2/fable/rewrites.txt` → 0 remarks, all viewed in select and unselect on the shipped player (`strips/rw-*.png`). They use only today's language, so two faults remain visible in those strips until the player changes: the grey ghost (battery-low, arrows-out, arrows-in, sign-out, clock-clockwise, arrow-clockwise) and the rewinding way back on arrows and clocks. Movement was changed, not only the pour, in: heart (small beat then large), star (later pop), thumbs-down (mirrors thumbs-up), at, radical, wave-triangle, triangle (no vanishing).
