# How phosphor-fluid compares

The same 25 icons from seven sets. Measured 2026-12-29 on an Apple laptop, headless Chrome 161, processor slowed 4×. Medians; a fresh page per sample, order rotated. Lab results, not real phones.

Control artifacts: `@phosphor-icons/react` 2.1.10, `lucide-react` 1.96.0, `@heroicons/react` 2.2.0, animated Lucide (single files from its site, 2026-12-29), `@heroicons-animated/react` 1.4.0, `@lordicon/react` 2.0.0 with Lordicon's published example icons (`ui-components` 1aa0f9a). Ours: the source in the commit that added this file; its earlier self at `a3cfc09` is the control.

| | First download, KB | All downloads, KB | 500 icons appear, ms | Memory for 500, MB | Work to play 100 at once, ms | Work for a pointer crossing 25, ms |
|---|---|---|---|---|---|---|
| Heroicons | 3.2 | 3.2 | 37 | 0.9 | – | 22 |
| Lucide | 4.0 | 4.0 | 47 | 1.2 | – | 23 |
| Phosphor | 17.2 | 17.2 | 34 | 0.9 | – | 23 |
| **phosphor-fluid** | **9.8** | **26.7** | **57** | **1.3** | **260** | **262** |
| phosphor-fluid before, `a3cfc09` | 9.6 | 25.1 | 60 | 1.5 | 453 | 326 |
| Lucide Animated | 45.4 | 45.4 | 118 | 6.4 | 290 | 258 |
| Heroicons Animated | 56.6 | 56.6 | 126 | 8.3 | 304 | 231 |
| Lordicon | 134.1 | 134.1 | 1,208 | 127 | 772 | 449 |

![Card](card-light.png)

- The play results of the first three animated sets overlap from run to run: ours 220 to 324 ms, Lucide Animated 210 to 316, Heroicons Animated 269 to 338. Call them level.
- On a page that is already drawing every frame (`all-busy`), play costs 262, 260 and 268 ms. Ours had no late frame; the other animated sets had one of 33 ms, and ours before had one of 67 ms.
- First visible movement after the pointer arrives, medians of 27: ours 14.0 ms, ours before 11.8, Lucide Animated 7.1, Heroicons Animated 13.5. All within one screen refresh of 16.7 ms.
- `first.json` counts any change to the page, seen or not. Our earlier version changed its markup before anything moved, so its 3.7 ms there is not comparable.
- Downloads are gzipped with React left out. Lucide Animated's npm package cannot be trimmed: it sends all its icons, 114.4 KB for one.
- "Work" is main-thread time: the first 0.8 s of play, or the 2.5 s around the pointer's crossing.
- Movements differ between sets, so the play tests compare what each set does, not equal movement. Lordicon's files hold several animations each, which adds to their size.
- Not measured for the other sets: Safari and Firefox. For any set: real phones, battery, slow networks.

Run it: build the package (`node tools/sdk.mjs`), then in `bench/compare`: `bun install`, `node fetch.mjs`, `node build.mjs` (sizes), `node look.mjs fluid lordicon` (does everything move?), `node run.mjs mount|all|sweep|first <rounds> 4`. Copy the `res-*-4x.json` you want to keep to `docs/bench/` as `mount.json`, `all.json` and so on, with `sizes.json`; `node results.mjs` then gathers them in `results.json`, which `node card.mjs` and the site's Benchmark page draw; the marks in `marks/` come from each project's own site and belong to them.

## Shared movements

How many icons move exactly like another icon in their set, counted on 2026-12-29:

| | Icons | Different movements | Icons that share one | Largest group |
|---|---|---|---|---|
| **phosphor-fluid** | **1,512** | **1,410** | **169 (11%)** | 6: fan, windmill, pinwheel and others that spin |
| Lucide Animated 1.0.5 | 441 | 300 | 195 (44%) | 14: currency signs and others that draw themselves in |
| Heroicons Animated 1.4.0 | 316 | 202 | 163 (52%) | 13: bolt, hashtag, currency documents and others that draw themselves in |
| Iconimate, `d72ad74` | 221 | 183 | 57 (26%) | 10: elbow arrows |
| phosphor-animated, `3a64f48` | 163 | 159 | 7 (4%) | 3: slash icons |

- Two icons share a movement when they use the same moves, amounts, timing and curves. Which part moves and the point it turns around don't count, for any set.
- The other sets are run in a page with `record.js` in place of their animation library. It writes down what each icon asks the library to do when a pointer arrives, so it doesn't matter how the icon's code is written.
- Iconimate moves some icons with code of its own. Two of those are the same only when that code and its timing are the same; the elbow arrows, for example, share one function and differ in the line it follows.
- Our icons are counted from their scores, without the way the fill travels, because the other sets have no fill to compare it with.
- When several parts move in turn, a different number of parts counts as a different movement in the other sets but not in ours. Counted their way, ours would be 165 instead of 169.
- Lordicon is not counted. Its full set is not open, and we have only its published examples.

Run it: `bun install`, `node fetch.mjs` and `node motion.mjs` in `bench/compare`, after `npm run setup` in the root of the repo. `--groups` lists the icons that share a movement, and `--show=BellIcon` prints what was recorded for an icon.
