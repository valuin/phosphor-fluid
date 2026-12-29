# Batch 07 Notes

119 icons scored in `src/scores/batch-07.txt` (+ 11 `@bold` overrides for part-count/geometry differences in bold weight). Both `node tools/check.mjs src/scores/batch-07.txt` and `node tools/check.mjs --weight=bold src/scores/batch-07.txt` pass with 0 remarks.

## Icons I am least happy with (10 weakest)

1. **`house`** — Single merged path (`0`) with no separate roof or door part, so it can only lift and settle as a silhouette (unlike `house-line`, where the door actually swings open on its hinge).
2. **`list-checks` (filled)** — Outline checks draw cleanly one by one, but in filled mode the checkmarks and line bars do not map as cleanly isolated white cutouts (sliding lines pushed dark nubs past the tile border; popping checkmarks bulged the tile). Had to fall back to a whole-tile confirmation bounce in `fill`.
3. **`layout` (filled)** — Outline smoothly resizes the sidebar and header dividers while keeping them welded together, but in filled mode the solid black header/sidebar fills stay fixed when the divider lines move. `fill` had to fall back to whole-card `pinch`/`dip` reflow.
4. **`hourglass-medium` and `hourglass-simple-medium` (filled)** — Outline streams sand down the middle trickle (`flow 1`) while the top sand line sinks and narrows cleanly, but the filled artwork has no movable trickle or sand surface—only a solid top bulb and empty bottom bulb—so `fill` falls back to a gentle settling rock.
5. **`line-vertical` (filled)** — Cutout and tile share part `0` in filled mode (trying `dip` squished the entire tile), limiting `fill` to a plain vertical up-down slide along its axis.
6. **`high-definition` (filled)** — Outline widens the widescreen bars and pops `H` and `D` in sequence, but in filled mode the `H`/`D` parts split across `solid`, `ink line`, and `cut out` so popping them bulged the tile edge. `fill` fell back to a whole-badge widescreen `pinch` + `pop`.
7. **`hexagon`** — Single closed polygon with no interior parts; `turn 180` + `pop` is crisp and geometric, though a 60-degree symmetry turn would feel more specific to a hexagon.
8. **`intersection` (filled)** — Outline draws the `∩` arch cleanly, but in filled mode it is a static white cutout in a black tile, leaving only a cutout `pop` and subtle tile settle.
9. **`lastfm-logo` (filled)** — Logo restraint plus a single cutout ribbon inside a black tile leaves `fill` with a subtle sway and pop, much quieter than `line`'s smooth `flow` along the ribbon.
10. **`hospital`** — Respecting the rule against rubbery motion on medical buildings keeps the structure completely rigid so only the cross pulses twice; clean and trustworthy, just visually quiet.

## Moves the language lacked (and tool observations)

- **Non-90-degree symmetry turns**: `turn` requires multiples of 90°, so 6-fold (`hexagon`) or 5-fold shapes cannot perform a single-step symmetry rotation (60° / 72°).
- **Cutout reveal / travelling highlight for filled tiles**: Many filled Phosphor icons convert line glyphs into white cutouts inside a solid rounded tile (`hash`, `infinity`, `lastfm-logo`, `intersection`, `line-vertical`, `letter-circle-*`). `draw` and `flow` only work on strokes; a wipe/reveal or brightness wave for cutouts would avoid falling back to whole-tile tilts or pops.
- **Filled-mode part/cutout separation quirks**: On several filled icons (`list-checks`, `layout`, `high-definition`, `lasso`, `line-vertical`, `intersect`, `intersect-square`), the tool's outline-to-filled part mapping groups background tiles or overlap regions with individual outline parts. Visual frame-by-frame inspection of the filled strips caught these immediately and `line`/`fill` splits kept every filled strip clean.
- **True clip/level fill**: Hourglasses (`hourglass-high/medium/low`), jars, and containers would benefit from a liquid/sand level clip move that drains one region while filling another.
- **3D Y-axis hinge / barrel rotation**: Keys turning along their shaft (`key`), doors swinging (`house-line`, `lockers`), and flipping cards would read even more naturally with a dedicated perspective turn rather than 2D `pinch`/`tilt`.
