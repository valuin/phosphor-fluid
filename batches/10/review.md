# Batch 10, second review

119 icons. Outline: 112 kept, 7 rewritten. Filled: 100 kept, 19 rewritten. 20 icons changed in all.

Checks: regular 119 performed, 0 remarks. Bold 119 performed, 0 remarks. Before and after strips are in `review/`.
Three bold lines changed: `read-cv-logo` is new, `sidebar` no longer pokes through its frame, `shopping-bag-open` lost fill clauses that bold never uses.

## Rewritten

| Icon | Drawing | Reason and new idea |
| --- | --- | --- |
| rainbow | filled | was squashed flat; now grows from the ground at its own proportions |
| ranking | filled | shrinking steps left stubs on the middle block; now first place rises with its digit |
| read-cv-logo | both | plain tilt; the page straightens and its lines write themselves |
| record | filled | whole icon greyed out; now it presses in, then only the ring flashes |
| road-horizon | both | marks slid back as if reversing and left the road; now they redraw from the horizon toward you |
| ruler | filled | plain tilt; now moves along its own edge in two measured steps |
| seatbelt | filled | head barely moved; now it lurches forward while the belt holds |
| selection-all | filled | only the centre moved; the dashes now close in as in the outline |
| selection-background | filled | front square shrank; now it slides off the dashed one behind |
| selection-slash | filled | tile slid and greyed; the slash redraws, as in the outline |
| shield-checkered | filled | same lift and tilt as the plain shield; now turns about its centre line |
| shield-chevron | filled | only the shield jumped; the chevron now rises too |
| shield-slash | filled | only the shield moved; the slash now redraws, as in the outline |
| shopping-bag-open | filled | whole bag hopped; the handle now drops, as in the outline |
| sidebar | both | outline rows poked through the frame, filled rows ran into the page; rows stay inside, filled rows write themselves |
| sidebar-simple | filled | the frame narrowed like rubber; now it slides sideways, still weak |
| sliders | both | track ends showed inside the knobs; tracks now end at the knob |
| sliders-horizontal | both | same fault, same fix |
| solar-roof | outline | current too faint; the panel grid is laid again, then current runs down the wall |
| spade | both | plain tilt; now thrusts point first and settles on its stem |

## The writer's "cannot move" claims, tested

| Icon | Result |
| --- | --- |
| selection-slash | wrong for the slash: it redraws cleanly alone. Right for the dashes: they break the tile |
| selection-plus | right: the plus never moves alone, and moving the dashes breaks the tile |
| selection-foreground | right: either layer moved alone breaks the tile |
| sidebar-simple | right: the divider does nothing, and part 1 is the whole drawing |
| solar-roof | right: moving the panel lines smears them, and dimming them does nothing |

## Still weak

- **solar-roof, filled**: the house only dims, because the panels cannot move alone.
- **sidebar-simple, filled**: the whole icon slides, because the pane and frame are one part.
- **selection, selection-plus, selection-foreground, filled**: the whole tile scales, because the dashes cannot move alone.
- **shipping-container, filled**: only the lift shows. Turning the handle leaves a copy behind.
- **seat, both**: back and cushion are one line, so the whole seat tips.
- **replit-logo, both**: a two-step slide of a one-piece mark.
- **ranking, filled**: tiny notches beside the rising block, visible only when enlarged.

## Tool faults

1. **Tile edge taken for dashes.** On `selection`, `selection-plus` and `selection-foreground` the filled parts are chunks of the tile's rim, not the cut-out dashes. `selection: 2 slide 20,-20` pulls a corner off the tile. The sheet calls these parts "solid" or "ink line".
2. **check.mjs passes broken drawings.** It gave no remark for `selection-foreground: 0,1,2,3,4,5,6,7 slide -15,15`, although the filled tile falls to pieces.
3. **Moving part leaves a copy.** `shipping-container: 2 tilt 83 @72,128 0-68` turns the filled handle but the original handle stays visible.
4. **Sheet labels that do not hold.** `ruler` lists every filled part as absent. `solar-roof` lists 1, 2, 3 and 5 as ink lines, but `1 blink 90` changes nothing. `record` lists part 1 as solid, but `1 pop -40` changes nothing; part 0 carries the disc when scaled and only the ring when dimmed.

`src/compile/fill.js` was changed by someone else at 01:47 on 2026-12-29, during this review. The before strips predate it. The after strips, the check results and the faults above were made or repeated after it. It lets the crossbar seam of the filled `solar-panel` dim on its own, so that unchanged score now shows more.
