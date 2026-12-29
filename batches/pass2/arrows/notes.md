# arrows: pass 2 notes

File: `src/scores/arrows.txt`, 121 icons. The scores as I found them are in `arrows-before.txt`.

## Counts

| | Icons |
|---|---|
| Looked at (sheet, select, unselect, outline, filled) | 121 |
| Given a `pour` | 121 |
| Motion rewritten (new idea, verb or direction) | 57 |
| Same idea, adjusted (line and fill merged, clauses trimmed, retimed) | 35 |
| Kept as it was, `pour` added | 29 |

Pours: 98 straight with `through`, 18 `out` or `in` with `through`, 3 `sweep`, 2 `unsweep`. Every pour is timed with `on <clause>`, none with a hand-written time.

No `@bold`, `@light` or `@thin` lines are left. The two that existed (`arrow-fat-lines-left@bold`, `arrow-fat-lines-up@bold`) only worked around the blink I removed; bold now passes and reads right with the regular line (`sheet-bold-fatlines.png`).

## Checks

| Check | Result |
|---|---|
| `node tools/check.mjs src/scores/arrows.txt` | 121 icons, 0 remarks |
| `--weight=bold` | 0 remarks |
| `--weight=light` | 0 remarks |
| `--weight=thin` | 0 remarks |
| `node tools/interrupt-check.mjs src/scores/arrows.txt` | 4,840 interruptions, 0 over 2% (largest 1.7%, `arrows-counter-clockwise`) |

Before I started, regular had 5 remarks: the six `arrow-u-*` were not mirrors of each other.

## The plan for the family

One verb for everything that points: `jab` in the pointing direction, the fill entering at the tail and complete as the jab lands, leaving through the tip on the way back. Each group then shows what is different about it.

| Group | What it adds to the jab |
|---|---|
| Straight (8) | the whole arrow swells from its tip as it lands |
| Bend (8), U (8) | swings round its own bend first (tilt at the tail, in the turning direction) |
| Arc (2) | a rotary dart round the centre of its arc |
| Elbow (10) | goes down its first leg, holds, darts along the second |
| Fat (4) | crouches against its tail, then darts |
| Fat with lines (8) | the lines trail behind, the nearer one sooner and further |
| Against a line (8) | cardinal: the tip strikes the bar and the bar gives way. Diagonal: the bar recoils as the arrow leaves it |
| In a circle or square (16) | the tile follows the arrow a moment later; the fill crosses the whole tile the arrow's way |
| Square in, out (2) | in: the box is pushed. Out: the box recoils |
| Turning (5) | turns, the sweep following the same way round |
| Apart, together (14) | each arrow its own way, fill `out` or `in` |
| Two-headed (2) | squeezes, then stretches along its axis |
| Double carets (8) | plain: two darts, the second larger. In a circle: rear chevron, then front, the fill passing the same way |

## Rewritten motions

| Icons | Was | Now | Why |
|---|---|---|---|
| `arrow-arc-left`, `-right` | tilt 22, head pop on the line only | `strike 18` round the arc's centre, whole arrow swells | tilt was over the cap of 18 and had no wind-up; line and fill were apart |
| `arrow-bend-double-up-left`, `-right` | 5 clauses, two pops | jab, tilt, the front chevron darts on ahead | 3 clauses; the second dart is the "double" and the fill lands on it |
| `arrow-elbow-*` (10) | slide out and back, then jab; `-left`, `-right` also squashed | slide holds while the jab darts | the old path was a small loop; now it traces the L. Squash of a line removed |
| `arrow-fat-line-*` (4) | bar blinked to 45% | bar follows the arrow | blink is for light and signal only |
| `arrow-fat-lines-*` (4) | lines blinked in turn, then slid | lines trail, nearer one first | same reason; trailing is what the lines are |
| `arrow-square-*-left`, `-right` diagonals (4) | tile shrank 5% into the corner | tile follows, as the cardinal ones | one verb for all eight squares |
| `arrow-square-in` | box popped 8 | box is pushed 5 the arrow's way | a wall should not stretch; mirrors `-out` |
| `arrow-square-out` | line jabbed 22, fill 20; head pop on the line only | one jab of 20 for both | line and fill were apart |
| `arrow-u-down-left`, `-left-down`, `-right-down` | three different recipes | the mirror of their twins | checker remark; drift |
| `arrows-horizontal`, `-vertical` | heads slid 30 inward, shaft shrank | squeeze 6, then stretch 14 | it said the opposite of where the heads point |
| `arrows-in`, `arrows-out` | jab 10 and jab 28, different times | jab 9 and 18, same times | out flew past its own frame; in met in a blob |
| `arrows-in-cardinal`, `-out-cardinal` | slide 19 against jab 16, different times | jab 11 and 14, pair after pair, same times | one verb for in and out; heads no longer collide |
| `arrows-in-line-*`, `arrows-out-line-*` (4) | in: line shrank 24%. Out: 5 clauses, arrows went in 17 before going out 9 | arrows jab 11; the line grows 10% when squeezed, shortens 10% when released | the out pair said "in" first; the line now reacts the way a squeezed thing does |
| `arrows-in-simple`, `-out-simple` | in: slid 21 apart, then 6 together. Out: jab 32 | jab 7 in, jab 20 out | in said "out" for half its time |
| `arrows-merge`, `arrows-split` | line and fill had unrelated clauses (flow, 6 clauses in split) | merge: narrows, then darts down. Split: darts down, then widens | one story for both drawings; the dashed flow read as broken lines |
| `caret-double-*` (4) | line: front jab, rear slide, pop. Fill: two jabs | two darts of the pair, 10 then 18 | line and fill tore at the crossing; this is the opus line, calmer |
| `caret-circle-double-*` (4) | front chevron first, tile slide and pop | rear chevron first, then front, tile follows | the wave now runs the way the fill runs; 3 clauses |
| `caret-up-down` | two jabs and two pops | two jabs | 4 clauses to 2; the pops added nothing |
| `recycle` | turn, then pop until 100% | turn | still moving at the end |
| `vector-two`, `-three` | head pops of 36 from beside the tip | pops of 24 from the tip, closer together, fill out from the origin | pivot was off the tip; calmer |

Adjusted without a new idea: the 8 straight arrows, 8 bends and 5 remaining U arrows (head pop on the line only became one swell of the whole arrow from the tip, the same for line and fill); `arrow-clockwise`, `-counter-clockwise` (the end pop now ends at 90%); `arrows-clockwise`, `-counter-clockwise` (turn ends at 88%); `arrows-down-up`, `-left-right` (32 to 26, same times for both); `arrow-line-up`, `-down`, `-left`, `-right` (same motion in 3 clauses instead of 4); `caret-line-*` (bar pop removed).

Kept, pour only: `arrow-circle-*` (8), `arrow-fat-up`, `-down`, `-left`, `-right`, `arrow-line-*` diagonals (4), `arrow-square-up`, `-down`, `-left`, `-right`, `caret-up`, `-down`, `-left`, `-right`, `caret-circle-up`, `-down`, `-left`, `-right`, `caret-circle-up-down`.

## Decisions that are not in the table of routes

- Arc arrows take the way of the head (`down-left`, `down-right`), not a sweep. The head is a corner head like `arrow-down-left`; a sweep edge would cross it the same way but could not be timed on the dart.
- `arrow-elbow-left` and `-right` (the V shapes) pour `left` and `right`: the diagonal of a leg going down-left and a leg going up-left.
- `arrows-in-line-*` and `arrows-out-line-*` pour `in` and `out`, since the two arrows meet at or leave the line in the middle.
- `vector-two` and `-three` pour `out` from the origin of the axes.

## Still weak

| Icon | Why |
|---|---|
| `arrows-in-simple` | The heads are 29 units apart, so each can travel only 7 before they touch. The move is small. |
| `arrows-in-cardinal` | At the peak the four heads crowd the middle for one frame at small sizes. Less than 11 hardly reads. |
| `arrows-merge`, `arrows-split` | The branches and the stem are one part, so merging is a narrowing of the whole icon. Suggested, not shown. |
| `arrows-horizontal`, `arrows-vertical` | The stretch is of the whole icon, so the heads grow 14% longer with it. Rigid heads on a growing shaft would be better; see tool fault 1. |
| `vector-two`, `vector-three` | Head pops in order. The axes cannot grow because the shafts are one part. |
| `recycle` | One plain turn. Right for the meaning, but nothing more. |

## Tool faults

Seen in the filled drawing at 130 to 300 px with `zoom.mjs` (a copy of `batches/pass2/fable/zoom.mjs` with a `--weight` option). `tools/check.mjs` reports none of them.

1. Pieces of a solid head stay behind when the head moves away from the ink line it sits on. `arrows-horizontal: 0 slide -16,0 0-80 ; 1 slide 16,0 0-80 ; 2 pinch -15 0-80` leaves four black specks beside the shaft where the head bases were (filled, at 30%).
2. The same with a caret against a bar. `caret-line-right: 0 jab 26,0 0-72 ; 1 slide 8,0 28-76` leaves a hairline at the resting place of the triangle's base. `all jab 26,0 0-72 ; 1 jab -26,0 0-72` is clean, so the four `caret-line-*` use that form (`caret-line-check.png`).
3. A pop of a fused head alone shows its cut. `arrow-right: all jab 26,0 0-78 ; 1 pop 14 @216,128 28-85` has notches at the base corners of the head. `arrow-square-out: 0,1 jab 20,-20 0-76 ; 0 pop 12 @216,40 28-82` shows white cut lines across the head. This is why the arrows swell as a whole.
4. `tools/interrupt-check.mjs` prints its summary (`121 icons, 4840 interruptions, over 2%: 0`) as the first line, before the list, not at the end.
5. `tools/strip.mjs --fine` frames are 54 px. Faults 1 to 3 cannot be seen at that size.

## Not judged

Stills only: I did not see speed, the bounce, or hover on a real toolbar. Chromium only. The strips are 58 to 300 px; nothing at 16 to 24 px. Bold, light and thin went through the checker; by eye I looked only at bold for the four `arrow-fat-lines-*`.

## Images

| File | Shows |
|---|---|
| `sheet-1.png` to `sheet-4.png` | part numbers and the filled drawing, all 121 |
| `before-sel-1.png` to `-4.png` | outline to filled, as found |
| `sel-1.png` to `sel-6.png` | outline to filled, now |
| `un-1.png` to `un-6.png` | the way back, now |
| `out-1.png` to `out-3.png`, `fil-1.png` to `fil-3.png` | hover in each look, now |
| `sheet-bold-fatlines.png` | bold parts of the four `arrow-fat-lines-*` |
| `caret-line-check.png` | `caret-line-*` outline to filled after fault 2 |
