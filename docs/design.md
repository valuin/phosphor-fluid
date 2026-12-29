# phosphor-fluid: design

Earlier drafts, with the reviews and benchmarks that changed them: `design-draft-1.md`, `design-draft-2.md`.

**Every icon has its own action, stored as one line of data. No icon has its own code.**

    lock: 2 tilt 26 @160,88 0-65 ; 2 slide 0,-16 0-65 ; 0,1 squash 7 @128,216 45-95 ; 1 dip 50 45-90

| Layer | Where | Changes when |
|---|---|---|
| Score: which part does what, around which point, when | `src/scores/*.txt` | an icon's action changes |
| Moves: 15 of them (tilt, swing, slide, draw...) | `src/player.js` | the language grows |
| Character: speed, size of movement, bounce | inherited CSS variables | a brand, page or button wants another feel |
| Look: outline, duotone, filled, and the way between | `src/player.js`, same for all icons | never per icon |

At rest the page holds the official Phosphor SVG. The moving stage exists only while an icon plays.

## Outline
A score names parts by number. `src/parts.json` remembers where each part was when the score was written, so the compiler (`src/compile/parts.js`) finds the same part in another weight by position, size and slant. When a weight is drawn too differently, `name@bold:` (or `@light`, `@thin`) gives that weight its own outline line.

## Filled
Phosphor draws one filled version for all weights, as a single path. The compiler (`src/compile/fill.js`) splits it into loops and works out which outline part each loop belongs to:

- **Island or hole of its own**: moves exactly with its part.
- **Symbol inside a tile**: the outline symbol redrawn smaller, as holes. It is matched after fitting its scale and position. A hole reaches half a line's thickness past a line but not past a solid dot, so the fit is measured per side.
- **Gap in a solid part**: filled in and cut again wherever the part moves.
- **Fused**: ink shared by several parts cannot be split. A `fill` clause gives the filled drawing an action of its own.

The filled layer follows the regular outline and the regular score in every weight.

## Playing
- Each clause is one number over time. An interruption carries position and speed over, and the difference dies away, so nothing snaps.
- Press winds up, release plays, leaving or a cancelled touch settles back. Hover plays for a mouse only.
- A change of look crosses the icon once, along the route its score gives (`pour`), with a pale lip of the filled drawing a quarter ahead of the solid. Lip, duotone and solid are bands with a head and a tail, so an interruption carries on from where each one is. The clip exists only while an edge crosses, because Firefox places clipped rectangles slightly differently.
- Holes in masks are painted black instead of filtered, because WebKit ignores CSS filters inside masks.
- With reduced motion, the look changes at once and nothing moves.

## Checks
`tools/check.mjs` compiles and performs every icon and fails when: nothing visibly happens, ink leaves the frame, the first or last frame differs from the official art (outline 3%, thin outline 5%, filled 5% of ink or more than 5 clearly wrong pixels at 36 px), an interruption jumps, or unrelated icons share a recipe. It takes `--weight=` and `--engine=`. `--ends` lists the filled icons furthest from their art.

A filled icon is usually one piece of ink, while its score moves parts of it. The build therefore measures, for each part, whose ink is whose (`src/compile/fill.js`): solid (`s`), solid but hollow at its opening (`h`), a line (`i`), a line that owns the ink under its neighbours (`f`), the edge between a solid and an empty half (`e`), a line hidden in a solid (`b`), or no ink (`-`). It also records where a line stands in the open, so nothing is left behind when it moves. The player lifts each part with a mask that leaves its neighbours' ink alone. `tools/seams.mjs` shakes every part loose at once and measures what is lost at the start.

Two things still cannot move alone: a solid area that no outline part describes (a sidebar's panel, a garage door), and lines that share one white shape in a tile when they pull apart (`hash`). Give the filled layer a movement of the whole icon there.

It does not see every torn frame in the middle of a filled action. Those are found by looking at `tools/strip.mjs` sheets.

## Measured
- 1,512 icons, 0 remarks in regular, bold, light and thin (Chromium), and regular in WebKit and Firefox.
- Every part loose at once, all icons: the first filled frame differs from the art by a median of 0.4% of ink, 8.9% at worst (`tools/seams.mjs`).
- Minified and gzipped: player 13.6 KB with the turning of one icon into another, with the web component 14.8 KB. One icon's data: median 0.7 KB, largest 1.4 KB.
- Speed, `bench/cost-library.mjs 4 5`, 4x slowed Chromium, 32 icons, two runs. Control artifact: UNRESOLVED (uncommitted `prototype3`), machine load 12 to 15, so directional only. Main thread per frame against `prototype3`: 1 icon 11.7 and 12.9 ms (was 13.3 and 16.3), 5 icons 11.8 and 17.5 (12.2 and 16.0), 24 icons 16.5 and 19.4 (20.7 and 22.9).

## Open
- Not tried on a physical phone.
- Icons whose filled drawing is one fused shape keep a simple whole-icon action. The weakest are listed at the end of `batches/11/review.md` and `batches/12/review.md`, and in `batches/last/notes.md`.
- Phosphor reordering its shapes in a new version is not tested.

## One icon becomes another

`src/become.js`. Nothing is written per pair: both drawings are read as points, and four rules decide.

1. Ink in both drawings stays. If nothing else is left of a stroke, the official element itself is kept.
2. If what changes is the old thing turned by a quarter or a half about the middle, it turns as a whole. Half a turn goes back the way it came.
3. A stroke with a counterpart of its own kind goes there; one shape may come apart into two, and two may close into one. Filled shapes do the same by their edges.
4. The rest withdraws or is drawn. Where filled shapes share most of their edge, one edge crosses only the part that differs. The drawing that has more leaves the way it came, so a slash is always drawn from its top and withdrawn to it.

A change starts from what shows, also in the middle of a hover, a press or another change. Points are read by our own path reader, because the browser's `getPointAtLength` measures the whole path again for every point.

A shade belongs to the part that draws most of its edge. Overlapping boxes are not enough: the tile behind a check would lean with it.
