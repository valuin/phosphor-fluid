# Lead notes (written before reading either proposal)

Target: make 1,512 icons move with personal character without 1,512 hand-written animations.

## Measured
Rendering (`bench/render.mjs 4 3`: headless Chromium, 4x CPU throttle on an M5 Pro, 500 icons, 24 looping; a proxy for a low-end phone, not a phone). Main-thread ms per second:
idle 54 (includes the benchmark's own frame counter) | whole-svg CSS transform 111 | inner-group CSS transform 175 | canvas per icon 244 | JS attribute transform 288 | JS path rewrite 395 | CSS path `d` animation 410 | prototype 958.
Mounting 1,000 icons: plain SVG 30 ms, 3,166 nodes. Prototype rig 284 ms, 25,917 nodes.
- CSS `d` animation buys nothing over JS. Bending a path costs about 3x moving a part, which is affordable for the 1 to 3 icons that move at once.
- Full rigs must not be mounted at rest.

Vibration modes (`bench/modes2.py`, about 62 s on 8 cores): 1,512 of 1,512 solve. A cubic polynomial (20 numbers) reproduces mode 1 with median error 12.9%, p90 26%. The field is in icon coordinates, so one field should bend every weight (not yet tested on fill/duotone).
Uniqueness (`bench/uniqueness.py`): with 4 modes the median icon's nearest twin is .913 similar; 39.7% still have a twin above .95, and only 45% of those twins are the same family by name. Physics alone does NOT make every icon distinct: boxes wobble like boxes.
Visual (`bench/strike.png`, `strike2.png`): scissors, barbell, cutlery, cactus, traffic cone read as themselves. Bell, lamp, flag, palm are wrong because the geometry-only support rule (wide flat base = standing) cannot know a bell hangs and a flag is held by its pole.

## Reading
- Modal Kinetic Typography, arXiv 2609.38325 (2026): modes of a glyph outline + a part list + video diffusion for amplitudes. Abstract read. Stops at offline per-word optimisation; no state change, no interaction, no runtime budget.
- Pentland & Williams 1989, Good vibrations: polynomial deformation fields coupled to modes. Abstract read.
- EMOTE, Chi et al. 2000: Effort/Shape parameters applied on top of an independent base motion. Abstract read. Model for set-level character.
- Kineticons, Harrison et al. 2011: reusable motion vocabulary, 200-participant study. Abstract read.

## Working thesis
Separate three things that hand-authored icons mix: what the object DOES (a small verb vocabulary), how its BODY responds (computed from its own shape and support), and the CHARACTER of the set (material and effort).
