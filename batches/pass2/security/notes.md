# security: pass 2

45 icons looked at. `before.txt` holds the old scores, `old-sel-*` shows them. `v2-select-*` and `small-*` (24 px) show the new ones.

| | |
|---|---|
| Given a `pour` | 40 |
| No `pour`, on purpose | 5: warning, warning-circle, -diamond, -octagon, detective (nothing in the picture causes a fill) |
| Motion rewritten | 42 |
| Same clauses, retimed or resized | 3: detective, key, question |
| Left exactly as it was | 0 |
| `@bold` lines | 5, as before |

Checks: 0 remarks in regular, bold, light and thin. Interrupt check: 1,800 interruptions, 0 over 2%.
Size at 24 px: nothing over 150. Under 18: exclamation-mark outline, 13. The whole mark covers only about 21 pixels, so more would mean throwing it across the frame.

## Rewritten motions

| Icons | Now | Why |
|---|---|---|
| lock, -simple, -key, -laminated | shackle lifts and drops, body takes the weight, fill comes down with the click | four different ideas; fill rose |
| the four open locks | shackle swings wider on its leg, fill goes up; opposite of the closed ones | same rise as the closed ones |
| shield family | shield is raised, then its symbol acts; fill goes up with it | tilts, shakes and a whole-shield collapse |
| shield-checkered | raised like the rest, quarters fill from below | shield collapsed to a strip |
| shield-slash | slash strikes along its line | slash was erased |
| seal family | the eight-lobed rim turns a quarter round a still symbol, fill sweeps with it | plain pop, tilt and wobble |
| warnings, shield-warning, seal-warning | stroke stamps down, dot answers, sign swells once | four different ideas for one sign |
| exclamation-mark, question-mark, info, question | tile early, then stroke and dot; the body answers | too small to see at 24 px |
| prohibit, prohibit-inset | the bar wags "no", fill from the middle | bar was erased; whole-icon shake |
| fallout-shelter, radioactive, biohazard | blades turn a little and spread from the centre, fill from there | blinking twice; full turn of a three-part sign |
| fingerprint, -simple | finger presses, ridges light from the middle, fill passes down like a scanner | flowing gaps broke up the print |
| keyhole | keyhole turns as with a key | several small pops |
| password | two characters typed, then the caret blinks; fill runs the way of typing | caret first, stars turned |
| siren | light sweeps, rays in turn, dome fills from the lamp | three rounds of blinking |
| vault | dial turns, fill sweeps with its handle | fill rose like water |
| wall | courses shift into place, wall grows with the fill | filled wall hopped and shook |
| security-camera | looks one way, then the other | looked once |
| fire-extinguisher | lever pressed, bottle fills | three moves of the whole |

## Still weak

- exclamation-mark: very little ink; the dark band beside its stroke looks like a T for one frame.
- shield-check, seal-check: the check is gone for a moment before it is written.
- biohazard: a quiet swell, hardly more.
- fingerprint-simple: the filled ridges cannot act one by one, so the filled look only presses and swells.
- detective: hat and glasses act, but the fill has no cause of its own.

## Tool faults

- `seal-percent: 0 turn 90 0-60 ; 1/2 pop 34 12-88` ends on the wrong filled drawing (8%, a dumbbell in place of the percent sign), because part 3 has no clause. Avoided with `fill 1,2,3 pop`.
- `wall: 3 slide -22,0 0-60 ; 1,2 slide 22,0 14-74 ; 0 slide -22,0 28-88` changes 26 pixels of the filled wall as it starts. Avoided with `line` on the joints.
- `warning-diamond: 2 pop 7 @128,128 0-60` moves nothing in filled, because its body belongs to no part. Avoided with `all`.

Judged from still frames in Chromium. Speed and bounce were not watched live.
