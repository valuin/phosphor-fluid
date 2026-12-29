# system: judge

157 icons judged from rendered strips in `select`, `unselect`, `outline` and `filled`, then again enlarged where a frame was in doubt. **94 kept, 63 fixed** (plus 4 `@bold` lines brought along). `judge-before.txt` is the file as I received it; `judge-img/before-*` shows it, `judge-img/after-*` the result, `judge-img/fixes.txt` lists every line I wrote.

## Checks

| Check | Result |
|---|---|
| `check.mjs`, regular, bold, light, thin | 0 remarks each |
| `interrupt-check.mjs` | 6,280 interruptions, 0 over 2% (worst 0.7%, gear) |
| `scan.mjs`, under 18 pixels at 24 px | outline 45 → 8, filled 42 → 1 |
| `scan.mjs`, over 150 pixels | outline 3 → 0, filled 3 → 0 |
| Ink outside the icon's box | none added; one existing (hand-swipe-right 0.9%) left |

Chromium only. Judged from still frames and pixel counts; nobody watched it move live.

## What was wrong

The revised family was sound in its logic: routes, mirrors and sibling stories mostly held. Its fault was size. Most rejected lines moved one small part by less than a pixel at 24 px, so the icon looked dead, and five lines turned the whole icon and lurched.

## Fixes

Numbers are `scan.mjs` peaks, outline/filled, before → after.

| Icons | Was | Now | Pixels |
|---|---|---|---|
| battery-full, -high, -medium, -low and the four vertical ones | cells ripple, nothing else moves | cells ripple toward the cap, then the body recoils toward its closed end; `pour ... on 1` now follows the cells | 3–8/9–27 → 36–60/36–39 |
| battery-charging, both | bolt lands, cap answers by 0.75 px | the body takes the bolt's blow, down and left | 15/15 → 58/38 |
| battery-plus, both | plus turns, cap answers | body recoils as for the levels | 17/17 → 37/28 |
| battery-warning, both; cloud-warning | mark jabs and pops, body still | mark drops, the body takes the thud; two clauses | 5/2 → 45/27 |
| battery-empty, both | shake of 0.47 px; cap wound up outside the box | cap presses in, body rattles across its long axis, nothing leaves the box | 11/11 → 21/21 |
| cell-signal-full, -high, -medium, -low, -slash | bars dip by a third | bars dip and dim in turn, as wifi does; `pour right on 1` | full 11 → 27, high 8 → 18 |
| bluetooth-slash, cloud-slash, network-slash | object's act too small to see; the slash slides along itself, which moves only its two ends | slash strikes, then the whole icon is knocked along the strike; bluetooth keeps its fold, the cloud drifts sideways | 10–16/8–12 → 34–49/26–40 |
| check | pop that changed nothing at 24 px | tick is written, then flicks about its elbow like check-fat | 14/28 → 31/28 |
| checks | written only | written, then both land together | 9/25 → 24/59 |
| circuitry | five outline clauses; filled drawing moved 6 pixels | current runs the long trace, pads answer in turn, board pulses when it arrives | 16/6 → 69/43 |
| command | quarter turn of the whole symbol | the four loops flex in turn, clockwise | 170/118 → 29/24 |
| swap | half turn of the whole icon | the two arrows pass each other; `pour out through` | 181/185 → 56/55 |
| device-rotate | half turn at full size | same turn, drawn in a little so the corners stay inside | 154/159 → 142/145 |
| spinner-ball | full turn plus a pop | full turn only | 141/156 → 117/144 |
| spinner | spokes fade in turn | quarter turn; the sweep fill lands on it | 16/13 → 100/84 |
| computer-tower | button and two short lines | button pressed, tower gives, lines light | 9/7 → 44/32 |
| device-mobile-camera, device-tablet-camera | only the lens dot moved | device tilts to frame the shot, shutter snaps | 3/3 → 69/44 |
| device-mobile-speaker, device-tablet-speaker | shake of 0.38 px | rings: wobbles on its foot while the slot widens | 17/12 → 54/35 |
| dot | filled disc stayed still while its hole hopped | disc and dot hop and land together | 5/6 → 4/26 |
| dot-outline | small swell | closes, then swells further | 14/11 → 27/17 |
| dots-three, -vertical, -circle, -circle-vertical | wave of dots inside a still tile or ring | larger wave, then the tile or ring lifts with it | 7–8/7–8 → 11–40/25–31 |
| dots-three-outline, both | filled slightly under | a little more travel | 27/16 → 32/20 |
| hard-drive, hard-drives | rattle of 0.28 px | rattle you can see; lamp unchanged | 22/13 → 42/24 |
| list-heart, list-star | rows slid along themselves, which shows nothing | rows lift together as the symbol acts | 31/11 → 65/22 |
| link-simple-horizontal | filled under | filled halves travel 13, outline stays at 10 so it does not overhang the tile more | 28/15 → 28/19 |
| monitor-play | filled under | triangle darts further | 21/16 → 27/20 |
| mouse-simple | only the wheel mark moved | glides like `mouse`, wheel ticks | 5/6 → 81/48 |
| network, tree-view | nodes swelled by half a pixel | same order, larger swell | 14–15/12 → 21/18 |
| option | filled under | bar drops to the lower rail, the rail gives a little | 24/17 → 29/21 |
| tabs | filled moved one tab only | all three rise in turn in both drawings | 34/16 → 26/19 |
| upload | not a mirror of download; a 0.38 px dip | exact mirror of download | 26/27 → 59/48 |
| desktop, laptop | each carried a clause that moves nothing | clause removed, motion unchanged | same |
| wifi-high, -medium | fill timed by hand | `pour out on 2`, same timing, follows the waves | same |
| wifi-low | arc dimmed slightly | dims and swells a little more | 9/50 → 9/50 |

`@bold` lines changed with their regular line: circuitry, dots-three-circle, dots-three-circle-vertical, hard-drives.

## Still weak

| Icon | Why |
|---|---|
| cell-signal-none (2), cell-signal-low (5), cell-signal-medium (9), wifi-none (5), wifi-low (9), dot (4), dots-three and -vertical (11), all outline | The outline has too little ink to pass: 3, 11, 25, 4, 17, 4 and 11 pixels at 24 px (`judge-img/ink.mjs`). A motion can change at most about twice its ink. Their filled drawings pass. |
| dot-outline filled (17) | 22 pixels of ink; one under the line after a 45% swell. I would not swell it more. |
| check, checks outline | `flow` opens a gap that swallows most of the tick for about three frames (24–40%). The guide asks for `flow` here. |
| every `-slash` | The strike itself is still nearly invisible; the body's answer carries it. |
| batteries | The body recoils toward the closed end, against the fill, because the cap sits on the box edge and any move the other way leaves the box. |
| device-rotate (142/145), spinner-ball (117/144), mouse (150/120) | Close to the 150 limit. The first two turn because turning is what they mean; mouse I left alone. |
| gauge, speedometer | The needle falls before it climbs. It rests high, so it has nowhere else to go. |
| toggle-left, toggle-right | The knob travels 28 of 96 toward the other side before it comes home. |
| command | Calmer, but flexing loops say "knot" more than "key". |
| list-star, list-heart, link-simple-horizontal | During `select` the outline symbol is larger than the filled one and overhangs the tile until the fill reaches it. This is in the drawings. |
| cloud-x, monitor-arrow-up, toggle knob | Each keeps one secondary clause under a pixel. The icon as a whole passes, so I left them. |

## Faults in the tools and the guide

- **`scan.mjs` asks for 18 pixels from drawings that do not have them.** `cell-signal-none: line 0 dip -90 @bottom 0-62 ; line 0 shake 12,0 36-90 ; ...` has 3 pixels of ink in outline and will be listed forever. The limit should scale with ink.
- **`scan.mjs` measures ink outside the box but does not print it.** `battery-full: ... ; all slide 7,0 38-90` pushes the cap 7 units out (2.2% of the ink) and the summary says nothing; `check.mjs` also gives 0 remarks. I caught it only in a larger render.
- **`check.mjs` does not compare upload with download.** `upload: 3 pop 40 0-46 ; 1,2 jab 0,-20 14-82 ; 0 dip 5 @128,208 14-60 ; pour up through on 2` passed beside `download: 1,2 jab 0,20 0-68 ; 0,3 slide 0,8 28-84 ; 3 pop 40 42-90 ; pour down through on 1`.
- **The compiler accepts a clause that cannot move anything.** `desktop: ... ; 3 pinch 26 @128,200 0-72` pinches a vertical stroke about its own axis.
- **The guide does not say that a line sliding along itself shows nothing.** `cloud-slash: all shake 5,0 0-56 ; 0 jab 11,12 20-82` scored 10/8; rows in `list-heart: 0/1/2 slide 9,0 0-64` likewise.
- **The guide's typical sizes are too small for small parts at 24 px.** `laptop: ... ; 1 squash 5 @128,208 44-86` moves 0.15 px; `hard-drive: all shake 0,3 0-80` moves 0.28 px. Both are inside "squash 5 to 9" and the daily-use limits.
- **`strip.mjs` frames are 44 px**, too small to tell a tear from a clipped cap. I used `judge-img/zoom.mjs` (same player calls, 84 px and up).
- **`check.mjs` shared-recipe rule is right but late:** it was the only thing that told me three `-slash` icons had ended up identical.

The reviser's four tool faults (needle fragments, wedge tears, wifi hairlines, quarter-turn spinner with uneven fades) I did not re-test; I kept their workarounds. The spinner now turns without fades, which the interrupt check accepts.

## Same faults in other families

Counted with `scan.mjs` while others were still editing, so these will have moved. I did not touch these files.

| File | Under 18, outline/filled | Over 150, outline/filled |
|---|---|---|
| brand | 14/19 | 3/3 |
| commerce | 15/18 | 16/10 |
| finance | 12/24 | 0/0 |
| people | 7/15 | 3/0 |
| weather | 6/6 | 3/3 |
| map | 5/8 | 6/1 |
| design | 2/6 | 5/9 |
| games | 0/2 | 19/12 |
| health | 1/2 | 1/2 |
| education | 0/1 | 2/1 |
| development | 1/1 | 0/0 |
| security | 1/0 | 0/0 |
| time | 0/0 | 1/2 |
| arrows | 0/0 | 1/1 |
| communication | 0/0 | 0/1 |
| media, office | 0/0 | 0/0 |

The along-itself slash strike (`jab 11,12`) also appears once in `security.txt`.

## Ship?

Yes. Every icon now answers a passing pointer at 24 px except eight outlines that have almost no ink, nothing lurches, nothing leaves its box, and all checks are clean. Before it ships I would want one person to watch the batteries and the three knocked `-slash` icons move live, since those are new ideas judged only from stills.
