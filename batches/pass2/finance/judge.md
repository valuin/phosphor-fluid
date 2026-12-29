# Pass 2, judge: family `finance` (83 icons)

Looked at every icon in `select`, `unselect`, `outline` and `filled`, at every filled icon again at 92 px, and at the outline in bold, light and thin.

| | Icons |
|---|---|
| Kept | 70 |
| Fixed | 13 |

## Checks after the fixes

| Check | Result |
|---|---|
| `check.mjs` regular, bold, light, thin | 0 remarks each |
| `interrupt-check.mjs` | 3,320 interruptions, 0 over 2% |
| `scan.mjs` | 0 too small, 0 too much, outline and filled |
| `duotone-check.mjs` | 664 ends, 0 over 4% |
| `specks.mjs` | 0 icons reported, down from 1 |

## Fixes

| Icon | Fault | Now |
|---|---|---|
| plus, plus-circle, plus-square | A quarter turn: halfway it was an x, "close" | The plus swells, then the circle or square answers |
| plus-minus | The plus tipped 45 degrees and stood as an x | The plus swells, the minus shrinks, the whole lifts a little |
| chart-scatter | Filled: growing dots tore black holes in the axes and in each other | Dots pop in the outline. The filled tile lifts, as the outline does |
| table | Filled: a ghost of the column divider, up to three bars | Divider and row move in the outline. The filled table lifts whole |
| bank | Filled: a white slit under the roof as it rose | The bank lifts and settles as one mass |
| infinity | Filled: shards where the line crosses itself | The filled sign rocks. The outline still flows |
| function | Filled: a stub of the f stayed on the bar while the rest was gone | The filled sign swings whole |
| empty | Filled: stubs of the slash stayed on the ring | The filled sign shrinks whole. The outline still draws its slash |
| number-eight, number-circle-eight, number-square-eight | Filled: nibs at the waist when one loop grew | The 8 grows upward, then downward, in one piece. All three the same |

## Points asked about

- **x icons, the other way round.** `x`, `x-circle`, `x-square` only shrink and swell. None passes through a plus. Kept.
- **The 30 digits.** One verb per digit, the same in plain, circle and square. Counts hold: 1 hops once, 2 twice, 3 three times. Only the eights needed work.
- **trend-\*, chart-line-up/down.** Exact mirrors in parts, signs, pivots and pour. The jab winds up by a fifth of its travel, under half a pixel at 24 px, so a rising trend does not visibly dive. Kept.
- **bank, calculator without a pour.** Right. Rising suits a bank, and nothing on the calculator says otherwise.
- **minus, minus-circle, minus-square.** Calm: the stroke shortens and the tile gives slightly. Kept.

## Still weak

- **chart-line**: the line is gone for two or three frames while it is redrawn. `flow` instead of `draw` changes only 12 pixels at 24 px, under the limit of 18, so I left it.
- **infinity, function, radical, sigma** outlines: the travelling gap of `flow` hides about half the sign midway.
- **radical, sigma** filled: the tile is empty for a moment before the sign is written.
- **number-seven, -circle-, -square-**: the 7 tips 22 to 24 degrees, slightly past upright.
- **chart-bar, chart-bar-horizontal**: the axis thins with the bars. Leaving it out tears the filled bars (below).
- **chart-line, graph** filled: a small nick where the line meets the axis, and rough joints where a node swells over its link. Visible at 92 px, not at 24 px.
- **bank**: a plain hop. The roof cannot lift when filled.
- **table, chart-scatter**: outline and filled differ. The filled parts are fused.

## Faults in the tools, with the line that shows each

1. **Tears that nothing reports.** The file as received had 0 remarks from `check.mjs`, and `specks.mjs` named only infinity:
   - `chart-scatter: 3/2/1/4/6/5 pop 60 0-88 ; all slide 0,-10 20-84 ; pour right 0-36`: black holes in the axes. The sheet calls dots 1, 2, 3, 4 and 6 solid; they are cut out of the tile.
   - `table: 3 slide 40,0 0-76 ; 2 slide 0,-12 12-86 ; pour down 4-50`: ghost bars.
   - `bank: 0 slide 0,-14 0-58 ; all squash 4 @128,216 42-88`: white slit under the roof.
   - `number-eight: 1 pop 20 @128,120 0-56 ; 0 pop 20 @128,120 24-84 ; pour right 0-36`: nibs at the waist.
2. **Bars that cannot leave their axis.** `chart-bar: 0,2,3 dip 40 @128,208 0-80 ; pour up 26-66` bites pieces out of the filled bars, and `chart-bar-horizontal: 1,2,3 pinch 40 @48,128 0-80 ; pour right 26-66` does the same.
3. **`draw` on a crossed stroke leaves the crossing behind when filled.** `function: line 1 flow 1 0-78 ; fill 1 draw 4-78 ; 0 swing 16 @128,128 30-90 ; pour right 0-36` and `empty: 1 draw 0-66 ; 0 pop -8 @128,128 30-86 ; pour out @128,128 0-36`.

## Would I ship it

Yes. The large tears are gone, and the mirrors and digit groups hold. Two small nicks remain when filled (chart-line, graph).

Images, trial lines (`t*.txt`), the fixes (`fixes.txt`) and my viewers (`grid.mjs`, `trial.mjs`) are in `judge-img/`.
