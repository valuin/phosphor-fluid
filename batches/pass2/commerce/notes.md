# commerce: pass 2 notes

File: `src/scores/commerce.txt`. Original kept as `before.txt` in this folder.

## Counts

| | |
|---|---|
| Looked at (select and unselect; filled large where the speck tool or my eye saw trouble) | 176 of 176 |
| Given a `pour` | 125 |
| No pour, by decision | 51: buildings, clothes, hats, rigid furniture and tools, whole foods, bank notes, logos (the last row of the route table). Listed below |
| Motion rewritten (clauses added, removed or replaced) | 112 |
| Amounts or times changed only | 54 |
| Motion kept, pour only | 10: avocado, binoculars, bowl-food, bread, egg-crack, eyeglasses, potted-plant, shopping-bag-open, tag-chevron, tag-simple |

Checks, all run on the final file:

- `check.mjs`: 0 remarks in regular, bold, light and thin.
- `interrupt-check.mjs`: 176 icons, 7040 interruptions, over 2%: 0.
- `scan.mjs` at 24 px: too small 0 outline, 0 filled (original: 15 and 18). Too much: windmill 160 outline, fan 199 and windmill 212 filled (original: 16 and 10). Reason: the blades turning is the meaning, and any turn past 45 degrees changes the same pixels, so a smaller turn does not lower the number.
- `specks.mjs` filled: 11 named, none a real speck at icon size (original: 27). See "Still weak".

Weight lines: all 23 kept and brought along. `currency-ngn@bold` rewritten for the new idea (bold has one bar). `coffee@bold`, `trademark@bold`, `dresser@bold`, `jar@bold`, `backpack@bold`, the five building lines got the regular line's new clause or amounts.

No pour: avocado, baseball-cap, beanie, belt, binoculars, building, building-apartment, building-office, buildings, cash-register, chair, cheese, chef-hat, city, coat-hanger, coffee-bean, cookie, cowboy-hat, crane, crane-tower, currency-eth, desk, dress, dresser, egg, egg-crack, eyeglasses, factory, fork-knife, high-heel, hoodie, ladder, money, money-wavy, office-chair, onigiri, orange, pants, pepper, pipe-wrench, pix-logo, rug, scales, shirt-folded, sneaker, sock, stool, storefront, sunglasses, t-shirt, wrench.

## Routes by group

| Group | pour |
|---|---|
| bags, baskets, carts, backpack, jars, toolbox, popcorn, piggy-bank, gift, hamburger, cardholder, oven, bowl-food | `up`: goods, on the lift, the lid or the coin |
| beer, brandy, wine, martini, champagne, cheers, pint-glass, coffee, tea-bag, bowl-steam, cooking-pot, bathtub | `up wet` |
| axe, hammer, gavel, knife, boot, hard-hat, hand-coins, call-bell, armchair, couch, seatbelt, coins, package, receipts, cherries | `down`, on the landing |
| shower, towel, pizza, popsicle, ice-cream | `down wet` (`down-left wet` for the shower): it rains, drips or hangs |
| baby-carriage, bulldozer, tractor, truck-trailer, coin-vertical, tire, sneaker-move, tag-chevron, tag-simple, yarn | `right through`, on the drive or roll |
| needle, pipe | `down-left through`, `up-right through`: the way the thread or the water goes |
| shovel, screwdriver, broom, hair-dryer | the way the tool works |
| fan, windmill, washing-machine | `sweep` on the turn |
| lamp, lamp-pendant, solar-panel, orange-slice | `out` from the bulb, the sun, the centre |
| currencies (not eth), trademarks | `out @128,128 0-36`: the coin lands, then the sign acts on it |
| picnic-table | `right 0-36`: a symbol tile |
| door, door-open, barn | `right`, from the hinge |
| garage, warehouse | `down 34-72`: the fill follows the door back down |
| grains, potted-plant, carrot, bread, nuclear-plant, stairs, ladder-simple, balloon, coin | `up` or `up-right`: grows, rises, climbs |
| cigarette, cigarette-slash | `left`: it burns from the tip |
| barcode, credit-card, contactless-payment, ticket, invoice, farm, bridge, car-battery, wallet | `right`: scanned, swiped, read, crossed, charged |
| tag | `down-right`, away from the string hole, on the swing |

## Rewritten motions

| Icon | Now | Why |
|---|---|---|
| backpack | `all slide 0,-10 0-65 ; 2 dip -28 @128,60 0-55 ; all swing 7 @128,20 10-90 ; pour up on 1` | zip slid 39 in outline while filled hopped; one hop and swing in both |
| bag-simple | `all slide 8,-14 0-80 ; all tilt 12 @128,25 0-80 ; pour up on 1` | amounts and times brought to the caps |
| balloon | `all slide 6,-16 0-86 ; all swing -10 @128,112 0-90 ; 2 swing 18 @128,200 14-90 ; pour up on 1` | 4 clauses, blinked, ran past 90% |
| barcode | `line 4/7/6/5 dip 50 0-80 ; line 0,1,2,3 pop -8 @128,128 30-88 ; fill all pop -7 @128,128 20-84 ; pour right on 1` | corner brackets went four ways in filled (7 clauses); the filled bars are one fused cut-out, so filled presses in whole |
| barn | `line 2,3,4 pinch 45 @72,160 0-88 ; fill 5 pop 40 0-60 ; fill all squash 6 @128,200 26-84 ; pour right on 1` | filled X door is four fused triangles and tore when squeezed; door blinked. Filled pops the loft window and settles |
| baseball-cap | `all slide 5,-7 0-84 ; all tilt -15 @48,141 0-84` | amounts and times brought to the caps |
| bathtub | `4 swing 12 @56,104 0-70 ; 2 slide 0,-14 24-86 ; pour up wet 16-62` | collapsed (50), ran past 90% |
| beer-bottle | `all slide -2,-10 8-80 ; all tilt 18 @128,128 0-84 ; pour up wet on 2` | whole-icon tilt 31, cap 18 |
| belt | `0 tilt 40 @184,128 0-56 ; 6 slide 24,0 12-86 ; 0 swing -12 @184,128 46-90` | ran past 90% |
| bowl-steam | `1,2,3 slide 0,-16 0-80 ; 3/2/1 lean 18 @128,88 0-88 ; pour up wet on 1` | steam blinked and ran to 100%; wisps rise together and lean in turn (coffee: the cup lifts for a sip) |
| brandy | `all tilt 11 @128,209 0-84 ; 3 tilt -11 @128,88 0-84 ; 3 swing 7 @128,88 44-90 ; pour up wet on 1` | ran past 90%, separate line and fill sets |
| bridge | `line 2 flow 1 0-80 ; line 4/3 dip 50 @128,168 10-84 ; all jab 0,8 24-84 ; pour right 8-56` | cable was drawn away (only towers left); filled moved 5 px. A gap runs along the cable and the deck dips under the load |
| building | `7/8/5/6/3/4 blink 95 0-90 ; 7/8/5/6/3/4 pop 42 0-90 ; all dip -7 @128,232 0-62` | windows alone were 5 to 14 px at 24 px; the building also rises 7% while they light |
| building-apartment | `6/9/5/8/7/4/3/2 blink 95 0-90 ; 6/9/5/8/7/4/3/2 pop 40 0-90 ; all dip -7 @128,216 0-62` | windows alone were 5 to 14 px at 24 px; the building also rises 7% while they light |
| building-office | `6,7/4,5 blink 95 0-88 ; 6/7/4/5 pop 45 0-88 ; all dip -7 @128,216 0-62` | windows alone were 5 to 14 px at 24 px; the building also rises 7% while they light |
| buildings | `5/6/4/3 blink 90 0-88 ; 5/6/4/3 pop 55 0-88 ; all dip -7 @128,216 0-62` | windows alone were 5 to 14 px at 24 px; the building also rises 7% while they light |
| bulldozer | `2,5 tilt -20 @192,176 0-62 ; all jab 12,0 20-88 ; all shake 0,3 0-30 ; pour right through on 2` | 4 clauses, ran past 90% |
| cake | `3 lean 28 @128,72 0-88 ; 3 dip -28 @128,72 8-70 ; all squash 5 @128,216 0-60 ; pour up on 2` | four clauses on the flame alone; flame leans and stretches once, cake settles |
| car-battery | `2 pop 40 0-50 ; 0,1 pop 40 20-70 ; all shake 9,0 26-84 ; pour right on 2` | 7 clauses with three blinks; signs pop minus then plus, case jolts |
| cardholder | `line 2 slide 0,-16 8-76 ; fill all slide 0,-16 8-76 ; all tilt -6 @128,200 8-78 ; pour up on 1` | card slides out and the holder tips; filled moves whole (the card line left hairlines) |
| carrot | `all jab 12,-12 0-78 ; 2 tilt 14 @184,72 14-80 ; 3 tilt -14 @184,72 14-80 ; pour up-right on 1` | 5 clauses |
| cash-register | `2/6/7 pop 45 0-56 ; 8 dip -50 @100,64 28-84 ; all shake 4,0 38-80` | 4 clauses, blinked |
| champagne | `0,1,2,6 tilt -10 @120,240 0-74 ; 5/3/4 slide 0,-16 10-88 ; 5/3/4 pop 30 10-88 ; pour up wet on 1` | 6 clauses, blinked, ran past 90% |
| cheers | `3,4,5,7 tilt -8 @64,204 0-60 ; 0,1,2,6 tilt 8 @192,228 0-60 ; 8,9,10,11 pop 35 40-88 ; pour up wet 20-58` | 8 clauses, sparks blinked. Glasses part, clink on the way back, sparks pop on the clink |
| cigarette | `2,3 slide 0,-16 0-84 ; 3/2 lean 20 @188,104 0-88 ; pour left 8-58` | 7 clauses, smoke blinked; wisps rise together and lean in turn |
| cigarette-slash | `3 draw 0-60 ; 1,2 dip 50 @188,104 22-82 ; all shake 6,0 42-88 ; pour left 8-58` | 6 clauses, collapsed (55), blinked |
| city | `6,8/5,7/4,9 blink 96 0-90 ; 6,8/5,7/4,9 dip 70 @bottom 0-90 ; all dip -7 @128,216 0-62` | windows alone were 5 to 14 px at 24 px; the building also rises 7% while they light |
| coffee | `0,1,2 slide 0,-14 0-80 ; 0/1/2 lean 20 @120,56 0-88 ; 4,5 slide 0,-8 14-70 ; pour up wet on 1` | steam blinked and ran to 100%; wisps rise together and lean in turn (coffee: the cup lifts for a sip) |
| coffee-bean | `all jab 0,-16 0-72 ; all swing 12 @128,128 14-90` | ran past 90% |
| coin | `all slide 0,-24 0-78 ; all tilt -12 @128,128 6-80 ; pour up on 1` | whole-icon slide over 26, ran past 90% |
| coin-vertical | `all slide 10,0 0-80 ; all tilt 9 @104,224 0-80 ; pour right through on 1` | slide 29 over the cap, ran to 100%; a shorter roll (scan read 168) |
| coins | `line 0,1,2 slide 0,-22 0-64 ; line 3,4,5,6 squash 6 @160,208 38-88 ; fill all slide 0,-14 0-60 ; fill all squash 5 @128,208 38-88 ; pour down 24-60` | ran to 100%; filled coins are one fused mass and left slivers, so filled lifts and settles whole |
| cooking-pot | `3,4,5 shake 0,4 0-80 ; 0,2/1 dip 70 @bottom 0-80 ; pour up wet 6-56` | collapsed (83), blinked, ran past 90% |
| cowboy-hat | `all slide 6,-9 0-82 ; all tilt -16 @75,166 0-86` | amounts and times brought to the caps |
| currency-btc | `2,3 slide 0,12 0-60 ; 4,5 slide 0,-12 0-60 ; 6 pop 12 @128,128 26-84 ; pour out @128,128 0-36` | collapsed or spun (dips of 84 to 91, pinches of 60 to 86), line and fill differed; the sign makes one move on its coin, the coin pours out first |
| currency-circle-dollar | `line 0,1,3 tilt 26 @128,128 0-66 ; line 0,1,3 pop 16 @128,128 26-84 ; fill all tilt 14 @128,128 0-66 ; fill all pop 6 @128,128 26-84 ; pour out @128,128 0-36` | whole icon spun 360 in both drawings; the sign rocks and pops on its coin |
| currency-cny | `0 slide 0,14 0-60 ; 1,2,3 slide 0,6 14-76 ; pour out @128,128 0-36` | same idea, smaller (the top bar fell 25), ends by 76% |
| currency-dollar | `0 dip 36 @128,128 0-66 ; 1 pop 13 @128,128 26-84 ; pour out @128,128 0-36` | collapsed or spun (dips of 84 to 91, pinches of 60 to 86), line and fill differed; the sign makes one move on its coin, the coin pours out first |
| currency-dollar-simple | `0 slide 0,12 0-60 ; 1 slide 0,-12 0-60 ; 2 pop 13 @128,128 26-84 ; pour out @128,128 0-36` | collapsed or spun (dips of 84 to 91, pinches of 60 to 86), line and fill differed; the sign makes one move on its coin, the coin pours out first |
| currency-eth | `all slide 0,-12 0-80 ; all tilt 16 @128,128 0-86` | whole-icon tilt 23, cap 18 |
| currency-eur | `0/1 jab 18,0 0-72 ; 2 pop 12 @128,128 28-86 ; pour out @128,128 0-36` | collapsed or spun (dips of 84 to 91, pinches of 60 to 86), line and fill differed; the sign makes one move on its coin, the coin pours out first |
| currency-gbp | `0 jab 18,0 0-64 ; 1 tilt -11 @84,208 24-86 ; pour out @128,128 0-36` | collapsed or spun (dips of 84 to 91, pinches of 60 to 86), line and fill differed; the sign makes one move on its coin, the coin pours out first |
| currency-inr | `1/0 jab 22,0 0-72 ; 2 pop 16 @128,128 28-86 ; pour out @128,128 0-36` | collapsed or spun (dips of 84 to 91, pinches of 60 to 86), line and fill differed; the sign makes one move on its coin, the coin pours out first |
| currency-jpy | `1/0 pinch 38 @128,152 0-66 ; 3 dip -24 @128,136 20-84 ; pour out @128,128 0-36` | collapsed or spun (dips of 84 to 91, pinches of 60 to 86), line and fill differed; the sign makes one move on its coin, the coin pours out first |
| currency-krw | `0,1 dip 20 @128,200 0-62 ; 0,1 pop 9 @128,128 26-84 ; pour out @128,128 0-36` | filled collapsed (86); bar pinched alone left hairlines in the W, so W and bar crouch together |
| currency-ngn | `0,1 pinch 32 @128,128 0-66 ; 0,1,2 pop 11 @128,128 26-84 ; pour out @128,128 0-36` | filled jabbed and shook as a whole; bars pull in, sign pops |
| currency-rub | `0 jab 14,0 0-64 ; 1 tilt 7 @88,216 24-86 ; pour out @128,128 0-36` | collapsed or spun (dips of 84 to 91, pinches of 60 to 86), line and fill differed; the sign makes one move on its coin, the coin pours out first |
| desk | `4,5,6 slide 0,14 0-76 ; 2 dip -22 @128,72 0-76 ; 5/6 pinch -40 20-86` | 6 to 8 px at 24 px; drawers and body answer the handles |
| door | `2 slide 0,10 0-40 ; 1,2 pinch 36 @56,224 8-88 ; pour right on 2` | collapsed (42), ran past 90% |
| dresser | `1/2/0 pop 60 0-80 ; 1/2/0 slide 0,10 0-80 ; all squash 6 @128,224 30-88` | 6 to 8 px at 24 px; drawers and body answer the handles |
| factory | `0/1 blink 80 10-86 ; all squash 6 @128,216 0-44 ; all squash 6 @128,216 38-84` | 7 px at 24 px; pumps twice while the windows light |
| fan | `1,2,3 turn 360 @128,128 0-88 ; pour sweep @128,128 on 1` | ran past 90% |
| farm | `line 3/4/5 flow 1 0-84 ; line 2/1/0 flow 1 10-88 ; fill 3,4 slide -18,0 0-84 ; pour right 6-56` | blinked, ran past 90%, separate line and fill sets |
| garage | `line 2,3,4 dip 60 @128,136 0-84 ; fill 3 dip 60 @128,136 0-84 ; fill all squash 4 @128,200 30-84 ; pour down 34-72` | filled door cannot move (fused, see tool faults); divider shortens and the building settles, fill follows the door back down |
| gavel | `all strike 18 @64,192 0-76 ; pour down on 1` | whole-icon strike 21, cap 18 |
| gift | `0,3,4 slide 0,-14 18-84 ; 3 tilt 16 @128,80 0-62 ; 4 tilt -16 @128,80 0-62 ; pour up on 1` | separate line and fill sets |
| grains-slash | `1 draw 0-62 ; all shake 6,0 34-86 ; pour up 6-50` | amounts and times brought to the caps |
| hamburger | `0 slide 0,-20 0-72 ; 2 slide 0,-11 8-76 ; 1 slide 0,-6 16-82 ; pour up on 1` | 4 clauses, ran past 90% |
| hammer | `all strike 22 @60,196 0-80 ; all shake 0,4 40-80 ; pour down on 1` | whole-icon strike 24, cap 18 |
| handbag | `all slide 0,-14 0-78 ; all swing 12 @128,34 0-90 ; pour up on 1` | ran past 90% |
| handbag-simple | `1 dip -24 @128,72 0-56 ; all slide 0,-16 0-68 ; all tilt 8 @128,24 10-74 ; pour up on 2` | collapsed (40), ran past 90% |
| hard-hat | `all slide 0,-14 0-46 ; all jab 0,10 36-78 ; pour down on 2` | ran past 90% |
| high-heel | `all slide 8,0 10-65 ; all tilt 16 @212,196 0-55 ; all jab 0,7 50-85` | amounts and times brought to the caps |
| hoodie | `all swing 9 @128,40 0-90 ; 3 swing 16 @112,79 10-90 ; 2 swing -16 @144,79 14-90` | 5 clauses on the strings; swings from the hanger like the other clothes, strings follow |
| invoice | `line 4/5/6 draw 0-70 ; fill 3,4,5,6 slide 0,8 0-56 ; 0,1,2 pop 22 @48,88 36-88 ; pour right 6-50` | table lines drawn in filled tore the table; lines are drawn in outline only, the sum pops in both |
| jar | `line 1,2,3 slide 0,-20 0-68 ; line 1,2,3 tilt -14 @128,40 12-66 ; fill all slide 0,-10 0-60 ; fill all tilt -8 @128,232 6-66 ; pour up on 1` | lid lift left three white teeth in the filled neck; lid is outline only, the filled jar tips |
| jar-label | `line 1,2,3 slide 0,-14 0-62 ; line 1,2,3 tilt 9 @128,40 10-60 ; line 4/5 draw 20-88 ; fill all slide 0,-10 0-60 ; fill all tilt 8 @128,232 6-66 ; pour up on 1` | lid lift left three white teeth in the filled neck; lid is outline only, the filled jar tips |
| ladder-simple | `4/3/2 slide 0,14 0-84 ; all jab 0,-8 30-88 ; pour up on 1` | rungs press in turn, ladder answers (was 16 px) |
| lamp | `3 stretch 0,22 @top 0-42 ; 3 swing 14 @200,152 36-90 ; 0 pop 8 @128,152 30-84 ; pour out @128,152 14-50` | 4 clauses, blinked, ran past 90% |
| lamp-pendant | `all swing 12 @128,16 0-90 ; 1 pop 18 @128,176 20-78 ; pour out @128,176 on 2` | blinked, ran past 90% |
| martini | `all tilt 10 @128,144 0-80 ; line 3 tilt -10 @128,72 0-80 ; pour up wet on 1` | amounts and times brought to the caps |
| money-wavy | `all slide 0,-16 0-78 ; all lean 12 @128,128 0-90` | ran past 90% |
| needle | `all jab -14,14 0-48 ; all jab -22,22 40-90 ; pour down-left through on 2` | ran past 90% |
| nuclear-plant | `0,1 slide 14,-10 0-86 ; 0,1 lean 16 @128,56 4-90 ; pour up on 1` | blinked, ran past 90% |
| office-chair | `2,3 pinch 46 @128,168 0-78` | collapsed to a strip (64 twice); one swivel of 46 |
| orange | `all slide -20,0 0-76 ; all tilt -18 @128,152 0-76 ; 1,2 swing 16 @128,72 22-90` | ran past 90% |
| orange-slice | `all swing 18 @128,88 0-90 ; pour out @128,88 6-50` | ran past 90% |
| oven | `1/2/3 pop 40 0-60 ; 4 dip 60 @128,184 16-88 ; pour up on 2` | collapsed (75), blinked, ran past 90% |
| package | `all slide 0,-18 0-58 ; all squash 5 @128,232 40-86 ; line 3 draw 4-80 ; pour down 22-58` | ran past 90% |
| picnic-table | `0,1,2,3 slide 0,-10 0-42 ; 0,1,2,3 squash 6 @128,192 34-84 ; pour right 0-36` | 4 clauses, ran past 90% |
| piggy-bank | `3 swing 26 @32,120 0-90 ; 0 dip 90 25-60 ; 1 slide 0,14 0-55 ; all squash 5 @136,216 30-88 ; pour up on 3` | 4 clauses, collapsed (90), ran past 90% |
| pint-glass | `all slide 0,-16 0-58 ; all tilt -12 @128,200 10-66 ; pour up wet on 1` | ran past 90% |
| pipe | `3 pop 20 @80,184 0-45 ; line 0,1 pop 14 @108,108 20-66 ; 2 pop 20 @184,80 42-88 ; fill all pop 6 @128,128 20-66 ; pour up-right through 4-62` | whole pipe shook; a swell runs from inlet to outlet, filled swells whole on the middle beat (the elbow is fused) |
| pix-logo | `all tilt 16 @128,128 0-72 ; all pop 8 @128,128 26-84` | whole-icon 180 turn; rocks and pops |
| popcorn | `all squash 6 @128,216 0-32 ; 3 jab 0,-16 16-72 ; 3 pop 14 @128,80 16-74 ; pour up on 2` | 4 clauses, ran past 90% |
| seatbelt | `line 1 draw 0-70 ; all jab -5,8 34-86 ; pour down on 2` | ran past 90%, separate line and fill sets |
| shopping-cart | `all jab 20,0 0-86 ; all tilt -8 @92,204 14-76 ; pour up on 1` | ran past 90% |
| shopping-cart-simple | `all jab 20,0 0-86 ; all tilt -8 @88,216 14-76 ; pour up on 1` | ran past 90% |
| shower | `0,1,2,3 slide -16,16 0-80 ; 3/2,1/0 pop -40 12-88 ; pour down-left wet on 1` | drops blinked; they fall together and shrink in turn |
| sneaker | `all slide -10,-8 0-68 ; all tilt 9 @230,200 0-68 ; all squash 5 @128,200 50-88` | ran past 90% |
| sneaker-move | `0,1 jab 16,0 0-72 ; 0,1 tilt 10 @184,208 10-66 ; 2/3 slide -16,0 14-78 ; pour right through on 1` | 5 clauses, blinked, ran past 90% |
| solar-panel | `5 pop 20 @128,104 0-70 ; 0/1/2/3/4 pop 36 0-84 ; 0/1/2/3/4 blink 80 0-84 ; pour out @128,104 6-56` | 4 clauses, blinked, ran past 90% |
| solar-roof | `line 5/1/2 draw 0-80 ; all squash 6 @128,192 10-80 ; pour down 6-50` | outline drew, filled shook; panel lines are drawn in outline and the roof settles in both |
| stairs | `all jab 6,-8 0-46 ; all jab 8,-12 38-88 ; pour up-right 4-66` | steps were drawn in outline while filled hopped; two climbing hops in both, fill climbs with them |
| stool | `all tilt -12 @64,224 0-48 ; all tilt 8 @192,224 40-86` | ran past 90% |
| storefront | `line 2/3/4 dip 30 @top 20-88 ; all slide 0,-8 0-48 ; all squash 6 @128,216 38-84` | awning scallops left notches in filled; whole shop hops, scallops flap in outline only |
| sunglasses | `all slide 0,-16 0-48 ; all tilt -6 @128,136 0-46 ; line 4/3 draw 34-88` | 4 clauses, ran past 90% |
| t-shirt | `all swing 12 @128,40 0-90 ; all dip -6 @128,40 14-70` | ran past 90% |
| tag | `all slide 0,-8 0-40 ; all swing 16 @84,84 0-90 ; pour down-right on 2` | ran past 90% |
| ticket | `all slide 0,-8 10-60 ; all tilt -8 @96,128 0-66 ; 0 draw 14-84 ; pour right 10-56` | amounts and times brought to the caps |
| tip-jar | `line 1,2,3 slide 0,-12 0-48 ; 4,5,6 jab 0,14 14-70 ; 4,5,6 pop 16 @128,144 34-84 ; pour up on 2` | 5 clauses, ran to 100%; lid lifts in outline, the coin sign drops in and pops |
| tire | `3,4 slide 0,12 0-66 ; all slide 10,0 0-70 ; all tilt 5 @128,224 0-66 ; pour right through on 2` | 5 clauses, tread blinked; rolls a short way, tread marks shift |
| toolbox | `2/3 slide 0,-16 0-56 ; all slide 0,-14 34-88 ; pour up on 2` | ran past 90% |
| tote-simple | `all slide -8,-12 0-78 ; all tilt -10 @128,24 0-82 ; pour up on 1` | ran past 90% |
| tractor | `all shake 0,3 0-40 ; all slide 12,0 14-88 ; all tilt -6 @68,172 16-76 ; pour right through on 2` | 4 clauses, ran past 90% |
| trademark | `1,2/3 slide 0,-18 0-78 ; 0 pop 7 @128,128 30-86 ; pour out @128,128 0-36` | letters hop in turn, coin answers (was 10 px) |
| truck-trailer | `all jab 14,0 0-88 ; all tilt -4 @56,184 10-78 ; pour right through on 1` | ran past 90%, separate line and fill sets |
| warehouse | `2,3 dip 60 @128,128 0-84 ; pour down 34-72` | door blinked, filled stretched 92; door rolls up in both |
| washing-machine | `3,4 turn 360 @128,128 0-88 ; all shake 5,2 14-84 ; pour sweep @128,128 on 1` | blinked |
| windmill | `0,1 turn 360 @128,96 0-88 ; pour sweep @128,96 on 1` | ran past 90% |
| wine | `all tilt -12 @128,240 0-86 ; line 3 tilt 13 @128,108 6-84 ; pour up wet on 1` | ran past 90% |
| yarn | `line 1,2,3,4,5,6,7 slide 12,0 0-84 ; line 1,2,3,4,5,6,7 tilt 16 @128,128 0-84 ; line 0 pinch 30 @232,224 0-84 ; fill all slide 10,0 0-84 ; fill all tilt 5 @128,224 0-84 ; pour right through on 1` | ball spun 360; rolls a short way right, thread shortens. Filled rolls whole (the thread tore off) |

The 54 icons with amounts or times only: every whole-icon move brought under the caps (slide and jab 26, tilt 18, pop 14), every end time to 90% or earlier, and sizes set so that `scan.mjs` reads between 18 and 150 at 24 px.

## Still weak

| Icon | Why |
|---|---|
| garage | The filled door cannot open (fused drawing), so filled only shortens the divider and settles. Outline is right. |
| barn | Same: the filled door stays shut; the loft window pops instead. |
| storefront, coins, jar, jar-label, barcode | Outline and filled do related but different things, because the filled parts are fused and tore when moved singly. |
| buildings (5) and factory | The 7% rise is there to be seen at 24 px; the idea is still only "windows light up". |
| cheers | Filled: the two glasses overlap at rest, so the clink is a blob at small sizes. `specks.mjs`: holes 22, 19, ink 20 (the sparks). |
| cigarette-slash | `specks.mjs` "pieces 5 (still 4)": the slash being drawn is the fifth piece. Not a fault. |
| piggy-bank | `specks.mjs` hole 59 at .37 is the eye closing. Not a fault. |
| solar-panel | `specks.mjs` counts the blinking rays as faint islands (ink 799 ...). Not a fault. |
| coat-hanger, currency-eur, currency-rub, gift, ladder, seatbelt, warehouse | `specks.mjs` 1 to 13 px at 256 px for one or two moments: seams under a tenth of a pixel at 24 px. Left. |
| office-chair | The swivel still narrows the seat to about half (46). |
| fan, windmill | Over 150 in `scan.mjs` by nature (see Checks). |

## Tool faults

1. Sheet says a part moves on its own where the filled drawing is fused. `garage: line 2,3,4 dip 60 @128,136 0-84 ; fill 2 dip 60 @128,136 0-84` leaves the filled door exactly as it was (sheet: "cut out, moves on its own 2"); `check.mjs` then says `garage: filled version hardly moves (2.0, want 7+)`. Same family of fault: `barcode: 4/7/6/5 dip 50 0-80` shows four ghost lobes beside three bars in filled; `coins: 0,1,2 slide 0,-22 0-64 ; 3,4,5,6 squash 6 @160,208 38-88` leaves slivers between the coins (specks: holes 75); `jar: 1,2,3 slide 0,-16 0-68` leaves three teeth in the neck (holes 18,18,18); `barn: 2,3,4 pinch 45 @72,160 0-88` tears the door.
2. `currency-circle-dollar: 0,1,3 dip 24 @128,128 0-62 ; 0,1,3 pop 12 @128,128 26-84` gives `part of the filled drawing changes the moment it starts (8 pixels, want 5 or fewer)`. Any clause that names the cut-outs does it; only `fill all ...` avoids it. The rebuilt filled drawing differs from the official one before anything moves.
3. `currency-krw: 1 pinch 24 @128,136 0-66 ; 0 dip 16 @128,200 16-80` draws thin black outlines inside the white W in filled (specks: ink 6,6) and `check.mjs` says nothing.
4. `specks.mjs` counts dimmed parts as islands: `solar-panel: ... 0/1/2/3/4 blink 80 0-84` gives "ink 799", and counts a stroke being drawn as an extra piece (`cigarette-slash: 3 draw 0-60`).
5. `scan.mjs` cannot tell a meaningful full turn from too much motion: `windmill: 0,1 turn 360 @128,96 0-88` reads 160 and 212 at any angle above 45.

## Images

`sheet-1..6.png` and `parts.txt` (parts), `sheet-bold-ngn.png`, `sheet-bold-2.png` (bold parts), `before-sel-1..6.png` (original, select), `v1-sel-*` (first draft), `v2-sel-1..6.png` and `v2-un-1..6.png` (final, select and unselect), `t-filled-1.png` and `z1.png` (filled, large), `tmp/` (garage trials). Helpers of mine, not tools: `go.sh`, `set.py`, `zoom.mjs`, `gen.py`, `diff.py`, `why.txt`.
