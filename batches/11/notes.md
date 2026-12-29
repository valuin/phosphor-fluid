# Batch 11 Notes

122 icons scored in `src/scores/batch-11.txt` (+ 13 `@bold` overrides). Both `tools/check.mjs` (regular) and `tools/check.mjs --weight=bold` pass with 0 remarks.

## Icons I am least happy with

1. **stairs** (filled): Outline climbs the staircase step by step via `draw` on `0` and `2/3`, which reads well. In filled mode, the steps are cut out of one solid frame (`1`) with thin ink lines (`2,3`), so there is no way to highlight steps sequentially; the filled fallback (`fill all slide`) lifts the whole block twice, which feels less literal than walking up stairs.
2. **square-half** (filled): Outline draws the center divider and sweeps the four hatch bars (`2/3/4/5`) cleanly. In filled mode, `0` owns both the frame and the solid right half while `1..5` do not render, so `fill` can only nudge and pulse the whole tile toward the filled half instead of wiping the shading across.
3. **square-half-bottom** (filled): Same constraint as `square-half`, rotated 90 degrees. Outline is crisp; filled cannot animate the bottom fill independent of the outer square.
4. **thermometer-simple** (filled): Outline raises the mercury (`0`) cleanly and swells the bulb (`1`). In filled mode, the mercury is merged into the solid black silhouette (`0` is invisible inside the black body), forcing `fill` to fall back to a generic whole-silhouette pulse and gentle swing.
5. **speaker-none**: With no sound waves, slash, or X to react against, pulling back, tilting away, and dimming briefly conveys silence/zero volume, but it reads less vividly than the rest of the speaker family.
6. **speaker-simple-none**: Same single-part limitation as `speaker-none`—one solid cone with no secondary element.
7. **sticker**: The peeled corner (`1`) shares a curved crease with the body (`0`). Scaling or rotating `1` alone creates a seam bump where the curve meets the edge, so the score peels the whole sticker from `@40,40` instead of curling just the bottom-right flap inward.
8. **speedometer**: Phosphor draws the needle (`0`) longer than the dial arch radius so it protrudes past the upper-right gap. Sweeping across a wide 120-degree rev range makes the needle poke above the top arch (and slice a white notch through the solid dome in filled mode), so the rev range had to stay narrow (`-44` to `+16`).
9. **sphere** (filled): Outline achieves a convincing 3D wireframe rotation by pinching the longitude arc (`1`) and dipping the latitude arc (`2`) while keeping both attached to the poles/equator. Filled is a solid shaded circle whose shadow crescent cannot wrap around the ball, leaving `fill` with a gentle `swing` + `pop`.
10. **spray-bottle**: The trigger hook and top nozzle cap are fused into one path (`0`), so you cannot squeeze the trigger without tilting the entire cap and risking a neck gap. Two small cap tilts plus bottle recoil read as pumping, though an independent trigger squeeze would be much clearer.

Other minor trade-offs:
- **text-h-two** (filled): Unlike `text-h-one`, `text-h-three`, and `text-h-five` (where every letter/digit part is an independent cut-out), filled `text-h-two` maps the vertical H legs (`0,2`) as ink lines instead of independent cut-outs, which caused glitches when moving `0,1,2` separately; `fill` therefore moves `all` as one unit.
- **threads-logo**: `flow 1` respects the brand mark without distorting it and evokes a spooling continuous thread, though at mid-cycle the traveling gap removes a noticeable arc of the `@` glyph.

## Moves the score language lacked

- **Directional clip / wipe reveal**: Would let `square-half`, `square-half-bottom`, `stairs` (filled), `thermometer-simple` (filled), and `sun-horizon` fill, rise, or sink cleanly behind a clip boundary instead of squashing or nudging a whole solid shape.
- **True horizontal/vertical shear (`skew`)**: Would let `text-italic` actually shear into italics (rather than pivoting a rigid `I` with `lean`), let `sticker` curl its corner along a crease, and let `t-shirt` billow smoothly without rigid rotation.
- **Stroke-weight / thickness pulse**: `text-b` (Bold) wants its stroke to thicken and return rather than just scaling the whole glyph outward.
- **Clipped conveyor / wrap-around shift**: For `tire` treads rolling continuously down the rubber surface and `swimming-pool` waves scrolling past the ladder, a clipped modulo shift would avoid having to fade and reverse back up.
- **Asymmetric enter-then-settle (start offset returning to rest)**: Actions like `text-align-*` (snapping from misaligned to aligned), `target` (dart flying in), and `stamp` (coming down onto ink) currently must leave rest and come back, which reads slightly like undo-then-redo on alignment icons.
- **Additive highlight / glint (opposite of `blink`)**: On solid filled shapes like `star`, `star-four`, and `star-and-crescent`, `blink` dims black to gray, which looks muddy rather than bright/sparkling.
