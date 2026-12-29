# Batch 01 review

Reviewed 115 icons. Each icon counts once per style across regular and bold. A change in either weight counts as a rewrite.

| Style | Keep | Rewrite |
| --- | ---: | ---: |
| Outline | 99 | 16 |
| Filled | 54 | 61 |

All 115 icons passed tools/check.mjs in Chromium with **0 remarks in regular** and **0 remarks in bold**. Reviewed all ten frames in the original 40, 40 and 35 icon strips for each style. Rechecked the 61 changed rows in both styles and at 24 px in [regular](review/final-24-regular.png) and [bold](review/final-24-bold.png).

## Rewritten scores

The four cardinal arrow-line scores preserve their outline motion. The stop cancels the arrow’s travel until impact, which keeps the solid arrow intact in bold. The diagonal arrow-line icons and arrow-square-in now use their original outline scores for both styles.

| Icon | Outline | Filled | Reason |
| --- | --- | --- | --- |
| `air-traffic-control` | rewrite | rewrite | The rotating radar was hard to see. Widened the bar between sweeps. |
| `airplane-landing` | rewrite | rewrite | Nose hit runway before leveling. Synchronized descent and flare. |
| `airplay` | keep | rewrite | Triangle merged with screen. Screen now lifts with it. |
| `align-center-horizontal` | keep | rewrite | Moving blocks duplicated guide ends. Recentered guide in regular and matched bar lengths in bold. |
| `align-center-horizontal-simple` | keep | rewrite | Moving block dragged guide stubs. Moved the guide relative to the block. |
| `align-center-vertical` | keep | rewrite | Moving blocks duplicated guide ends. Recentered guide in regular and matched bar lengths in bold. |
| `align-center-vertical-simple` | keep | rewrite | Moving block dragged guide stubs. Moved the guide relative to the block. |
| `amazon-logo` | rewrite | rewrite | Loose arrow tip and chipped letter. Kept outline smile together and traced only the filled curve. |
| `angular-logo` | rewrite | rewrite | Two faint pops. Raised the intact A inside the shield. |
| `app-store-logo` | rewrite | rewrite | Staggered scales broke bar joints. Highlighted the three strokes in sequence. |
| `app-window` | keep | rewrite | Bold fill only. Dots smeared, so the window minimizes and reopens from its base. |
| `apple-logo` | rewrite | rewrite | Leaf flick too small. Widened travel and avoided the split bold leaf. |
| `archive` | rewrite | rewrite | Hard bin compressed and filled lid pulled up corners. Lifted the outline lid and dropped the filled slot. |
| `armchair` | rewrite | rewrite | Backrest pushed through arm joints. Kept the cushion movement together. |
| `arrow-arc-left` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-arc-right` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-bend-double-up-left` | keep | rewrite | Inner head split at shaft. Kept the leading chevron independent. |
| `arrow-bend-double-up-right` | keep | rewrite | Inner head split at shaft. Kept the leading chevron independent. |
| `arrow-bend-down-left` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-bend-down-right` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-bend-left-down` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-bend-left-up` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-bend-right-down` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-bend-right-up` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-bend-up-left` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-bend-up-right` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-clockwise` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-counter-clockwise` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-elbow-down-left` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-elbow-down-right` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-elbow-left` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-elbow-left-down` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-elbow-left-up` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-elbow-right` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-elbow-right-down` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-elbow-right-up` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-elbow-up-left` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-elbow-up-right` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-fat-lines-down` | rewrite | rewrite | Trail crowded shaft on windup. Delayed the follow-through. |
| `arrow-fat-lines-left` | rewrite | rewrite | Trail crowded shaft on windup. Delayed the follow-through. |
| `arrow-fat-lines-right` | rewrite | rewrite | Trail crowded shaft on windup. Delayed the follow-through. |
| `arrow-fat-lines-up` | rewrite | rewrite | Trail crowded shaft on windup. Delayed the follow-through. |
| `arrow-line-down` | keep | rewrite | Stop moved with shaft. Restored impact before recoil. |
| `arrow-line-down-left` | keep | rewrite | Baseline traveled with arrow. Restored diagonal push-off. |
| `arrow-line-down-right` | keep | rewrite | Baseline traveled with arrow. Restored diagonal push-off. |
| `arrow-line-left` | keep | rewrite | Stop moved with shaft. Restored impact before recoil. |
| `arrow-line-right` | keep | rewrite | Stop moved with shaft. Restored impact before recoil. |
| `arrow-line-up` | keep | rewrite | Stop moved with shaft. Restored impact before recoil. |
| `arrow-line-up-left` | keep | rewrite | Baseline traveled with arrow. Restored diagonal push-off. |
| `arrow-line-up-right` | keep | rewrite | Baseline traveled with arrow. Restored diagonal push-off. |
| `arrow-square-down` | rewrite | rewrite | Tile squashed. Rigid frame now follows the arrow. |
| `arrow-square-in` | keep | rewrite | Box followed arrow. Arrow now enters the opening independently. |
| `arrow-square-left` | rewrite | rewrite | Tile squashed. Rigid frame now follows the arrow. |
| `arrow-square-right` | rewrite | rewrite | Tile squashed. Rigid frame now follows the arrow. |
| `arrow-square-up` | rewrite | rewrite | Tile squashed. Rigid frame now follows the arrow. |
| `arrow-u-down-right` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-u-left-up` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-u-right-down` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-u-right-up` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-u-up-left` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |
| `arrow-u-up-right` | keep | rewrite | Head scaling nicked the solid join. Kept the filled shaft and head together. |

## Kept in both styles

`address-book`, `address-book-tabs`, `airplane`, `airplane-in-flight`, `airplane-takeoff`, `airplane-taxiing`, `airplane-tilt`, `alarm`, `alien`

`align-bottom`, `align-bottom-simple`, `align-left`, `align-left-simple`, `align-right`, `align-right-simple`, `align-top`, `align-top-simple`, `ambulance`

`anchor`, `anchor-simple`, `android-logo`, `angle`, `aperture`, `apple-podcasts-logo`, `approximate-equals`, `arrow-circle-down`, `arrow-circle-down-left`

`arrow-circle-down-right`, `arrow-circle-left`, `arrow-circle-right`, `arrow-circle-up`, `arrow-circle-up-left`, `arrow-circle-up-right`, `arrow-down`, `arrow-down-left`, `arrow-down-right`

`arrow-fat-down`, `arrow-fat-left`, `arrow-fat-line-down`, `arrow-fat-line-left`, `arrow-fat-line-right`, `arrow-fat-line-up`, `arrow-fat-right`, `arrow-fat-up`, `arrow-left`

`arrow-right`, `arrow-square-down-left`, `arrow-square-down-right`, `arrow-square-out`, `arrow-square-up-left`, `arrow-square-up-right`, `arrow-up`, `arrow-up-left`, `arrow-up-right`

## Still weak at 24 px

- **air-traffic-control** has only a short radar bar above a rigid tower. Its two sweeps remain small.
- **amazon-logo** has a short white smile inside the filled disc. Its traveling gap is subtle.
- **apple-logo** has very little clearance above the fruit, especially in bold. The leaf can only travel a few pixels.
- **address-book-tabs** has dividers attached to both edges. The contact moves clearly, but the tab sequence is easy to miss.

## Renderer findings

The [shared-score trial](review/shared.txt) used the outline clauses for all 19 original scores with `fill all`. See the [regular fills](review/shared-filled.png) and [bold comparisons](review/boldshared.png). Nine arrows recovered independent motion. Eight plain arrows and aperture retained their existing filled treatments. App Store now highlights paired strokes in both styles.

These are reproductions from the trials and [original scores](review/before.txt). No renderer files changed.

| Drawing | Reproduction | Observed in filled frames |
| --- | --- | --- |
| `aperture` | `aperture: 1,2,3,4,5,6 tilt 36 @128,128 0-75 ; all pop 6 @128,128 45-90` | Moving blade strokes double the fixed blades. |
| `arrow-down-left` | `arrow-down-left: all jab -20,20 0-78 ; 1 pop 14 @64,192 28-85` | The separately scaled head leaves a seam across the solid triangle. See also the other seven plain arrows. |
| `arrow-bend-down-left` | `arrow-bend-down-left: all jab -20,0 0-78 ; all tilt 9 @224,56 0-68 ; 0 pop 16 @32,152 30-85` | The head develops small steps at the two corners of its base. See [enlarged joins](review/zoom.png). |
| `arrow-line-down` | `arrow-line-down: 0,1 jab 0,22 0-70 ; 2 slide 0,8 35-82 ; 2 pop 8 @128,216 35-82` | Bold leaves a faint stationary triangle edge during the jab. The other cardinal directions do too. |
| `align-center-horizontal` | `align-center-horizontal: 3 slide -22,0 0-70 ; 4 slide 22,0 8-78 ; 3,4 pop 6 @128,128 62-100` | Sliding bars pick up short copies of the guide. The same issue affects both axes and simple variants. |
| `amazon-logo` | `amazon-logo: 2 flow 1 0-80 ; 0 pop 20 @224,184 50-95` | Moving part 0 cuts a sliver out of the letter as well as the smile. |
| `archive` | `archive: 0 slide 0,-20 0-60 ; 0 tilt -8 @128,76 8-62 ; 1,2 squash 6 @128,200 45-95` | Lid lifts the top corners of the bin. |
| `armchair` | `armchair: all squash 10 @128,208 0-65 ; 0 slide 0,12 5-68 ; 1 slide 0,8 5-68 ; 0,1 pop 6 @128,136 55-95` | Backrest lifts a strip across the filled seat. |
| `apple-logo@bold` | `apple-logo@bold: 1 swing 20 @138,24 0-95 ; 0 pop 6 @128,136 15-75` | Part of the filled leaf stays behind during the swing. |
| `app-window@bold` | `app-window@bold: all pop 10 @128,128 0-55 ; all slide 0,-8 0-55 ; 1/2 pop 45 25-95 ; 1/2 blink 70 25-90` | The dot masks cover only part of the filled window controls. |
| `arrow-fat-lines-up` | `arrow-fat-lines-up: 1/2 blink 75 0-60 ; 1/2 slide 0,-10 0-65 ; 0 jab 0,-24 18-88` | Bold leaves a sliver of the inner trail when part 2 moves. Also affects arrow-fat-lines-left. |
