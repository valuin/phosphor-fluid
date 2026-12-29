# Batch 03 Notes

Scored all 121 icons from `batches/03-icons.txt` in `src/scores/batch-03.txt` (plus 14 `@bold` weight overrides where bold part counts or centers differ). Both `tools/check.mjs` (regular) and `tools/check.mjs --weight=bold` pass with 0 remarks.

## Ten weakest icons

1. **`cell-signal-none`**: The outline is a single 8px dot (`0[40,192,40,200]`), so even a hop and shake occupies very few pixels; the filled version is an empty triangle outline, forcing two separate ideas (`line` dot search vs `fill` triangle shake).
2. **`chalkboard-simple` (filled)**: The outline cleanly wipes the chalk eraser (`2`) all the way across the board, but in filled mode `2` is not independently movable, so filled mode falls back to tilting and shaking the whole board.
3. **`chalkboard` (filled)**: Same filled-mode limitation as `chalkboard-simple`—the eraser cutout does not translate in filled mode, losing the wiping story there.
4. **`chart-line` (filled)**: In filled mode, the axes and trend line are unmapped cutouts inside a solid rounded tile, so filled mode can only pop and tilt the whole tile instead of drawing the graph line.
5. **`checks` (filled)**: Outline draws the two checkmarks sequentially ("sent, then read"), but in filled mode both checks are unmapped cutouts inside a tile, reducing filled mode to a double-pop + tilt of the tile.
6. **`check` (filled)**: Same tile-cutout constraint—filled mode pops and tilts the whole tile rather than animating the checkmark itself.
7. **`chart-bar` (filled)**: Part `3` (the tallest bar) is reported absent/cut out in filled mode, so only bars `0` and `2` grow up from the baseline while bar `3` stays static (and similarly bar `2` in `chart-bar-horizontal` filled).
8. **`car-simple`**: Only two parts (outer front silhouette and mirror line, no headlights or separate tires), so it is limited to an idle rumble, slight squash, and tilt—far less distinctive than `car` or `car-profile`.
9. **`cheese`**: A static wedge of Swiss cheese has no obvious real-world moving part; tilting up on its point and settling softly is clean and keeps the holes attached, but is less immediately recognizable in isolation.
10. **`chat-centered-slash` / `chat-slash` (and the other `*-slash` variants)**: Drawing the slash leaves broken outline gaps, and blinking half-shapes in filled mode causes alpha-overlap seams, so the slash icons rely on a firm shake + tilt across variants.

## Moves & tool behavior the language lacked

- **Addressable cutouts in tile-style filled icons**: Icons whose filled art is a solid tile with cutouts (`check`, `checks`, `chart-line`, `chart-line-down`, `chalkboard`, `chalkboard-simple`) or merged bars (`chart-bar`, `chart-bar-horizontal`) cannot move their inner marks independently in filled mode, forcing whole-icon fallbacks.
- **Clean directional wipe / clip reveal**: Using `draw` on short lines (`calendar-minus`, `chat-*-text`) splits them into awkward stray dots mid-frame because `draw` erases then redraws with round linecaps. We worked around this with `pinch @left`, but a directional clip/reveal move (and a way to draw a slash over an intact icon without erasing the underlying outline) would look much cleaner.
- **Anchored one-way stretch / shear**: Growing a part outward from one fixed edge (like `cash-register`'s popping price flag or `castle-turret`'s opening filled doorway) required negative `dip` (`dip -36 @base`); having an anchored `stretch @pivot` or skew/shear move (for page flips like `calendar-blank` and card fans) would be more expressive.
- **Tool note (`circles-three-plus` in `--weight=bold`)**: Even without an explicit `@pivot`, `3,4 turn 90` and `3,4 turn 180` failed the bold start/end check (`4%`/`6%`) until we added an explicit `circles-three-plus@bold` line pinning `@178,178` (regular center is `176,176`), suggesting the regular-to-bold part pivot wasn't recentered on the bold bbox for the multi-part `3,4` group.
