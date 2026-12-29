# Judge, family `people` (69 icons)

**42 kept, 27 fixed. I would ship this family.** What is still weak is small and listed below.

## Checks on the final file

| Check | Result |
|---|---|
| `check.mjs` regular, bold, light, thin | 0 remarks in each |
| `interrupt-check.mjs` | 2,760 interruptions, 0 over 2% |
| `duotone-check.mjs` (regular) | 552 ends, 0 over 4% |
| `scan.mjs` at 24 px | 0 under 18 and 0 over 150, in outline and filled |
| `specks.mjs` | 2 rows, both looked at: hands-clapping (1 px hole, one frame) and smiley (its blink, intended) |

Seen by eye. Regular: every icon in select, unselect, outline and filled; the final file again in select and unselect. Bold, light and thin: every icon in outline and unselect. After their last small edits, these ten were looked at again in light only, not in bold and thin: user-sound, user-rectangle, user-square, user-circle-dashed, person, person-simple, hand-deposit, hand-withdraw, smiley-meh, smiley-wink. The checker did run on them in all four weights.

## The groups you asked about

- **`smiley-*`:** each has its own expression. After the smiley-blank fix no face disappears.
- **`user*`, `users*`:** the plain and framed users move as one body. In filled `users` only the front person moves.
- **`person-simple-*`:** good. Run and the plain one were changed.
- **`hand-*`:** good. Deposit and withdraw are exact mirrors.
- **`gender-*`:** one idea for all; the direction and the attribute tell them apart.
- **`hands-clapping`:** the sparks now stay in the box. The hand still grazes the bottom edge at the clap.

## Fixes

| Icon | Why |
|---|---|
| gender-female | A stepped joint at the cross bar |
| gender-intersex | Bites at the joints, and the swell was too large |
| hand-deposit | The tip left the box, and an extra outline-only slide parted line from fill |
| hand-withdraw | Exact mirror of hand-deposit, same two faults |
| hands-clapping | The filled fingers tore and the sparks left the box. The sparks now pull in, then burst out to their rest place. All filled fingers move in one clause |
| person | Order only: slide now stands before the tilt |
| person-simple | A nub at the neck joint, and the slide stood after a turn |
| person-simple-run | Order only: slide now stands before the lean |
| smiley-blank | The eyes are its only features and they vanished in the blink. They now narrow without closing |
| smiley-meh | Order only: slide now stands before the tilt |
| smiley-sticker | Order only: slide now stands before the tilt |
| smiley-wink | Order only: slide now stands before the tilt |
| user | The head tilted alone, but the filled head and shoulders are one joined shape, so the neck tore. The person now leans as one body |
| user-check | Same torn neck. The filled check also had jagged ends while it was drawn, so only the outline check draws and the filled one swells |
| user-circle | The ring got thinner in the filled look and showed a step at the fill edge. The whole badge now tilts |
| user-circle-check | The filled check had jagged ends while it was drawn |
| user-circle-dashed | A tooth under the head, and the dashes left the box |
| user-gear | Same torn neck |
| user-list | Same torn neck, and a white hairline in the shoulder base |
| user-plus | The plus left the box |
| user-rectangle | A sliver under the head and a broken frame base |
| user-sound | Same torn neck. The first wave ran into the second and the outer one left the box |
| user-square | A sliver under the head and a broken frame base |
| user-switch | Slivers under the shrinking head, and outline and fill moved differently |
| users | Ink left the box at both sides. The filled back person stays still, because moving them tears |
| users-four | Heads collided and filled necks tore |
| users-three | Heads collided |

### Lines, before and after

```diff
-gender-female: 0,1,2 jab 0,13 0-78 ; 2 pinch -35 @128,208 30-86 ; pour down 0-40
+gender-female: 0,1,2 jab 0,8 0-78 ; 1,2 pop 12 @128,168 30-86 ; pour down 0-40
-gender-intersex: 0,1,2,3,4 pop 8 @120,112 0-70 ; 3,4 pop 22 @163,77 10-80 ; 1,2 pop 22 @120,168 20-90 ; pour out @120,112 0-40
+gender-intersex: 0,1,2,3,4 pop 8 @120,112 0-70 ; 3,4 pop 12 @163,77 10-80 ; 1,2 pop 12 @120,168 20-90 ; pour out @120,112 0-40
-hand-deposit: all jab 0,-12 0-72 ; line 0,1 slide 0,-4 24-84 ; pour up through on 1
+hand-deposit: all jab 0,-9 0-72 ; pour up through on 1
-hand-withdraw: all jab 0,12 0-72 ; line 0,4 slide 0,4 24-84 ; pour down through on 1
+hand-withdraw: all jab 0,9 0-72 ; pour down through on 1
-hands-clapping: 3,4,8 strike 7 @80,208 0-70 ; 5,6,7 strike -7 @148,184 0-70 ; 0,1,2 pop 22 @168,72 30-86 ; pour out @128,128 on 1
+hands-clapping: line 3,4,8 strike 5 @80,208 0-70 ; line 5,6,7 strike -5 @148,184 0-70 ; fill 3,4,5,6,7,8 strike 5 @80,208 0-70 ; 0,1,2 pop -26 @164,76 0-66 ; pour out @128,128 on 1
-hands-clapping@bold: 0,1,5 strike 7 @80,200 0-70 ; 2,3,4 strike -7 @148,176 0-70
+hands-clapping@bold: 0,1,5 strike 5 @80,200 0-70 ; 2,3,4 strike -5 @148,176 0-70
-person: 0 tilt 14 @128,64 0-66 ; all slide 0,-10 14-80 ; pour up on 2
+person: all slide 0,-10 14-80 ; 0 tilt 14 @128,64 0-66 ; pour up on 1
-person-simple: 3 swing 12 @128,112 0-90 ; all slide 0,-9 6-70 ; pour up on 2
+person-simple: all slide 0,-10 6-70 ; 3 swing 8 @128,108 0-90 ; pour up on 1
-person-simple-run: all jab 22,0 0-80 ; all lean 8 @128,232 0-70 ; all slide 0,-12 20-70 ; pour right through on 1
+person-simple-run: all jab 22,0 0-80 ; all slide 0,-12 20-70 ; all lean 8 @128,232 0-70 ; pour right through on 1
-smiley-blank: 1,2 slide -22,0 0-70 ; all slide -8,0 10-76 ; 1,2 dip 90 50-86
+smiley-blank: 1,2 slide -22,0 0-70 ; all slide -8,0 10-76 ; 1,2 dip 64 50-86
-smiley-meh: 2,3 slide 11,-12 0-76 ; 1 tilt -13 8-80 ; all slide 0,7 14-84
+smiley-meh: 2,3 slide 11,-12 0-76 ; all slide 0,7 14-84 ; 1 tilt -13 8-80
-smiley-sticker: all tilt -14 @188,188 0-87 ; all slide 6,-11 0-87 ; 2,3 slide 9,8 12-78 ; pour down-right on 1
+smiley-sticker: all slide 6,-11 0-87 ; all tilt -14 @188,188 0-87 ; 2,3 slide 9,8 12-78 ; pour down-right on 2
-smiley-wink: 2 pinch -45 4-62 ; 3 tilt -10 0-74 ; all slide 7,-5 8-80 ; pour out @164,108 on 1
+smiley-wink: 2 pinch -45 4-62 ; all slide 7,-5 8-80 ; 3 tilt -10 0-74 ; pour out @164,108 on 1
-user: 0 tilt 15 @128,160 0-79 ; 0 dip 12 @128,160 8-57 ; line 1 pinch -8 @128,160 24-84
+user: 0,1 lean 8 @128,208 0-79 ; 0,1 dip 9 @128,208 8-57
-user-check: 0 tilt 12 @108,160 0-60 ; 2 draw 10-78 ; 2 pop 22 @216,160 44-90 ; pour right on 2
+user-check: 0,1 lean 9 @108,200 0-60 ; line 2 draw 10-78 ; 2 pop 16 @240,144 44-90 ; pour right on 2
-user-circle: 1 tilt -18 @128,160 0-76 ; 1 pop 12 @128,160 10-80 ; 0,2 pop 5 @128,128 24-86
+user-circle: all tilt -14 @128,128 0-80
-user-circle-check: 3 draw 0-70 ; 0 tilt -16 @128,160 10-80 ; 0,1,2 pop 5 @128,128 40-88 ; pour up-right on 1
+user-circle-check: line 3 draw 0-70 ; fill 3 pop 24 @208,56 0-70 ; 0 tilt -16 @128,160 10-80 ; 0,1,2 pop 5 @128,128 40-88 ; pour up-right on 1
-user-circle-dashed: 1/4/2 pop 30 @128,128 0-88 ; 0 tilt -16 @128,160 20-86 ; pour sweep @128,128 on 1
+user-circle-dashed: 1/4/2 pop 22 @128,128 0-88 ; pour sweep @128,128 on 1
-user-gear: 2,3,4,5,6,7,8 turn 180 @224,136 0-84 ; 0 tilt 12 @108,160 8-80 ; pour sweep @224,136 on 1
+user-gear: 2,3,4,5,6,7,8 turn 180 @224,136 0-84 ; 0,1 lean 9 @108,200 8-80 ; pour sweep @224,136 on 1
-user-gear@bold: line 2,3,4,5,6 turn 360 @220,136 0-84 ; 0 tilt 12 @104,160 8-80
+user-gear@bold: line 2,3,4,5,6 turn 360 @220,136 0-84 ; 0,1 lean 9 @104,200 8-80
-user-list: 1/2/3 pinch 70 @left 0-80 ; 0 tilt 12 @80,144 30-86 ; 0,4 pop 8 @80,192 30-86 ; pour right on 1
+user-list: 1/2/3 pinch 70 @left 0-80 ; 0,4 lean 8 @80,192 30-86 ; pour right on 1
-user-plus: 0,1 pop 22 @224,136 0-70 ; 2,3 pop 10 @108,200 14-82 ; pour out @224,136 on 1
+user-plus: 0,1 pop 18 @236,136 0-70 ; 2,3 pop 10 @108,200 14-82 ; pour out @224,136 on 1
-user-rectangle: 0 tilt 18 @128,160 0-76 ; 0,2 pop 10 @128,208 8-80
+user-rectangle: 0,2 lean 9 @128,208 0-76 ; 0,2 dip -9 @128,208 0-76
-user-sound: 0 tilt 9 @108,168 0-60 ; 2/3 slide 12,0 10-84 ; 2/3 pop 20 10-84 ; pour right on 2
+user-sound: 0,1 dip 11 @108,208 0-60 ; 2/3 slide 6,0 10-84 ; 2/3 pop 16 10-84 ; pour right on 2
-user-square: 0 tilt -18 @128,160 0-76 ; 0,2 pop 10 @128,216 8-80
+user-square: 0,2 lean -9 @128,216 0-76 ; 0,2 dip -9 @128,216 0-76
-user-switch: line 2,3,4,5 strike 16 @128,128 0-76 ; fill all strike 16 @128,128 0-76 ; 0 pop -22 @128,120 10-74 ; pour sweep @128,128 on 1
+user-switch: all strike 18 @128,128 0-76 ; pour sweep @128,128 on 1
-user-switch@bold: line 1,2,3,4 strike 16 @128,128 0-76 ; 0 pop -22 @128,120 10-74
+user-switch@bold: all strike 18 @128,128 0-76
-users: 0,1 slide -10,0 0-76 ; line 2,3 slide 8,0 10-84
+users: 0,1 lean -9 @84,208 0-76 ; line 2,3 lean 7 @200,208 10-84
-users-four: 1/4/2/0 pop 26 @bottom 0-86
+users-four: 1/4/2/0 dip 30 @bottom 0-86
-users-four@bold: line 1/3/2/0 pop 26 @bottom 0-86
+users-four@bold: line 1/3/2/0 dip 30 @bottom 0-86
-users-three: 1,5 slide -11,-9 0-68 ; 0,4 slide 11,-9 11-76 ; 2,3 pop 17 @128,216 25-91
+users-three: 1,5 slide -11,-9 0-68 ; 0,4 slide 11,-9 6-74 ; 2,3 pop 9 @128,216 8-78
-users-three@bold: line 3 slide -11,-9 0-68 ; line 2 slide 11,-9 11-76 ; 0,1 pop 17 @128,216 25-91
+users-three@bold: line 3 slide -11,-9 0-68 ; line 2 slide 11,-9 6-74 ; 0,1 pop 9 @128,216 8-78
```

The file as I received it is `judge-img/start.txt`.

## Still weak

| Icon | Why |
|---|---|
| users | The filled back person stands still while the outline one leans |
| user-check, user-circle-check | The outline check is almost gone for a moment while it is drawn |
| person-simple | A tiny nub at the neck joint |
| gender-female | A loose bit of stem shows under the tile for a moment, because the outline is larger than the tile. Its siblings do this too |
| hands-clapping | 1 px hole for one frame, and the hand grazes the bottom edge |

## Tool and guide faults

1. **`check.mjs` does not see torn filled parts, and `specks.mjs` misses some.** Both of these tear, and neither tool lists them:
   - `user-square: 0 tilt -18 @128,160 0-76 ; 0,2 pop 10 @128,216 8-80`
   - `user-switch`, with the head clause `0 pop -22 @128,120 10-74`
2. **Compiler: the same move on joined parts tears when it is split over two clauses.** `hands-clapping: 0,1,2,3,4,8 strike 5 @80,208 0-70 ; fill 5,6,7 strike 5 @80,208 0-70` tears. `fill 3,4,5,6,7,8 strike 5 @80,208 0-70` is clean. The guide should say: name all joined parts in one clause.
3. **Compiler: a filled part can double.** `user-circle: 1 tilt -18 @128,160 0-76 ; 1 pop 12 @128,160 10-80 ; all pop 5 @128,128 24-86` shows the filled head twice. With `0,2 pop 5` instead of `all`, the ring gets thinner.
4. **`draw` on a solid filled part gives jagged ends.** `user-check`, clauses `2 draw 10-78 ; 2 pop 22 @216,160 44-90`. Use `line 2 draw`.
5. **No tool flags a `slide`, `jab` or `shake` written after a `turn`, `tilt` or `swing` on the same part.** It then moves in the turned frame, as in `person-simple: 3 swing 12 @128,112 0-90 ; all slide 0,-9 6-70`. `person-simple-bike` still has this order. I left it, because it is too small to see.
