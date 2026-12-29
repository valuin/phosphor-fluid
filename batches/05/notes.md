# Batch 05 Notes

## Summary

- Scored all 116 icons in `batches/05-icons.txt` in `src/scores/batch-05.txt`, plus 13 `@bold` overrides where Phosphor's bold weight uses different parts (`dots-three`, `dots-three-circle`, `dots-three-circle-vertical`, `dots-three-vertical`, `dresser`, `drop-half`, `drop-half-bottom`, `equalizer`, `exclude`, `eye-slash`, `farm`, `file-archive`, `fingerprint`).
- Both `node tools/check.mjs src/scores/batch-05.txt` and `node tools/check.mjs --weight=bold src/scores/batch-05.txt` pass with 0 remarks.

## Ten Weakest Icons

1. **facebook-logo** — The `f` stem meets the bottom rim of the outer circle, so moving it independently detaches the mark; kept it to a restrained lift and pop of the whole badge, which avoids distortion but feels generic.
2. **fingerprint** (filled) — Filled mode collapses all ridges into one solid shape (`solid 3`, other parts absent), so it cannot ripple ridge-by-ridge like `fingerprint-simple` and falls back to a whole-icon scan pulse/blink/lift.
3. **dresser** — The outer cabinet is a single path and the drawer handles are tiny 16px dashes, so a drawer cannot actually slide open; only the small handles pop/nudge while the cabinet rocks slightly.
4. **dots-three** (filled / bold) — The filled drawing is a tight horizontal bar with dot cutouts, and in bold the cutouts do not match the outline parts, forcing a subtle bounce of the whole pill in filled mode instead of pure typing dots.
5. **film-strip** (filled) — Outline mode scrolls the frame dividers cleanly inside the gate, but filled mode's sprocket and frame cutouts are fused to the strip, so filled mode falls back to a double horizontal click-jab of the whole strip.
6. **file-ini** — Uses the `file-*` typing wave across `I`, `N`, `I` plus a dog-ear pop; reads cleanly and avoids page collisions, but has no distinct object behavior specific to `.ini`.
7. **file-png** — Three-letter bounce (`P`, `N`, `G`) plus subtle page pop; solid within the file family, though indistinguishable in concept from other image/document extensions.
8. **file-doc** — Three-letter bounce (`D`, `O`, `C`) with a mild page tilt; clean, but shares the generic extension-wave feel.
9. **file-pdf** — Three-letter bounce (`P`, `D`, `F`) with a heavy settle squash; tidy, but lacks a PDF-specific visual hook.
10. **file-xls** — Three-letter bounce (`X`, `L`, `S`) with a page settle; without cells or gridlines in the drawing, it leans on the standard extension ripple.

## Moves & Capabilities the Language Lacked

- **Clip / mask / wipe sweep**: A directional scanline or clipped reveal would make `fingerprint` (filled), `film-strip` (scrolling frames through a stationary gate), `elevator` (doors parting cleanly from the center seam), and `file-jpg` (camera shutter wipe) dramatically more specific.
- **2D shear / skew**: Real flame flicker (`fire`, `fire-simple`), fabric sway (`dress`), scrubbing pressure (`eraser`), and italic slant (`file-css`) want horizontal shear anchored at the base rather than rigid rotation.
- **3-fold (120°) turn symmetry**: `turn` only allows multiples of 90°, which prevented a 120° warning click on `fallout-shelter` and forced a full 360° spin on `fan` (which worked well, though 120° would give slower blade motion).
- **Cutout part preservation in filled & bold builds**: Several filled/bold icons (`dots-three@bold`, `dots-three-vertical@bold`, `exclamation-mark`, `fingerprint`, `film-strip`) lose per-part addressing in filled mode, requiring coarser `fill all` fallbacks.
- **Per-part stroke/cutout split**: For `elevator` and `dresser`, drawers and doors are drawn with divider lines inside one outer rectangle, so individual drawers/doors cannot translate independently without splitting the outer frame.
