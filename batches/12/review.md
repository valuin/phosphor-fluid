# Batch 12 review

Reviewed 120 icons in ten-frame outline and filled strips, 40 at a time. Rewritten rows were rendered again in outline, filled and bold.

| Drawing | Keep | Rewrite |
| --- | ---: | ---: |
| Outline | 103 | 17 |
| Filled | 94 | 26 |

27 icons changed in total. `tools/check.mjs`: regular 0 remarks, bold 0 remarks.

## Rewritten icons

| Icon | Outline | Filled | Reason |
| --- | --- | --- | --- |
| `toilet` | rewrite | rewrite | Only the tank shook, sliding off the bowl; the flush now shakes the whole toilet |
| `trademark` | rewrite | rewrite | Too faint; T, then M, lifts and stamps |
| `trademark-registered` | rewrite | rewrite | Plain hop; the R is signed into the ring |
| `train-regional` | rewrite | rewrite | Same swell as the other trains; now arrives from far away |
| `train-simple` | rewrite | rewrite | Same swell; lights flare and it rocks on the rails |
| `translate` | rewrite | rewrite | Fade showed the strokes overlapping; one script is written, then the other |
| `tray` | rewrite | rewrite | Shelf rose for no reason, filled only tipped; shelf now sinks under a load |
| `treasure-chest` | rewrite | rewrite | Filled seam broke into a step and was wrong at rest; clasp lifts, lid tugs |
| `trend-up`, `trend-down` | rewrite | rewrite | Flattening thinned the line; it now levels out, then shoots along its direction |
| `trolley-suitcase` | keep | rewrite | Whole trolley tipped; the case hops alone, as in outline |
| `union` | keep | rewrite | Symbol was pinched; it draws in the tile, as in outline |
| `unite`, `unite-square` | keep | rewrite | Hard shapes squashed; half a turn, after which the shape matches itself |
| `upload` | keep | rewrite | Grey fringe around arrow and drive; arrow leaves alone |
| `users` | keep | rewrite | Whole group rocked; the front person steps aside |
| `vector-two` | rewrite | rewrite | Axes thinned; the two arrowheads push out in turn |
| `wall` | keep | rewrite | Bricks were wrong even at rest; the wall lifts and lands whole |
| `wave-sawtooth`, `wave-triangle` | rewrite | rewrite | Line thinned; traced like a scope |
| `wave-sine`, `wave-square` | rewrite | rewrite | Line thinned; the signal travels along it |
| `webhooks-logo` | rewrite | keep | Mark fell into pieces; the three nodes fire in turn (new bold line) |
| `wifi-low`, `wifi-medium`, `wifi-slash` | keep | rewrite | Whole sector swelled; the hidden signal bands blink |
| `x-square` | rewrite | rewrite | X was pinched thin; pressed in, then released |

`fill` clauses were removed from the `@bold` lines. They never run: the filled drawing always follows the regular line. `trademark@bold` and `treasure-chest@bold` follow their new regular lines.

## The writer's claims about filled drawings, tested

| Icon | Result |
| --- | --- |
| `treasure-chest` | Partly false. The clasp moves alone. Moving the seam with it broke the chest. |
| `user-switch` | True. Swapping the arrows carries the shoulders around or tears them. |
| `wall` | True. Any separate mortar move damages the bricks, also at rest. |
| `warehouse` | True. Lifting, blinking or drawing the shutter leaves ghost outlines. |
| `user-gear` | No longer applies. The gear turns cleanly; there is one filled drawing for all weights. |
| `video-conference` | No longer applies. The same drawing is used in bold and the dots take turns. |
| `unite-square` | True. It is one silhouette, and moving a part leaves specks. |
| `yarn` | True. Turning, drawing or swinging the seams leaves bits, partly at rest. Reeling only the tail works but is too faint. |
| `wifi-none` | True. The dot does not show in the filled drawing. |
| `tumblr-logo` | True. It is one piece in both drawings. |

## Still weak

- `warehouse` filled: only a slit closes, the shutter does not roll up.
- `wall` filled: lands as one block, not course by course.
- `yarn` filled: the tail rises with the ball.
- `user-switch` filled: a short turn that also tips the person.
- `unite`, `unite-square` filled: a turn does not say "union".
- `users` filled: a small step, quiet at 24 px.
- `tornado` filled: one mass shaking; separate bands tear.
- `webhooks-logo` filled: turns whole; firing nodes had ragged edges.
- `tumblr-logo`, `x-logo`: one plain hop or tilt.
- `toilet`: the lever is tiny at 24 px.
- `union`, `wave-sawtooth`, `wave-triangle`: nearly empty for a moment while redrawing.

## Tool faults

- `wall`, filled: `3 slide -31,0 0-62 ; 1,2 slide 25,0 12-76 ; 0 slide -31,0 27-92`. The sheet says parts 0 to 3 are cut out and move on their own, but the bricks are wrong before anything moves (276 of 16,384 pixels differ from the artwork at 128 px). The check says 0 remarks.
- `treasure-chest`, filled: `1,2,3 slide 0,-18 15-90`. Same fault with part 2 (74 pixels), also 0 remarks.
- `yarn`, filled: `fill 3/7 draw 0-94`. Same fault with parts 3 and 7 (115 pixels).
- `upload`, filled: `3 pop 45 0-49 ; 1,2 slide 0,-20 8-95`. Moving the light and the arrow in one score puts a grey fringe around everything. Either move alone is clean.
- `wifi-medium`, filled: `fill 1 blink 95 0-90` leaves a hairline across the sector at rest.
- `tools/check.mjs` does not compare the filled drawing at rest with the artwork. `batches/12/review/rest.mjs` does, and prints the pixel counts above.
