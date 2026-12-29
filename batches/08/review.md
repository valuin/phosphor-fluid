# Batch 08 review

Reviewed 122 icons in ten-frame outline and filled strips, 40 or 41 at a time. Most icons with overlapping parts were also inspected at 100 px. All 30 changed icons were rendered again, in the regular and filled drawings; all but `mouse-middle-click` (outline unchanged) were also seen in bold.

| Drawing | Keep | Rewrite |
| --- | ---: | ---: |
| Outline | 99 | 23 |
| Filled | 92 | 30 |

`tools/check.mjs`: regular 0 remarks, bold 0 remarks.

## Rewritten icons

| Icon | Outline | Filled | Reason |
| --- | --- | --- | --- |
| `mailbox` | keep | rewrite | Flag never moved; it now drops into the box |
| `map-pin-area` | rewrite | rewrite | Ring blurred in filled when it grew past full size |
| `map-pin-line` | keep | rewrite | Pin tore at the ground line; now stamps down with it |
| `map-pin-simple-line` | keep | rewrite | Stem tore at the ground line; smaller lean |
| `medal` | rewrite | rewrite | Ribbon cut into the ring; now swings on the ring's centre, same in both |
| `medal-military` | keep | rewrite | Ragged joint at 31 degrees; now 16 |
| `messenger-logo` | rewrite | rewrite | Bolt ran into the bubble wall |
| `microsoft-outlook-logo` | rewrite | rewrite | Plain hop of the whole mark; envelope flap draws, filled O glances aside |
| `microsoft-powerpoint-logo` | keep | rewrite | P broke into fragments; now lifts whole |
| `money` | rewrite | rewrite | Generic float; the note now turns over |
| `monitor` | rewrite | rewrite | Case collapsed to a line; now swivels over its foot |
| `mosque` | rewrite | rewrite | Whole building squashed; now only the side wings rise |
| `mountains` | rewrite | rewrite | Sun touched the summit |
| `mouse-middle-click` | keep | rewrite | Shrinking wheel left stepped stubs |
| `music-notes-minus` | rewrite | rewrite | Head shrank off its stem; both now shrink together |
| `network-slash` | rewrite | rewrite | Fading showed overlaps; slash cuts, severed branch drifts off |
| `not-equals` | keep | rewrite | Crossed cut-outs left chips; whole sign shakes "no" |
| `not-member-of` | rewrite | rewrite | Faint slash and chips; slash redraws, filled sign strikes |
| `not-subset-of` | rewrite | rewrite | Same; moves left |
| `not-superset-of` | rewrite | rewrite | Same; moves right |
| `notepad` | rewrite | rewrite | Binding rings faded for no reason; pad hangs and swings |
| `number-circle-one` | rewrite | rewrite | Digit crushed; one hop, as two hops twice and three three times |
| `number-one` | rewrite | rewrite | Same |
| `number-square-one` | rewrite | rewrite | Same |
| `number-seven` | rewrite | rewrite | Digit ran into the filled tile's edge |
| `ny-times-logo` | rewrite | rewrite | Only a dot moved, too faint; flourish draws, filled dot leaps |
| `office-chair` | rewrite | rewrite | Back tipped into the seat; the chair now spins on its base |
| `option` | rewrite | rewrite | Symbol flattened; only the short bar drops now |
| `orange` | rewrite | rewrite | Leaf and stem pulled apart at the joint |
| `package` | rewrite | rewrite | Tape only faded; it now draws on, and the box lands without the tilt |

## The writer's claims about filled drawings, tested

| Icon | Result |
| --- | --- |
| `mailbox` | Partly true. The white stem stays put, so the flag cannot hinge, but it can slide down. |
| `numpad` | True. Keys 4 and 7 do not respond and the other keys cut the bezel. Presses on the plate stay. |
| `mosque` | The dome seam cannot be shown, but the side wings move cleanly. |
| `monitor` | True, there is no separate screen. A swivel avoids needing one. |
| `note-blank` | True. Moving the fold leaves a second outline of it. |
| `microsoft-teams-logo` | True. Moving the second person tears the filled bodies. |
| `microsoft-powerpoint-logo` | True. Tilting the divider leaves a second spoke. |
| `office-chair` | The back and seat move cleanly when they turn together. |
| `notches` | True. Moving the lines separately shreds the triangle. |

## Still weak

- `numpad` filled: the whole plate gives instead of single keys.
- `note-blank` filled: only the page lifts, the fold stays rigid.
- `notion-logo`: a plain tilt. Its strokes and serifs tear when moved separately.
- `microsoft-teams-logo`: the T has little room to travel.
- `notches` filled: a triangle sliding, with no window corner to explain it.
- `not-equals`, `not-subset-of`, `not-superset-of` filled: the slash cannot redraw, so the refusal is only a sideways move.
- `mailbox` filled: the flag drops but its white stem stays.
- `microscope`, `microphone-slash`, `map-pin-simple-line`, `medal-military`, `mouse-middle-click` filled: small nicks at the joint, visible at 100 px.
- `number-five`, `number-circle-five`, `number-square-five`, `number-two`: the digit is gone for a moment while it redraws.

## Tool faults

- `oven: 1/2/3 blink 91 0-64` and `fill 1/2/3 pop 70 0-64`: the sheet says these lamps move on their own, but nothing changes in the filled drawing.
- `numpad: fill 4 pop 60 0-42` and `fill 4 slide 30,0 0-60`: same, for key 4 (and 7). Moving key 0 moves a disc of the plate at the outline's position, not the filled key.
- `microsoft-outlook-logo: 5/4 draw 0-95`, `microsoft-powerpoint-logo: fill 2 draw 0-90`, `package: 3 draw 0-90`: listed as solid or ink line, but drawing them shows nothing in filled.
- `microsoft-powerpoint-logo: 2 tilt -34 @152,128 0-87`: the filled spoke moves and also stays behind.
- `not-equals: 2 draw 0-88`: chips are left in the filled bars, yet `tools/specks.mjs` reports 0 torn icons.
- `map-pin-area: 2 pop 10 @128,184 35-94`: the filled ring and pin render blurred while the ring is above full size.
