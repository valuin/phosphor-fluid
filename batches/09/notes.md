# Batch 09 Notes

119 icons scored in `src/scores/batch-09.txt` (+6 `@bold` overrides: `pencil-line`, `pencil-ruler`, `person-simple-swim`, `piano-keys`, `police-car`, `qr-code`). Both `node tools/check.mjs src/scores/batch-09.txt` and `node tools/check.mjs --weight=bold src/scores/batch-09.txt` pass with 0 remarks.

## Ten Weakest Icons

1. **patreon-logo** — Single solid mark with no internal detail; logo etiquette forbids distorting it, so it has only a restrained tilt and lift.
2. **pinterest-logo** — Same logo constraint, and part `0` is absent in filled mode (dark circle with cutout P); the pin-down jab reads conceptually but stays subtle in filled mode.
3. **pencil-circle** — The upright pencil touches the outer circle at three points, so it cannot move independently without detaching from the rim. Moving `all` around the pencil tip keeps joints intact, at the cost of rocking the frame too.
4. **pencil-line** — In regular weight (unlike bold and `pencil-simple-line`), Phosphor merges the pencil's tip-collar diagonal and the horizontal baseline into one polyline (`0`). Drawing `0` while sliding `1,2,3` avoids tilting the baseline, but briefly erases the tip collar and shows a minor filled-mode sliver in frame 3.
5. **peace** — Outline mode pivots the two semaphore arms (`1,2`) cleanly along the exact circle radius like dove wings / semaphore flags, but in filled mode `1,2,3` belong to one connected cutout and cannot pivot separately, leaving filled mode with only a medallion swing and pop.
6. **picture-in-picture** — Outline mode slides the inset corner window across the screen and docks it back, while in filled mode animating `1` produced `0.0` motion, forcing a fallback shrink-toward-corner on the whole filled screen.
7. **placeholder** — Outline mode draws the diagonal slash cleanly, whereas in filled mode the cutout diagonal cannot draw and cannot rotate 90° without its tips poking past the square at 45°, leaving a quieter dim + scale/swing.
8. **picnic-table** — All strokes form one rigid A-frame (and a cutout inside a dark tile in filled mode), and hard wood should not squash rubberily, so the sit-down settle and sway are modest.
9. **person-simple-tai-chi** — Arms and legs are fixed connected strokes, so the pose can only shift weight via gentle `lean` and `dip` rather than articulated arm-and-knee tai chi flow.
10. **pants** — Both legs share one closed outline `0`, so the legs cannot stride independently; lifting and shaking them out from the waistband fits the silhouette, though it reads more like laundry than walking.

## Moves the Language Lacked

- **Reverse-direction `draw` (e.g. `draw -1`)**: Several writing/math strokes (`pencil-line`, `pencil-simple-line`, `radical`) start their SVG path on the right, so `draw` redraws right-to-left instead of natural left-to-right writing.
- **Stroke-preserving bend / flex**: Bending arms, bristles, or legs without thinning the stroke (`dip` scales stroke thickness along Y, turning near-horizontal strokes like `person-simple` arms into hairlines if pushed too far).
- **Clipped reveal / wipe for filled cutouts**: Many filled variants (`pi`, `prescription`, `pulse`, `radical`, `placeholder`) convert stroked symbols into cutouts inside a dark tile where `draw` cannot trace them; a directional mask/wipe would let filled mode match outline's writing or ECG trace.
- **Wave / travel displacement**: Would help `person-simple-swim` waves and `pulse` ECG beats read more organically than whole-part slides or pops.

## Tool Observations (not edited)

- `tools/sheet.mjs` reported `filled: cut out, moves on its own 1` for `picture-in-picture`, yet `1` had `0.0` measured motion in `tools/check.mjs` and stayed static in `tools/strip.mjs` filled mode.
- `tools/sheet.mjs` reported `filled: solid 0` for `paperclip-horizontal`, though the filled glyph is visually a dark circular badge with a white paperclip cutout.
