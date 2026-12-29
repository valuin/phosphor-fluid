# Pass 2, judge: family `commerce` (176 icons)

Looked at every icon in `select`, `unselect`, `outline` and `filled`, at every filled icon again at 92 px, and at the outline in bold, light and thin. Suspects were looked at at 190 px.

| | Icons |
|---|---|
| Kept | 143 |
| Fixed | 33 |

## Checks after the fixes

| Check | Result |
|---|---|
| `check.mjs` regular, bold, light, thin | 0 remarks each |
| `interrupt-check.mjs` | 7,040 interruptions, 0 over 2% |
| `scan.mjs` | 0 too small. Too much: windmill 160 outline and 212 filled, fan 199 filled (they turn on purpose) |
| `duotone-check.mjs` | 1,408 ends, 0 over 4% |
| `specks.mjs` | 7 icons reported, down from 11. See "Still weak" |

## Fixes

| Icon | Fault | Now |
|---|---|---|
| washing-machine | Filled: a piece of the laundry stayed behind while its copy turned, so three or four strokes crossed | Filled drum and laundry turn as one. Outline as before |
| garage | Filled: shortening the divider left small crosses in the door. Outline and filled did different things | Both: the building lifts, then settles as the door comes down. The outline also shows the door |
| warehouse | Filled: extra stripes and ragged teeth in the door | Same line as garage |
| barn | Only the filled drawing settled, so it left the outline while both showed | Both settle. The bold line too |
| jar, jar-label | Filled jar tipped while the outlined jar stood still: the pale edge lay outside the outline | Whole jar tips in both, the lid lifts in the outline. `jar-label` no longer erases its label. Bold lines too |
| barcode | Brackets and tile shrank at different times and by different amounts | Same amount and time |
| storefront | The awning moved in the outline only | Scallops flutter in both: one after another in the outline, together and less when filled |
| bridge | A gap in the cable left two bare towers for three frames | No gap. The hangers give one after another and the deck dips under the load |
| cheers | Filled: a jagged white slit between the glasses as they parted | Outlined glasses part and meet. Filled glasses are raised together. The liquid rises from the clink on |
| fork-knife | The two leaned into each other and merged | The fork stabs, then the knife saws |
| coffee | The cup left the saucer that closes its base, so the outline was open below | Cup and saucer lift together. Bold too |
| gift | Filled: teeth at the bow, a split ribbon | The box hops, the lid lifts 6 further, the box lands |
| currency-eur, -gbp, -inr, -jpy, -ngn, -rub, -dollar (7) | Filled: bars moved apart from the letter left steps, stubs and nicks | The filled sign makes the same move in one piece. The outline is unchanged |
| trademark-registered | The R erased itself, and it is the only symbol; too playful for a legal mark | The R lifts once, like `trademark` |
| bathtub | Filled: the towel tore a slit in the tub | Tap turns, the tub settles under the water |
| desk | Filled: a white hairline under the top | Handles pull, the whole desk gives a little |
| cheese | Filled: ticks below the bottom edge when the holes swelled | Holes stay still |
| cherries | Filled: nicks where the cherries swung apart | The pair drops and swings as one |
| chef-hat, popcorn, carrot, pipe (4) | Filled: small ears or notches at the joints | Hat: one puff. Popcorn swells from the rim. Greens swing together. Filled pipe swells whole |
| lamp | Filled: stretching the cord left a T-shaped blob | The filled cord only swings |
| dresser | The bottom handle nearly left its drawer; handles act top to bottom but the fill rose | Smaller handles, `pour down` with them |
| belt | The strap is pulled right, the fill rose | `pour right` on the pull |
| orange | Rolls left, the fill rose. Its rolling relatives fill along the roll | `pour left through` on the roll |

## Points asked about

- **No pour (was 51, now 48).** The default rise is right for the rest: buildings, clothes, hats, seats, whole foods, hand tools, money, logos. For `crane`, `ladder` and `factory` rising also fits the picture. Only dresser, belt and orange had a cause of their own.
- **Currencies.** As a group they hold: the coin lands, then the sign acts. `currency-krw` has no hairlines left; kept.
- **Outline and filled, one story.** jar, jar-label, storefront, barcode, garage: yes now. barn and `coins`: see below.
- **Five buildings and factory.** The order of the windows differs, the idea does not. Raising the towers one by one would set `buildings` and `city` apart, but it tears both when filled. Factory is different enough (two thumps).
- **fan, windmill.** Calm enough: one turn that slows to a stop. A half turn for the windmill reads slower, but the filled sails then jump at the end.

## Still weak

- **barn, garage, warehouse** filled: the door cannot open. For about one frame of `select` the outlined barn door is half open over the closed filled one.
- **building, building-apartment, building-office, buildings, city**: too alike, and the 7% rise is there for size.
- **windmill** filled: small burrs on the sails where the tower legs touch them, about 1 px at 24 px.
- **coins**: outline jumps with the upper stack, filled hops whole.
- **farm**: the furrows break up in the outline (`flow`); the filled furrows slide.
- **seatbelt**: the belt is gone for three frames in the outline; filled only tugs.
- **pix-logo, currency-eth**: two clauses where a logo should have one. Calm, so left.
- **office-chair**: the swivel still narrows the seat to about half.
- `specks` reports: cigarette-slash (slash being drawn), piggy-bank (the eye shuts) and solar-panel (rays dim) are intended. coat-hanger, ladder, seatbelt, storefront: 1 to 13 px at 256 px.

## Faults in the tools, with the line that shows each

1. **Tears that nothing reports.** The file as received had 0 remarks from `check.mjs`, and `specks.mjs` named none of these:
   - `washing-machine: 3,4 turn 360 @128,128 0-88 ; all shake 5,2 14-84 ; pour sweep @128,128 on 1`: part of the laundry stays behind. Naming part 1 as well cures it.
   - `currency-inr: 1/0 jab 22,0 0-72 ; 2 pop 16 @128,128 28-86 ; pour out @128,128 0-36`: the bars break up.
   - `bathtub: 4 swing 12 @56,104 0-70 ; 2 slide 0,-14 24-86 ; pour up wet 16-62`: slit in the tub.
   - `desk: 4,5,6 slide 0,14 0-76 ; 2 dip -22 @128,72 0-76 ; 5/6 pinch -40 20-86`: white hairline.
2. **"Moves on its own" that does not.** `garage: 2,3,4 dip 60 @128,136 0-84 ; pour down 34-72`: the sheet calls part 2 "cut out, moves on its own", but the filled door stays shut and only the divider shrinks.
3. **"Solid" towers that share a surface.** `buildings: 1 dip -16 @176,216 14-74 ; 0,3,4,5,6 dip -9 @88,216 0-60 ; 5/6/4/3 blink 90 0-88` cuts a white sliver through the right tower.
4. **`specks.mjs` reports intended marks**: `cigarette-slash: 3 draw 0-60 ; ...` and `solar-panel: ... 0/1/2/3/4 blink 80 0-84`.
5. **Guide.** It should say that a filled sign made of crossing strokes must move as one piece.

## Would I ship it

Yes. The buildings are the group I would improve next.

Images, trial lines (`t*.txt`), the fixes (`fixes.txt`) and my viewers (`grid.mjs`, `trial.mjs`) are in `judge-img/`.
