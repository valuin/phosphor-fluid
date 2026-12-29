# Batch 01 notes

115 icons scored in `src/scores/batch-01.txt` (plus 3 `@bold` overrides: `app-window@bold`, `apple-logo@bold`, `apple-podcasts-logo@bold`).

## Icons I am least happy with (10 weakest)

1. **air-traffic-control** — A concrete tower shouldn't wobble, so only the small 48 px radar bar (`1`) spins (`pinch 95`) and pulses on top. At small display sizes that motion is quite subtle, and there is no way to sweep a light beam inside the cab without distorting the glass walls.
2. **angular-logo** — Drawing the `A` strokes left the crossbar (`2`) floating detached mid-frame, so it was rewritten to a clean `A` rise (`1,2 pop`) inside the shield (`0 pop`). Dignified and distortion-free, but less distinctively Angular than a light-sweep across the two shield halves.
3. **app-store-logo** — Each of the three overlapping bars is split into two SVG primitives (`3,2`, `1,0`, `5,4`), so `draw` left tiny floating stubs. Sequential `pop` (outline) / `blink` (filled) keeps the mark intact, though it reads softly.
4. **apple-logo** — Only two parts (solid apple + small leaf). The leaf sway (`1 swing 20`) and gentle breath (`0 pop 6`) avoid distorting the mark, but the leaf is small so the overall silhouette barely changes.
5. **arrow-line-down-left** (and diagonal siblings `arrow-line-down-right`, `arrow-line-up-left`, `arrow-line-up-right`) — In outline mode the arrow cleanly pushes off from the fixed baseline behind it, but in filled mode `fill` had to move `all` together to avoid detaching the solid triangle from the welded shaft (see tool note below).
6. **arrow-line-down** (and cardinal siblings `arrow-line-left`, `arrow-line-right`, `arrow-line-up`) — Same filled-mode limitation: outline shows the arrow driving into the fixed stop-bar and bumping it, whereas filled moves `all` with a wall-edge squash/pinch.
7. **arrow-square-in** — In outline mode the arrow darts cleanly into the open box while the box swells to receive it, but in filled mode `fill` had to move `all` together so the solid arrowhead wouldn't tear or clip against the static base.
8. **address-book-tabs** — The two short right-edge tab dividers (`0,1`) are joined to both the vertical separator and the outer cover, so they can't poke out like real index tabs without detaching; blinking them while tilting the book and popping the contact works, but the tab interaction is subtle in outline mode.
9. **align-center-horizontal-simple** (and `align-center-vertical-simple`) — With only one block sliding back and forth across the center guide ticks, the "snap to center" story is less immediately self-explanatory than the two-block `align-center-*` icons.
10. **airplane-taxiing** — The landing-gear wheels (`1,2`) are plain circles with no spokes, so wheel spin isn't visible; taxiing relies on horizontal roll, gentle fuselage bobbing, and light tire squash.

## Moves the language lacked

- **Clipped wrap / marquee scroll inside a container**: For `arrow-circle-*`, `arrow-square-*`, and `address-book`, scrolling an inner glyph out one side of its ring/frame and back in from the other (clipped to the container) would read much more vividly than a short `jab` within the inner margin.
- **Curved-path / arc travel**: Curved arrows (`arrow-arc-*`, `arrow-bend-*`, `arrow-u-*`) and `airplane-landing` / `airplane-takeoff` have to approximate curved trajectories by combining linear `slide`/`jab` with `tilt`.
- **Perspective fold / skew / bank**: Useful for flipping a book cover (`address-book`), banking an airplane's wings (`airplane`, `airplane-tilt`), or rotating a 3D radar dish or shield (`angular-logo`) without flattening it symmetrically with `pinch`.
- **Chained `draw` across multi-primitive strokes**: Icons whose visual strokes are split across multiple SVG elements (`app-store-logo`, `amazon-logo` arc + arrowhead) leave orphaned stubs when `draw` runs per primitive.
- **Light sweep / specular gleam**: Ideal for restrained logos (`angular-logo`, `apple-logo`, `app-store-logo`) where geometry should stay rock-solid.

## Tool / renderer note

- In `src/compile/fill.js` (`specialise`), welded islands are skipped when `L.lost >= 0.15`. For Phosphor's filled arrows (`arrow-line-*`, `arrow-square-in`), an open-V outline arrowhead becomes a closed solid triangle in the filled SVG; its flat closing base edge isn't near any outline stroke, pushing `L.lost` over `0.15`. When the arrow parts move differently from the stop-bar, the filled island isn't claimed and the static base arrow bleeds through behind the moving triangle. Giving solid-triangle arrows `fill` clauses with `all` fixed every strip cleanly, though relaxing `L.lost` when a loop contains a solid (`s`) arrowhead would let filled arrows keep their stop-bar stationary too.
