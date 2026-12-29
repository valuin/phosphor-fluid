# finance: pass 2 notes

File: `src/scores/finance.txt`. Original kept as `before.txt` in this folder.

## Counts

| | |
|---|---|
| Looked at (select and unselect; filled large where the speck tool saw trouble) | 83 of 83 |
| Given a `pour` | 81 |
| No pour, by decision | 2: bank (building), calculator (rigid object) |
| Motion rewritten (clauses added, removed or replaced) | 65 |
| Amounts or times changed only | 16 |
| Motion kept, pour only | 2: percent, plus |

Checks, all run on the final file:

- `check.mjs`: 0 remarks in regular, bold, light and thin.
- `interrupt-check.mjs`: 83 icons, 3320 interruptions, over 2%: 0. The original had 2.6% on math-operations.
- `scan.mjs` at 24 px: nothing under 18, nothing over 150, outline and filled.
- `specks.mjs` filled: 1 (infinity, also in the original; see tool faults). The original had 6.

Weight lines: `calculator@bold` added (bold has four keys and a display line where regular has more parts; the regular line did not fit).

## Routes by group

| Group | pour |
|---|---|
| maths signs, digits, relations, set signs, percent, pi, sigma, radical, function, tilde, infinity, table of signs | `right 0-36`: the tile lands first, then the sign acts on it |
| less-than, less-than-or-equal, subset-of, subset-proper-of | `left 0-36`: mirrors of their partners |
| number-circle-*, plus-circle, empty | `out @128,128 0-36` |
| minus-circle, x-circle | `in @128,128 0-36`: taking away closes in |
| chart-bar / chart-bar-horizontal | `up` / `right` 26-66: a level, it rises as the bars come back |
| chart-pie, chart-donut, chart-pie-slice, chart-polar | `sweep @128,128` |
| chart-line-up, trend-up / chart-line-down, trend-down | `up-right through` / `down-right through`, on the dart |
| chart-line, chart-scatter | `right 0-36`: read left to right |
| graph | `out` from the hub, on the hub's pop |
| table | `down 4-50`: rows fill from the header |

## One verb per digit

The plain, circled and squared digit share a move, so 30 icons tell ten stories: 0 rolls, 1 crouches and hops, 2 hops twice, 3 hops three times, 4 leans and stamps, 5 gives a high five, 6 rolls on its bowl, 7 kicks from its corner, 8 swells loop by loop, 9 swings from its top.

## Rewritten motions

| Icon | Now | Why |
|---|---|---|
| approximate-equals | `1 slide 12,0 0-68 ; 0 slide -12,0 0-68 ; 0,1 swing 6 @128,128 20-90 ; pour right 0-36` | the two waves slide past each other and rock, ends by 90% |
| bank | `0 slide 0,-14 0-58 ; all squash 4 @128,216 42-88` | columns shrank one by one and it ran to 100%; filled is one mass with slot cut-outs (a white band appeared). Roof lifts, the building settles |
| calculator | `2/3/4/7 pop 55 0-66 ; all slide 0,-8 44-90` | keys and display blinked (not lights), 5 clauses; four keys are pressed in turn, the body answers |
| chart-bar-horizontal | `all pinch 40 @48,128 0-80 ; pour right 26-66` | collapsed (54); sinks to 40 and rises with the fill, the mirror of chart-bar |
| chart-donut | `all tilt 16 @128,128 0-72 ; all pop 7 @128,128 30-86 ; pour sweep @128,128 4-56` | whole icon spun 360; a nudge of 16 to 18 degrees with a sweep fill |
| chart-line | `1 draw -1 0-78 ; pour right 0-36` | line is drawn from its far end with the tile already there |
| chart-line-down | `line 0,1 jab 14,14 0-78 ; fill 0,1,2 jab 14,14 0-78 ; pour down-right through on 1` | up dived before it rose and the two were not mirrors; both dart along their own way, fill follows through |
| chart-line-up | `line 1,2 jab 14,-14 0-78 ; fill 0,1,2 jab 14,-14 0-78 ; pour up-right through on 1` | up dived before it rose and the two were not mirrors; both dart along their own way, fill follows through |
| chart-pie | `all tilt 18 @128,128 0-72 ; pour sweep @128,128 4-56` | whole icon spun 360; a nudge of 16 to 18 degrees with a sweep fill |
| chart-polar | `line 2,3 turn 90 @128,128 0-80 ; fill all turn 90 @128,128 0-80 ; line 1 pop 16 @128,128 10-72 ; pour sweep @128,128 on 1` | cross-hairs turn 90 in both drawings, ring pops |
| chart-scatter | `3/2/1/4/6/5 pop 60 0-88 ; all slide 0,-10 20-84 ; pour right 0-36` | filled jabbed two ways while the outline popped dots; dots pop in reading order in both, plot answers |
| empty | `1 draw 0-66 ; 0 pop -8 @128,128 30-86 ; pour out @128,128 0-36` | slash tilted 42; slash is drawn, the ring closes in a little |
| function | `line 1 flow 1 0-78 ; fill 1 draw 4-78 ; 0 swing 16 @128,128 30-90 ; pour right 0-36` | both strokes were drawn (the sign vanished); a gap runs along the curve, filled writes it on the tile, the bar swings |
| graph | `0 pop 24 0-50 ; 1/2/3/4 pop 26 12-90 ; pour out @128,128 on 1` | 5 clauses; hub pops, then the four nodes in turn, fill grows out from the hub |
| greater-than | `0 jab 18,0 0-76 ; 0 dip -14 @216,128 0-66 ; pour right 0-36` | the pairs were not mirrors (jab 24 against 16, one pinched 72); each darts the way it points and narrows, the bar follows |
| greater-than-or-equal | `0 jab 20,0 0-72 ; 0 dip -14 @208,104 0-64 ; 1 slide 14,0 22-86 ; pour right 0-36` | the pairs were not mirrors (jab 24 against 16, one pinched 72); each darts the way it points and narrows, the bar follows |
| infinity | `0 flow 1 0-88 ; pour right 0-36` | a gap runs once round the loop, ends by 88% |
| intersection | `0 pinch 24 @128,48 0-74 ; pour right 0-36` | the cup squeezes: union opens upward, intersection downward |
| less-than-or-equal | `0 jab -20,0 0-72 ; 0 dip -14 @48,104 0-64 ; 1 slide -14,0 22-86 ; pour left 0-36` | the pairs were not mirrors (jab 24 against 16, one pinched 72); each darts the way it points and narrows, the bar follows |
| math-operations | `0 pinch 38 @72,72 0-58 ; 5,6 pop -40 @184,72 10-68 ; 1,2 pop 40 @72,184 22-80 ; 3,4 dip 40 @184,184 32-90 ; pour right 0-36` | two quarter turns on small signs jumped 2.6% when interrupted, pinch 67; each sign makes its own small move in reading order |
| member-of | `1 pinch 38 @48,128 0-70 ; 0 pop 12 @48,128 26-86 ; pour right 0-36` | bar collapsed (70 to 74); pinch 38, the set-wide minus |
| minus | `0 pinch 38 @128,128 0-72 ; line 0 jab 0,10 16-80 ; fill all pop -6 @128,128 16-80 ; pour right 0-36` | bar collapsed (74); pinch 38 and a small drop, filled presses the tile in so it shows at 24 px |
| minus-circle | `0 pinch 38 @128,128 0-72 ; 1 pop -6 @128,128 16-78 ; pour in @128,128 0-36` | bar collapsed (70 to 74); pinch 38, the set-wide minus |
| minus-square | `1 pinch 38 @128,128 0-72 ; 0 pop -5 @128,128 16-78 ; pour right 0-36` | bar collapsed (70 to 74); pinch 38, the set-wide minus |
| not-equals | `line 2 draw 0-62 ; all shake 8,0 30-86 ; pour right 0-36` | bars slid apart or pinched 64 while filled shook 22; one idea for the four: the slash is drawn, then a firm shake |
| not-member-of | `line 0 draw 0-62 ; all shake 8,0 30-86 ; pour right 0-36` | bars slid apart or pinched 64 while filled shook 22; one idea for the four: the slash is drawn, then a firm shake |
| not-subset-of | `line 0 draw 0-62 ; all shake 8,0 30-86 ; pour right 0-36` | bars slid apart or pinched 64 while filled shook 22; one idea for the four: the slash is drawn, then a firm shake |
| not-superset-of | `line 1 draw 0-62 ; all shake 8,0 30-86 ; pour right 0-36` | bars slid apart or pinched 64 while filled shook 22; one idea for the four: the slash is drawn, then a firm shake |
| number-circle-eight | `1 pop 26 @128,124 0-56 ; 2 pop 26 @128,124 24-84 ; pour out @128,128 0-36` | the two loops swell in turn |
| number-circle-five | `1 strike 16 @132,176 0-84 ; 1 pop 8 @132,176 36-84 ; pour out @128,128 0-36` | the digit was drawn (blank tile in filled); a high five: strike and pop |
| number-circle-four | `1 lean -15 @144,176 0-88 ; 1 jab 0,10 20-84 ; pour out @128,128 0-36` | leans back and stamps |
| number-circle-one | `1 dip 24 @132,176 0-36 ; 1 slide 0,-24 20-90 ; 1 tilt 14 @132,176 26-90 ; pour out @128,128 0-36` | crouch, hop, tip of the hat; same in all three, ends by 90% |
| number-circle-three | `1 jab 0,-10 0-34 ; 1 jab 0,-10 28-62 ; 1 jab 0,-13 56-90 ; pour out @128,128 0-36` | hops three times |
| number-circle-zero | `1 turn 180 @128,128 0-86 ; 1 pop -12 @128,128 0-76 ; pour out @128,128 0-36` | collapsed (46, 61); a half roll that narrows by 12 |
| number-eight | `1 pop 20 @128,120 0-56 ; 0 pop 20 @128,120 24-84 ; pour right 0-36` | the two loops swell in turn |
| number-five | `0 strike 14 @136,208 0-84 ; 0 pop 8 @136,208 36-84 ; pour right 0-36` | the digit was drawn (blank tile in filled); a high five: strike and pop |
| number-one | `0 dip 24 @136,208 0-36 ; 0 slide 0,-26 20-90 ; 0 tilt 10 @136,208 26-90 ; pour right 0-36` | crouch, hop, tip of the hat; same in all three, ends by 90% |
| number-seven | `0 slide 6,0 0-84 ; 0 tilt -22 @168,48 0-84 ; pour right 0-36` | kicks from its corner |
| number-six | `0,1 slide 24,0 0-82 ; 0,1 tilt 30 @128,160 0-82 ; pour right 0-36` | rolled 44 degrees against its slide; rolls on its bowl the way it travels |
| number-square-eight | `1 pop 26 @128,124 0-56 ; 2 pop 26 @128,124 24-84 ; pour right 0-36` | the two loops swell in turn |
| number-square-five | `1 strike 16 @132,176 0-84 ; 1 pop 8 @132,176 36-84 ; pour right 0-36` | the digit was drawn (blank tile in filled); a high five: strike and pop |
| number-square-nine | `1,2 swing 24 @128,80 0-90 ; pour right 0-36` | swings from its top |
| number-square-one | `1 dip 24 @132,176 0-36 ; 1 slide 0,-24 20-90 ; 1 tilt 14 @132,176 26-90 ; pour right 0-36` | crouch, hop, tip of the hat; same in all three, ends by 90% |
| number-square-seven | `1 slide 8,0 0-84 ; 1 tilt -24 @152,88 0-84 ; pour right 0-36` | kicks from its corner |
| number-square-six | `1,2 slide 14,0 0-82 ; 1,2 tilt 30 @128,148 0-82 ; pour right 0-36` | rolled 44 degrees against its slide; rolls on its bowl the way it travels |
| number-square-two | `1 jab 0,-11 0-46 ; 1 jab 0,-15 38-88 ; pour right 0-36` | hops twice, second higher |
| number-square-zero | `0 turn 180 @128,128 0-86 ; 0 pop -12 @128,128 0-76 ; pour right 0-36` | collapsed (46, 61); a half roll that narrows by 12 |
| number-three | `0 jab 0,-14 0-34 ; 0 jab 0,-14 28-62 ; 0 jab 0,-18 56-90 ; pour right 0-36` | hops three times |
| number-two | `0 jab 0,-16 0-46 ; 0 jab 0,-22 38-88 ; pour right 0-36` | hops twice, second higher |
| pi | `all slide 0,-8 0-50 ; 1 swing 12 @88,64 8-90 ; 2 swing -10 @172,64 14-90 ; pour right 0-36` | hops, legs swing apart |
| plus-circle | `1,2 turn 90 @128,128 0-72 ; 1,2 pop 22 @128,128 8-72 ; 0 pop 7 @128,128 30-84 ; pour out @128,128 0-36` | 4 clauses; quarter turn and pop, the frame answers |
| plus-minus | `1,2 tilt 45 @72,72 0-60 ; 1,2 pop 52 @72,72 0-56 ; 3 pinch 38 @184,184 30-88 ; pour right 0-36` | 5 clauses; a quarter turn here jumped 2.5% when interrupted, so the plus rocks 45 and pops, the minus pinches 38 |
| plus-square | `1,2 turn 90 @128,128 0-72 ; 1,2 pop 22 @128,128 8-72 ; 0 pop 6 @128,128 30-84 ; pour right 0-36` | 4 clauses; quarter turn and pop, the frame answers |
| radical | `line 0 flow -1 0-80 ; fill 0 draw -1 4-80 ; 0 pop 8 @128,144 55-92 ; pour right 0-36` | the only stroke was drawn (the sign vanished); a gap runs along it, filled writes it on the tile, then a pop |
| sigma | `line 0 flow 1 0-80 ; fill 0 draw 4-80 ; 0 pop 10 @128,128 55-92 ; pour right 0-36` | the only stroke was drawn (the sign vanished); a gap runs along it, filled writes it on the tile, then a pop |
| subset-of | `1 jab -22,0 0-72 ; 0 slide -12,-8 22-84 ; pour left 0-36` | curve was drawn and the pair differed; the curve darts the way it opens, the bar follows. Mirrors |
| superset-of | `1 jab 22,0 0-72 ; 0 slide 12,-8 22-84 ; pour right 0-36` | curve was drawn and the pair differed; the curve darts the way it opens, the bar follows. Mirrors |
| table | `3 slide 40,0 0-76 ; 2 slide 0,-12 12-86 ; pour down 4-50` | lines were drawn (nothing moves in filled, they are fused); a column is dragged wider, a row answers |
| tilde | `0 tilt -20 @128,128 0-46 ; 0 tilt 20 @128,128 40-90 ; 0 dip -30 @128,128 20-70 ; pour right 0-36` | rocks both ways and flattens once |
| trend-down | `all jab 14,14 0-78 ; all pop 8 @232,192 28-85 ; pour down-right through on 1` | whole icon tilted 32 (up dipped first); darts along its way, head pops at the tip, fill follows through |
| trend-up | `all jab 14,-14 0-78 ; all pop 8 @232,56 28-85 ; pour up-right through on 1` | whole icon tilted 32 (up dipped first); darts along its way, head pops at the tip, fill follows through |
| union | `0 pinch -24 @128,216 0-74 ; pour right 0-36` | the cup squeezes: union opens upward, intersection downward |
| x | `0,1 pop -26 @128,128 0-56 ; 0,1 pop 30 @128,128 44-90 ; pour right 0-36` | strokes were drawn in outline, filled turned 90; closes in to 74% and springs back (36 left only 39% of the ink) |
| x-circle | `0,1 pop -30 @128,128 0-56 ; 0,1 pop 14 @128,128 44-90 ; 2 pop -5 @128,128 8-62 ; pour in @128,128 0-36` | counter-turn; closes in and springs back like x, the frame follows |
| x-square | `1,2 pop -30 @128,128 0-56 ; 1,2 pop 14 @128,128 44-90 ; 0 pop -5 @128,128 8-62 ; pour right 0-36` | counter-turn; closes in and springs back like x, the frame follows |

The 16 with amounts or times only: brought under the caps, ended by 90%, and sized to read between 18 and 150 at 24 px.

## Still weak

| Icon | Why |
|---|---|
| minus | A bar that shortens by 38% changes 7 pixels at 24 px. It now also drops a little, and the filled tile presses in; that is help, not an idea. |
| plus-minus | The plus is small, so it rocks 45 and pops 52 to be seen. A quarter turn (the set-wide plus) jumped when interrupted. |
| bank, calculator | A settle and a key press; nothing about money or sums. |
| table | A column dragged wider is the only thing the fused filled drawing lets move. |
| infinity | Filled: two pinholes (35 and 36 px at 256) where the gap passes the crossing. |
| radical, sigma, function | In filled the tile is empty for a moment while the sign is written (the documented idiom). |

## Tool faults

1. `chart-line-down: 2 slide 4,0 0-78` gives `part of the filled drawing changes the moment it starts (8 pixels, want 5 or fewer)`. Any clause that names one of the three cut-outs does it; `fill 0,1,2 jab 14,14 0-78` does not. The rebuilt filled drawing differs from the official one before anything moves.
2. Mirror check: `chart-line-up: 1 draw -1 0-66 ...` against `chart-line-down: 0 draw 0-66 ...` gives "is not the mirror", although the two strokes only begin at opposite ends.
3. Sheet says parts move on their own where the filled drawing is fused: `chart-bar: 0/2/3 dip 45 @bottom 0-84` leaves hairlines between the bars (specks: holes 1,1,1) and `check.mjs` says nothing; `table: 1/2 draw 0-70 ; 3 draw 26-88` gives `filled version hardly moves (0.0)`.
4. `infinity: 0 flow 1 0-88` gives specks "holes 35,36" at .42 and .47 (the original line did too).
5. `interrupt-check.mjs`: `plus-minus: 1,2 turn 90 @72,72 0-60 ; 1,2 pop 30 @72,72 0-56 ; 3 pinch 38 @184,184 30-88 ; pour right 0-36` read 1.5% on one run and 2.5% on a later run of the same line. The original `math-operations` line read 2.6% (two `turn 90` on small parts).

## Images

`sheet-1..3.png` and `parts.txt` (parts), `before-sel-1..3.png` (original, select), `v1-sel-*`, `v2-*` (drafts), `v3-sel-1..3.png` and `v3-un-1..3.png` (final, select and unselect), `t-filled.png`, `t-outline.png` and `tmp/` (trials). Helpers of mine, not tools: `go.sh`, `set.py`, `why.txt` (the generator is `../commerce/gen.py`).
