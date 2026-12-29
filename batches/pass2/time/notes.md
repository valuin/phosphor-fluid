# time: pass 2 notes

File: `src/scores/time.txt`. Original kept as `before.txt` in this folder.

## Counts

| | |
|---|---|
| Looked at (select, unselect; outline and filled where the drawings differ) | 28 of 28 |
| Given a `pour` | 28 |
| Motion rewritten (clauses added, removed or replaced) | 17 |
| Amounts changed only | 2 (calendar-blank, calendar-heart) |
| Motion kept, pour and end times only | 9 |

Checks: `check.mjs` 0 remarks in regular, bold, light and thin. `interrupt-check.mjs` 0 over 2% (the original file had 20, all from the two hourglass flips).

## Decisions on the fill

- **Calendars: `pour down`, early.** A calendar page hangs from its binding, so the page drops from the header line, then the mark (check, dot, plus, x, star, digits) acts on it. The guide's table has no calendar row; I took "opens on a hinge" and "tile first, then the symbol". calendar-heart lands on the second, larger beat; calendar-minus lands as the whole calendar sinks.
- **Clocks, timer, watch: `sweep` at the axis, on the turn.** clock-counter-clockwise and clock-countdown use `unsweep`.
- **Hourglasses: `down wet`.** The two plain ones after the flip (30-86); the six states on the level moving.
- **alarm: `out @128,136`** on the ringing. The only one not from the table: a ringing alarm radiates, and a sweep would tell a second story beside the rattle.

## Rewritten motions

| Icon | Was | Now | Why |
|---|---|---|---|
| alarm | hop, swing, bells, squash to 100% | same without the squash, ends at 90% | hard object, five clauses |
| calendar-blank | whole icon dips 54% | dips 22% | it shrank to a strip (opus 9) |
| calendar-dot, calendar-dots | dots pop and blink | pop only | blink is for light and signal |
| calendar-heart | large beat, small beat | small beat, large beat, fill on the large | two beats: the larger comes second |
| calendar-plus | rings, turn, pop, squash | no squash | three clauses |
| calendar-star | rings lift and whole icon lifts | rings lift only | two lifts said the same thing |
| calendar-x | rings, draw, pop, shake | no pop | three clauses; the shake is the "no" |
| clock-clockwise, clock-counter-clockwise | arrow and hands turn at two speeds | one turn, mirrored | fable 10: two speeds; now a true mirror pair |
| clock-user | hands turn; user slides, outline only | hands turn; head pops in both drawings | line and fill moved differently |
| hourglass, hourglass-simple | turn, then slide | slide, then turn | see tool fault 1 |
| hourglass-high, -simple-high | tilt; level sinks; filled: whole icon turns 360 | glass tips 8 degrees, level sinks and narrows | sand was glued in place during a full turn (fable 9) |
| hourglass-medium, -simple-medium | stream flows (outline), stretches twice (filled) | stream lengthens once, level sinks and narrows | one clause set for both drawings |
| hourglass-low, -simple-low | level rises, shake, swing to 100% | glass tips, level rises and narrows | one verb for the three states: the sand level moves the way sand goes |

## Still weak

- **hourglass-high, -low (filled):** the level is a thin white line in a solid shape, so the sand barely shows moving; the 8 degree tip carries the icon.
- **clock-afternoon:** the hand ticks twice by 30 degrees while the fill sweeps a full circle from 12. Two rhythms. A sweep cannot start at the hand.
- **clock-clockwise, clock-counter-clockwise:** the filled drawing only adds the arrowhead, so the sweep is almost invisible; what remains is a rigid whole-icon turn.
- **calendar-blank:** nothing on the page to act, so it is only a mild flip and swing.
- **alarm:** four clauses (the two bells need one each).

## Tool faults

1. **Clause order changes the picture, and the guide does not say so.** `hourglass: all turn 180 @128,128 0-82 ; all slide 0,-12 0-58` moves the slide in the turned frame, and an interruption flips it: `interrupt-check` reports `148.3% hourglass outline>fill>outline at 4/24` (original file: `153.9% hourglass-simple outline>fill>outline at 4/24`). Each clause alone gives 0%. Writing the slide first fixes it. Cause: `paint` in `src/player.js` joins transforms in clause order (`all += x`), and `begin` wraps a turn's leftover to the nearest end (`v - lap * Math.round(v / lap)`), which for a turn of 180 reverses every later clause.
2. **`check.mjs` did not report that fault.** It printed `28 icons performed in regular, chromium, 0 remarks` on the original file although its header says it looks for jumps when interrupted.
3. **`flow` does nothing on the filled drawing.** `hourglass-medium: 2 flow 1 0-90 ; ...` gives `filled version hardly moves (2.0, want 7+)`, `hourglass-simple-medium` gives `0.0`, though the sheet lists the stream as an ink line. The guide says cut-outs can draw; it does not say flow is outline only.

## Images

`before-select.png`, `before-unselect.png`: the original. `final-select.png`, `final-unselect.png`: now. `v2-hg*.png`: hourglass states in select, outline and filled. `sheet.png`: part numbers.
