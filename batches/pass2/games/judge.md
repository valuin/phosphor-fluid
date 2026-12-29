# Judge, family `games` (73 icons)

**58 kept, 15 fixed. I would ship this family.** What is still weak is small and listed below.

## Checks on the final file

| Check | Result |
|---|---|
| `check.mjs` regular, bold, light, thin | 0 remarks in each |
| `interrupt-check.mjs` | 2,920 interruptions, 0 over 2% |
| `duotone-check.mjs` (regular) | 584 ends, 0 over 4% |
| `scan.mjs` at 24 px | 0 under 18. Over 150 only pinwheel: 168 outline, 157 filled (allowed) |
| `specks.mjs` | 6 rows, all looked at: basketball and tennis-ball (2 px, one frame), pinwheel (39 px hole, one frame), and the blinks of finn-the-human, ghost and lego-smiley (intended) |

Seen by eye. Regular: every icon in select, unselect, outline and filled; the final file again in select and unselect. Bold, light and thin: every icon in outline and unselect. The two last edits, court-basketball and disco-ball, were looked at again in all four weights.

## The icons you asked about

- **Dice:** one consistent group, kept.
- **`pinwheel`:** one full turn that eases in and out. Calm enough, kept. I tried `turn 180`, but a stub of the stick stayed on the wrong blade until the end.
- **`checkerboard`:** kept. It moves diagonally like a checkers piece, but it is plain.
- **`club`:** kept. It sways on its stem, a simple but fitting move.
- **`disco-ball`, `medal-military`:** fixed, see the table.

## Fixes

| Icon | Why |
|---|---|
| bomb | Order only: shake now stands before the swing |
| castle-turret | The filled door split in two. The tower now moves in a straight line, like the chess rook |
| court-basketball | The arcs grew around their own middle and stuck out past the side walls. They now grow from the wall |
| crown | The swelling jewels tore the filled neck. They now swell in the outline only |
| disco-ball | The outline meridian narrowed by 70% while the fill stood still, and spikes poked out below. Now the whole ball swings; 10 degrees, because 12 left the box on the left |
| golf | The ball left the box at the top |
| hockey | Order only: shake now stands before the strike |
| horse | The slide stood after the tilt, and the eye vanished in the blink |
| medal-military | A burr where the disc meets the ribbon. The medal now swings as one |
| racquet | Shaking the strings broke the filled rim |
| ranking | Stubs at the sides of the podium. The podium now rises as one and the 1 swells |
| strategy | Drawing the filled arrow left a tooth under its head. The arrow now jabs forward |
| target | Slivers around the dart. The hit now pushes the whole target |
| tree-palm | Cracks at the crown, and one leaf left the box |
| virtual-reality | Order only: slide now stands before the tilt |

### Lines, before and after

```diff
-bomb: 1 swing 14 @112,64 0-70 ; 1 blink 78 24-63 ; all shake 5,0 42-86 ; pour down-left on 3
+bomb: 1 blink 78 24-63 ; all shake 5,0 42-86 ; 1 swing 14 @112,64 0-70 ; pour down-left on 2
-castle-turret: 1 dip 60 @128,224 0-66 ; all jab 0,8 30-80 ; pour down on 1
+castle-turret: all jab 18,0 0-74 ; pour right through on 1
-court-basketball: 1 draw 0-60 ; line 3/2 pop 14 30-90 ; all pop 5 @128,128 36-86 ; pour down on 1
+court-basketball: 1 draw 0-60 ; line 3/2 pop 14 @24,128/232,128 30-90 ; all pop 5 @128,128 36-86 ; pour down on 1
-crown: all jab 0,12 0-66 ; 2/0/1 pop 25 30-90 ; pour down on 1
+crown: all jab 0,12 0-66 ; line 2/0/1 pop 25 30-90 ; fill all squash 6 @128,208 40-90 ; pour down on 1
-disco-ball: line 2 pinch 70 @112,152 0-70 ; 0,1,2,3 swing 7 @112,16 0-90 ; 6,7/4,5 pop 34 10-90 ; pour out @112,152 on 3
+disco-ball: 0,1,2,3 swing 10 @112,16 0-90 ; 6,7/4,5 pop 26 10-90 ; pour out @112,152 on 2
-disco-ball@bold: 2 pinch 70 @112,152 0-70 ; 0,1,2,3 swing 7 @112,16 0-90 ; 6,7/4,5 pop 34 10-90
+disco-ball@bold: 0,1,2,3 swing 10 @112,16 0-90 ; 6,7/4,5 pop 26 10-90
-golf: 0,1,2 jab 22,-14 0-80 ; 3,4 swing 14 @128,248 30-92 ; pour up-right through on 1
+golf: 0,1,2 jab 22,-8 0-80 ; 3,4 swing 14 @128,248 30-92 ; pour up-right through on 1
-hockey: 0,1 strike 14 @128,144 0-65 ; 2,3,4 strike -14 @128,144 0-65 ; all shake 6,0 42-78 ; pour down on 1
+hockey: all shake 6,0 42-78 ; 0,1 strike 14 @128,144 0-65 ; 2,3,4 strike -14 @128,144 0-65 ; pour down on 2
-horse: all tilt 14 @144,216 0-58 ; all slide 0,-6 10-55 ; 1 dip 90 55-90
+horse: all slide 0,-6 10-55 ; all tilt 14 @144,216 0-58 ; 1 dip 80 55-90
-medal-military: 0 swing 16 @128,152 0-90 ; pour down 4-44
+medal-military: all swing 8 @128,48 0-90 ; pour down 4-44
-racquet: all jab -8,8 0-70 ; all strike 10 @128,128 0-74 ; 3,4,5,6 shake 4,-4 40-86 ; pour up-right on 2
+racquet: all jab -10,10 0-70 ; all strike 9 @70,186 0-74 ; pour up-right on 2
-ranking: 2/0/1,3 dip 30 @128,208 0-84 ; 3 pop 24 @126,116 50-90 ; pour up on 1
+ranking: all dip -13 @128,208 0-70 ; 3 pop 40 @126,116 30-86 ; pour up on 1
-strategy: 6 draw -1 0-70 ; 5 pop 26 @164,60 46-88 ; 1,2/3,4 pop 20 10-80 ; pour up on 1
+strategy: 5,6 jab -9,-13 0-70 ; 1,2/3,4 pop 20 10-80 ; pour up on 1
-target: 0 jab -20,20 0-58 ; 2 pop 18 @128,128 30-76 ; 1 pop 8 @128,128 40-86 ; pour in @128,128 on 1
+target: all jab -9,9 0-58 ; all pop 8 @128,128 30-86 ; pour in @128,128 on 1
-tree-palm: all lean 8 @128,224 0-88 ; 0,1 swing 10 @128,104 8-90 ; 2,3 swing 13 @128,104 14-92 ; pour up 4-50
+tree-palm: all lean 6 @128,224 0-88 ; 0,1 swing 5 @128,104 8-90 ; 2,3 swing 8 @128,104 14-92 ; pour up 4-50
-virtual-reality: all tilt -7 @128,128 0-74 ; 0,2,3 slide 14,0 6-60 ; 0,2,3 slide -10,0 40-88 ; pour right 0-40
+virtual-reality: 0,2,3 slide 14,0 6-60 ; 0,2,3 slide -10,0 40-88 ; all tilt -7 @128,128 0-74 ; pour right 0-40
```

The file as I received it is `judge-img/start.txt`.

## Still weak

| Icon | Why |
|---|---|
| pinwheel | Over the size limit, and a small burr on the filled blades |
| checkerboard, club | Plain |
| diamond | A sweeping fill over a turning square looks busy |
| skull | Bits of the teeth show for a moment in select |
| joystick | A tiny notch at the foot of the stick |
| tree-palm | A hairline at the crown |
| sword | The tip goes slightly over the right edge |
| disco-ball | The small plus crosses the right edge slightly as it swells |
| court-basketball | Tiny nicks in the top and bottom edge of the filled court while the middle line is drawn |

## Tool and guide faults

1. **`check.mjs` does not see torn filled parts, and `specks.mjs` misses some.** These gave 0 remarks in `check.mjs` and were not listed by `specks.mjs`:
   - `ranking: 2/0/1,3 dip 30 @128,208 0-84 ; 3 pop 24 @126,116 50-90 ; pour up on 1`
   - `target: 0 jab -20,20 0-58 ; 2 pop 18 @128,128 30-76 ; 1 pop 8 @128,128 40-86 ; pour in @128,128 on 1`
   - `crown: all jab 0,12 0-66 ; 2/0/1 pop 25 30-90 ; pour down on 1`

   `specks.mjs` did list the old racquet, castle-turret and strategy.
2. **`check.mjs` accepts a turn that does not end on the drawing.** `pinwheel: 0,1,2,3 turn 180 @120,120 0-88 ; pour sweep @120,120 on 1` gives 0 remarks. The notes of the first pass report that `interrupt-check.mjs` does catch it, at 3%.
3. **No tool flags a `slide`, `jab` or `shake` written after a `turn`, `tilt` or `swing` on the same part.** Example: `horse: all tilt 14 @144,216 0-58 ; all slide 0,-6 10-55`. `baseball-helmet` and `football-helmet` still have this order. I left them, because it is too small to see.
4. **No tool flags ink that leaves the box.** Example: `golf: 0,1,2 jab 22,-14 0-80`.
5. **Player: a soft grey halo for a moment as the fill completes,** in `strategy` and `confetti`, at about 30 to 40% of the time. I did not find the cause.
