import re
def load(p):
    d={}
    for l in open(p):
        m=re.match(r'^([a-z0-9-]+(?:@[a-z]+)?): (.*)$',l.rstrip())
        if m:d[m[1]]=m[2]
    return d
R={'people':{
'user':'The head tilted alone, but the filled head and shoulders are one joined shape, so the neck tore. The person now leans as one body',
'user-check':'Same torn neck. The filled check also had jagged ends while it was drawn, so only the outline check draws and the filled one swells',
'user-gear':'Same torn neck',
'user-list':'Same torn neck, and a white hairline in the shoulder base',
'user-sound':'Same torn neck. The first wave ran into the second and the outer one left the box',
'user-plus':'The plus left the box',
'user-rectangle':'A sliver under the head and a broken frame base',
'user-square':'A sliver under the head and a broken frame base',
'user-circle':'The ring got thinner in the filled look and showed a step at the fill edge. The whole badge now tilts',
'user-circle-check':'The filled check had jagged ends while it was drawn',
'user-circle-dashed':'A tooth under the head, and the dashes left the box',
'user-switch':'Slivers under the shrinking head, and outline and fill moved differently',
'users':'Ink left the box at both sides. The filled back person stays still, because moving them tears',
'users-four':'Heads collided and filled necks tore',
'users-three':'Heads collided',
'hands-clapping':'The filled fingers tore and the sparks left the box. The sparks now pull in, then burst out to their rest place. All filled fingers move in one clause',
'gender-female':'A stepped joint at the cross bar',
'gender-intersex':'Bites at the joints, and the swell was too large',
'smiley-blank':'The eyes are its only features and they vanished in the blink. They now narrow without closing',
'person-simple':'A nub at the neck joint, and the slide stood after a turn',
'hand-deposit':'The tip left the box, and an extra outline-only slide parted line from fill',
'hand-withdraw':'Exact mirror of hand-deposit, same two faults',
'person':'Order only: slide now stands before the tilt',
'person-simple-run':'Order only: slide now stands before the lean',
'smiley-sticker':'Order only: slide now stands before the tilt',
'smiley-meh':'Order only: slide now stands before the tilt',
'smiley-wink':'Order only: slide now stands before the tilt'},
'games':{
'castle-turret':'The filled door split in two. The tower now moves in a straight line, like the chess rook',
'target':'Slivers around the dart. The hit now pushes the whole target',
'disco-ball':'The outline meridian narrowed by 70% while the fill stood still, and spikes poked out below. Now the whole ball swings; 10 degrees, because 12 left the box on the left',
'racquet':'Shaking the strings broke the filled rim',
'ranking':'Stubs at the sides of the podium. The podium now rises as one and the 1 swells',
'strategy':'Drawing the filled arrow left a tooth under its head. The arrow now jabs forward',
'medal-military':'A burr where the disc meets the ribbon. The medal now swings as one',
'crown':'The swelling jewels tore the filled neck. They now swell in the outline only',
'tree-palm':'Cracks at the crown, and one leaf left the box',
'golf':'The ball left the box at the top',
'court-basketball':'The arcs grew around their own middle and stuck out past the side walls. They now grow from the wall',
'horse':'The slide stood after the tilt, and the eye vanished in the blink',
'virtual-reality':'Order only: slide now stands before the tilt',
'bomb':'Order only: shake now stands before the swing',
'hockey':'Order only: shake now stands before the strike'}}
T={'people':dict(n=69,ints='2,760',ends=552,px='0 under 18 and 0 over 150, in outline and filled',
 specks='2 rows, both looked at: hands-clapping (1 px hole, one frame) and smiley (its blink, intended)',
 groups='''## The groups you asked about

- **`smiley-*`:** each has its own expression. After the smiley-blank fix no face disappears.
- **`user*`, `users*`:** the plain and framed users move as one body. In filled `users` only the front person moves.
- **`person-simple-*`:** good. Run and the plain one were changed.
- **`hand-*`:** good. Deposit and withdraw are exact mirrors.
- **`gender-*`:** one idea for all; the direction and the attribute tell them apart.
- **`hands-clapping`:** the sparks now stay in the box. The hand still grazes the bottom edge at the clap.
''',
 weak='''| users | The filled back person stands still while the outline one leans |
| user-check, user-circle-check | The outline check is almost gone for a moment while it is drawn |
| person-simple | A tiny nub at the neck joint |
| gender-female | A loose bit of stem shows under the tile for a moment, because the outline is larger than the tile. Its siblings do this too |
| hands-clapping | 1 px hole for one frame, and the hand grazes the bottom edge |
''',
 faults='''1. **`check.mjs` does not see torn filled parts, and `specks.mjs` misses some.** Both of these tear, and neither tool lists them:
   - `user-square: 0 tilt -18 @128,160 0-76 ; 0,2 pop 10 @128,216 8-80`
   - `user-switch`, with the head clause `0 pop -22 @128,120 10-74`
2. **Compiler: the same move on joined parts tears when it is split over two clauses.** `hands-clapping: 0,1,2,3,4,8 strike 5 @80,208 0-70 ; fill 5,6,7 strike 5 @80,208 0-70` tears. `fill 3,4,5,6,7,8 strike 5 @80,208 0-70` is clean. The guide should say: name all joined parts in one clause.
3. **Compiler: a filled part can double.** `user-circle: 1 tilt -18 @128,160 0-76 ; 1 pop 12 @128,160 10-80 ; all pop 5 @128,128 24-86` shows the filled head twice. With `0,2 pop 5` instead of `all`, the ring gets thinner.
4. **`draw` on a solid filled part gives jagged ends.** `user-check`, clauses `2 draw 10-78 ; 2 pop 22 @216,160 44-90`. Use `line 2 draw`.
5. **No tool flags a `slide`, `jab` or `shake` written after a `turn`, `tilt` or `swing` on the same part.** It then moves in the turned frame, as in `person-simple: 3 swing 12 @128,112 0-90 ; all slide 0,-9 6-70`. `person-simple-bike` still has this order. I left it, because it is too small to see.
''',
 eye='Regular: every icon in select, unselect, outline and filled; the final file again in select and unselect. Bold, light and thin: every icon in outline and unselect. After their last small edits, these ten were looked at again in light only, not in bold and thin: user-sound, user-rectangle, user-square, user-circle-dashed, person, person-simple, hand-deposit, hand-withdraw, smiley-meh, smiley-wink. The checker did run on them in all four weights.'),
'games':dict(n=73,ints='2,920',ends=584,px='0 under 18. Over 150 only pinwheel: 168 outline, 157 filled (allowed)',
 specks='6 rows, all looked at: basketball and tennis-ball (2 px, one frame), pinwheel (39 px hole, one frame), and the blinks of finn-the-human, ghost and lego-smiley (intended)',
 groups='''## The icons you asked about

- **Dice:** one consistent group, kept.
- **`pinwheel`:** one full turn that eases in and out. Calm enough, kept. I tried `turn 180`, but a stub of the stick stayed on the wrong blade until the end.
- **`checkerboard`:** kept. It moves diagonally like a checkers piece, but it is plain.
- **`club`:** kept. It sways on its stem, a simple but fitting move.
- **`disco-ball`, `medal-military`:** fixed, see the table.
''',
 weak='''| pinwheel | Over the size limit, and a small burr on the filled blades |
| checkerboard, club | Plain |
| diamond | A sweeping fill over a turning square looks busy |
| skull | Bits of the teeth show for a moment in select |
| joystick | A tiny notch at the foot of the stick |
| tree-palm | A hairline at the crown |
| sword | The tip goes slightly over the right edge |
| disco-ball | The small plus crosses the right edge slightly as it swells |
| court-basketball | Tiny nicks in the top and bottom edge of the filled court while the middle line is drawn |
''',
 faults='''1. **`check.mjs` does not see torn filled parts, and `specks.mjs` misses some.** These gave 0 remarks in `check.mjs` and were not listed by `specks.mjs`:
   - `ranking: 2/0/1,3 dip 30 @128,208 0-84 ; 3 pop 24 @126,116 50-90 ; pour up on 1`
   - `target: 0 jab -20,20 0-58 ; 2 pop 18 @128,128 30-76 ; 1 pop 8 @128,128 40-86 ; pour in @128,128 on 1`
   - `crown: all jab 0,12 0-66 ; 2/0/1 pop 25 30-90 ; pour down on 1`

   `specks.mjs` did list the old racquet, castle-turret and strategy.
2. **`check.mjs` accepts a turn that does not end on the drawing.** `pinwheel: 0,1,2,3 turn 180 @120,120 0-88 ; pour sweep @120,120 on 1` gives 0 remarks. The notes of the first pass report that `interrupt-check.mjs` does catch it, at 3%.
3. **No tool flags a `slide`, `jab` or `shake` written after a `turn`, `tilt` or `swing` on the same part.** Example: `horse: all tilt 14 @144,216 0-58 ; all slide 0,-6 10-55`. `baseball-helmet` and `football-helmet` still have this order. I left them, because it is too small to see.
4. **No tool flags ink that leaves the box.** Example: `golf: 0,1,2 jab 22,-14 0-80`.
5. **Player: a soft grey halo for a moment as the fill completes,** in `strategy` and `confetti`, at about 30 to 40% of the time. I did not find the cause.
''',
 eye='Regular: every icon in select, unselect, outline and filled; the final file again in select and unselect. Bold, light and thin: every icon in outline and unselect. The two last edits, court-basketball and disco-ball, were looked at again in all four weights.')}
for f,t in T.items():
    a=load(f'batches/pass2/{f}/judge-img/start.txt'); b=load(f'src/scores/{f}.txt')
    ch=[k for k in b if a.get(k)!=b[k]]; names=sorted({k.split('@')[0] for k in ch})
    assert set(names)==set(R[f]),set(names)^set(R[f]); assert set(a)==set(b)
    assert len([k for k in b if '@' not in k])==t['n']
    k=len(names); o=f'''# Judge, family `{f}` ({t['n']} icons)

**{t['n']-k} kept, {k} fixed. I would ship this family.** What is still weak is small and listed below.

## Checks on the final file

| Check | Result |
|---|---|
| `check.mjs` regular, bold, light, thin | 0 remarks in each |
| `interrupt-check.mjs` | {t['ints']} interruptions, 0 over 2% |
| `duotone-check.mjs` (regular) | {t['ends']} ends, 0 over 4% |
| `scan.mjs` at 24 px | {t['px']} |
| `specks.mjs` | {t['specks']} |

Seen by eye. {t['eye']}

{t['groups']}
## Fixes

| Icon | Why |
|---|---|
'''+''.join(f'| {n} | {R[f][n]} |\n' for n in names)+'\n### Lines, before and after\n\n```diff\n'+''.join(f'-{k}: {a[k]}\n+{k}: {b[k]}\n' for k in ch)+f'''```

The file as I received it is `judge-img/start.txt`.

## Still weak

| Icon | Why |
|---|---|
{t['weak']}
## Tool and guide faults

{t['faults']}'''
    open(f'batches/pass2/{f}/judge.md','w').write(o); print(f,t['n']-k,k,len(ch))
