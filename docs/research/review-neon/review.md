# Review of Afterglow Combined Design (Draft 1)

**Verdict: Reject draft 1 as architected; ship a leaner core.** The static-rest shell and human verb vocabulary are right, but draft 1 carries two heavy subsystems (`body`, `cast`) undercut by their own evidence, while its rig compiler breaks on Phosphor's own `bold` weight and mechanically articulates only 2% of icons.

Probes live in `docs/research/review-neon/` (macOS arm64, Node 24.15, Chromium 161). Machine load averages: `5.22` (`test-rig-resilience.mjs`, 1.9s), `4.96` (`test-fill-split.mjs`, 3.9s), `8.02->9.11` (`test-native-vs-raf.mjs`, 49.5s).

## 1. What Is Wrong or Unproven (Ranked by Damage)

### 1.1 Only 2% of icons have mechanical joints, and `body` ruins the rest
Auditing `astra/action.mjs` (`test-rig-resilience.mjs`): **832/1,512 (55.0%)** icons move as one rigid block, **523** get generic X/Y/radial element staggers, and **126** hit the `file-/calendar-/folder-` badge rule. **Only 31 icons (2.0%)** get mechanical joints (`ring` 4, `lid` 2, `emit` 4, `tick` 1, `unlock` 8, `sweep` 10, `turn` 2). In `prototype2/strip-plain.png`, `scissors` does not snip, `fork-knife` tilts as one slab, and `umbrella` (`open`) squashes flat by 26%.

`body` (FEM vibration modes) is already falsified on uniqueness (`design.md`: another icon's modes beat own modes, 9 vs 45 collisions). Its sole remaining defense—"realism"—fails in `strip-arcade.png` and `strip-plain.png`: steel `sword` bends like a banana, `trophy` and `game-controller` melt, `rocket` bloats into an onion, `dice-five` wobbles like jelly, and `scissors` turns to spaghetti. `player.js` forces every material to the same pixel amplitude (`c.body`, 22px in arcade) with one hardcoded sine drive, and `modes2.py` mis-grounds hanging/pole objects (`bell`, `lamp`, `flag`). At 5 icons (4x throttle), `body` spikes startup to **44.5ms** and hits **18.39ms/frame** (dropping to 36 frames).

### 1.2 The rig compiler fails Phosphor's `bold` weight and routine art updates
Testing `astra/action.mjs` + `score.mjs` (`test-rig-resilience.mjs`):

|Update (1,512 icons)|Throws|Degraded|Tracks diff|Pivot >8px|Raw `p.i` diff|
|---|---:|---:|---:|---:|---:|
|Official `bold`|**2** (`bell`, `bell-ringing`)|1|44|57|111|
|Official `thin`/`light`|0|0|0|1|44|
|SVGO `convertShapeToPath`|**15** (`clock*`, `watch`, `timer`, `gauge`, `metronome`, `wifi-*`)|0|0|19|69|
|Artist nudge `±2px`|**9** (`clock*`, `watch`, `metronome`, `trash*`)|1 (`windmill`)|3|86|197|
|Artist nudge `±4px`|**10** (+`bell-ringing`)|4 (`lock-*`, `windmill`)|4|94|205|
|DOM element reorder|0|0|0|0|**629**|

`action.mjs` hardcodes SVG tag checks (`circle`, `line`, `polyline`) and exact float equalities (`p.b===p.t`, `q.t===p.b`, `p.t===b`). Tracks also emit raw DOM indices (`p.i`), breaking `player.js` (`kids[i]`) and override files on **629 icons** after reorder.

### 1.3 Fill splitting works for half of split icons—including hero joints—while low-overlap pours break
In `raw/fill`, **1,494/1,512 (98.8%)** icons are one `<path>` (1,284 multi-subpath). Neon's `probe-fill.mjs` overstated accuracy (80.5%) by dividing pixel diff by full canvas `S²` instead of foreground union (`1-IoU`): thin icons like `dots-three-outline` (3.6% canvas = **24.2% fg error**) and `eye` (3.7% canvas = **10.7% fg error**) passed falsely.

Honest foreground `IoU>=0.95` (`fgErr<=5%`) across all 1,512 icons (`test-fill-split.mjs`):
- **High-overlap (`ov>=0.62`, 1,235 icons):** **692 (56.0%)** pass `IoU>=0.95` (916 at `IoU>=0.90`).
- **680 split-part icons** (where `player.js` delays pour to `p=0.6`):
  - **313 (46.0%)** pass `IoU>=0.95` (**385/56.6%** at `IoU>=0.90`) and can pour while moving: **103 `ink`/`cut`-only movers** leaving the solid fill untouched (`bell*` 4/4, `trash*` 2/2, `metronome` 1/1, `clock`/`timer`/`watch`/`gauge` 8/10, `lock`/`lock-simple` 4/8, `aim` badges 25/25, `stamp` 5/5, `folder-plus` — `0.0-0.2%` fgErr) plus **208 multi-solid staggers** (`mark` 41/79, `broadcast` 28/55, `flash` 25/36, `charge` 20/59, `scan` 19/65, `deal` 18/27, `speak` 17/40, `build` 12/45).
  - **175 (25.7%)** have low overlap (`ov<0.62`: `wifi-*`, `barcode`, `chart-line`, `binary`, `clock-countdown`, `speedometer`) and cannot split.
  - **192 (28.2%)** fail `IoU>=0.95` due to welded/altered fills (`battery-*` `26-65%`, `chart-bar` `25.6%`, `calendar-*` `13%`, `lock-laminated*` `13%`, `windmill` `8.5%`, `camera` `6.5%`).
- `player.js` runs the vertical wave blindly on 259 low-overlap icons and mismatched duotone/fill pairs (`strip-plain.png`: `acorn` flashes grey nut->white nut->black cap; `wifi-high` slices a black wedge across arcs).

### 1.4 Native WAAPI beats rAF per frame only via HTML wavy masks—not SVG WAAPI—with a tap-time spike
500 icons, 4x throttle, **6 alternating repeats**, 600ms plays, visually matched wavy pour (`parity.png`, `test-native-vs-raf.mjs`):

|Arm (median, 6 reps)|K=1 start|K=1 main/f|K=5 start|K=5 main/f|K=5 p95|K=5 Trace main/comp/raster|
|---|---:|---:|---:|---:|---:|---:|
|`idle`|0.0ms|1.04ms|—|—|18.4ms|17.9/1.1/0.1ms|
|`raf-act` (`player.js`)|1.7ms|12.53ms|5.5ms|15.52ms|21.5ms|133.0/4.8/5.4ms|
|`raf-body` (+body)|7.4ms|13.58ms|44.5ms|18.39ms|21.3ms|—|
|`waapi-svg-wave`|6.4ms|**16.55ms**|25.6ms|**37.59ms**|**55.0ms**|**480.5/18.9/21.5ms**|
|`waapi-html-wave`|5.2ms|**4.33ms**|**25.2ms**|**7.81ms**|19.0ms|129.0/13.7/7.0ms|
|`waapi-straight`|4.1ms|4.06ms|13.9ms|6.02ms|18.7ms|112.8/10.6/12.6ms|

- **SVG WAAPI is slower than rAF** (2.4x slower, 55ms p95 jank at K=5).
- **HTML counter-translating wavy `mask-image` WAAPI cuts per-frame main-thread cost 2.9x (K=1) and 2.0x (K=5)**—not 9.6x—adding only `0.27-1.79ms/frame` over a straight curtain.
- **Catch:** mounting 7 masked HTML layers + 8 timelines spikes `startMs` to **25.2ms** at K=5 (vs 5.5ms `raf-act`), making total 600ms CPU a wash (**149.7ms** vs **143.2ms**). WAAPI wins on frame pacing and sustained loops only with minimal or pooled stage layers.

### 1.5 Unproven promises
Interruption snaps pose to `p=0` (`rest()` also leaks pending `raf`). `cast` lacks human evidence and barely moves spatial collisions (`1,185->1,160`). `<ag-icon>`, SSR, React, CSS vars, and physical Android phones remain unbuilt/untested.

## 2. What to Delete

1. **`body`** (`modes2.py`, `modes2.json`, `cubics.mjs`, path-warping): falsified uniqueness, rubberizes rigid icons, 8x slower start, blocks compositing.
2. **`afterglow cast` CLI & neighbor solver:** breaks dynamic UI composition for timing jitter only. Use a zero-build deterministic sibling offset when adjacent icons share a verb.
3. **Tag checks, float equalities, raw `p.i` indices in `action.mjs`:** address parts by shape-normalized geometric fingerprints.
4. **Blanket `pour waits until p=0.6` and blanket vertical wave:** run concurrent pour+parts on whole-body and `ink`/`cut`-mover icons; route `ov<0.62` icons to radial bloom/fade.

## 3. One Radical Change to Beat Lordicon

**Make every icon a live 4-phase physical micro-mechanism (`hover` anticipate -> `pointerdown` preload -> `release` impulse -> `settle`) with continuous $C^1$ spring handoff and cross-variant state morphs, backed by an offline vision-verified joint compiler.**

Lordicon ships dead, stateless one-shot clips. They cannot crack a trash lid 6° on hover, preload under your finger, hand off live release velocity with zero jump, or morph across Phosphor's **57 built-in state families (96 variant icons + 57 bases)** (`lock<->lock-open`, `bell<->bell-ringing<->bell-slash`, `eye<->eye-closed`, `folder<->folder-open`, `wifi-none->high`). Replacing `action.mjs`'s 31 coded joints with a one-time offline VLM-assisted joint pass (emitting verified geometric hinges/sliders/pistons keyed by fingerprint, 0 runtime cost) lifts true mechanical articulation from 2% to most multi-part icons.

**Cheapest kill experiment (half day):** Compile 20 icons (10 heroes like `scissors`, `umbrella`, `lock`/`lock-open`, `bell`/`bell-slash`, `trash`; 10 random long-tail) via part-colored SVG VLM joint extraction into a 4-phase $C^1$ spring player. Blind-test interactive hover+click+rapid-toggle against Lordicon with 10 people; kill if <70% prefer it or >15% of joints misfire.

## 4. Brand-Designer Set Character API

Replace coupled physics knobs (`tempo, force, softness, stiffness, damping, lag`) with **four orthogonal 0-100 perceptual dials plus fill style** (presets via `data-ag-feel`):

|Property|Range (default)|Plain meaning|Internal mapping|
|---|---|---|---|
|`--ag-energy`|`0-100` (`50`)|Gesture size|Displacement/angle gain (`0.35x-1.45x`), wave height|
|`--ag-pace`|`0-100` (`50`)|Unhurried to fast|Duration (`950-260ms`) + $\omega_n$ (bounce held constant)|
|`--ag-bounce`|`0-100` (`35`)|Dead-stop to springy|Damping ratio $\zeta$ (`1.0->0.22`)|
|`--ag-snap`|`0-100` (`50`)|Flowing to mechanical|Attack steepness + secondary-part lag (`0.35->0.06`)|
|`--ag-fill`|`wave\|bloom\|fade\|instant`|Weight-change style|Pour renderer (`ov<0.62` auto-uses `bloom`/`fade`)|

**Worked examples:**
- **Clinical EHR:** `--ag-energy: 25; --ag-pace: 65; --ag-bounce: 0; --ag-snap: 60; --ag-fill: fade;` — small brisk tilt, dead-stop in ~420ms, clean fade.
- **Arcade / Social:** `--ag-energy: 85; --ag-pace: 55; --ag-bounce: 80; --ag-snap: 70; --ag-fill: wave;` — wide punchy swing, 3-beat clapper ring, wavy pour.
- **Luxury Editorial:** `--ag-energy: 40; --ag-pace: 20; --ag-bounce: 15; --ag-snap: 20; --ag-fill: wave;` — ~800ms glide, gentle attack, fluid trailing parts.
