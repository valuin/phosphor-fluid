# Afterglow: Compiled Kinematic Rigs + Analytical Modal Springs on the Compositor

## 1. First-Principles Reframings

1. **Icons are unlabeled 2D mechanisms, not flat drawings.** In `vendor/phosphor-core/raw/regular`, 1,395/1,512 icons (92.3%) keep 2–8+ live primitives (5,862 total), and 1,498 (99.1%) carry designer-drawn interior polygons (`opacity="0.2"`) in `raw/duotone`. Competitors (`vendor/pa`: 163 icons, `vendor/iconimate`: 220) hand-author per-icon keyframes because they ignore this geometry.
2. **Factor motion into three owners: Rig (what is hinged), Verb (what impulse hits it), Character (what material it is made of).** Apple SF Symbols 5–7 ([WWDC23 10185](https://developer.apple.com/videos/play/wwdc2023/10185/), [WWDC25 229](https://developer.apple.com/videos/play/wwdc2025/229/)) is the strongest shipped system (~6,000 symbols), factoring layers from verbs. It stops at two walls: Apple hand-annotates every symbol's layers, and its verbs lack continuous brand/set temperament or part-to-part coupling.
3. **Separate *what moves* from *how it feels* via modal dynamics + Laban Effort.** Pentland & Williams (SIGGRAPH 1989, UNVERIFIED URL) decoupled elastic motion into independent modal oscillators driven by an impulse; Chi et al.'s EMOTE ([SIGGRAPH 2000](https://dl.acm.org/doi/10.1145/344779.352172)) restyled any rig continuously via qualitative effort parameters.
4. **Interruptible physics needs no `requestAnimationFrame` loop.** A damped spring has an exact closed-form state $(q(t), \dot{q}(t))$. Sampling it into WAAPI keyframes or CSS `linear()` runs playback off the JS thread while mid-flight interruptions evaluate $(q(\Delta t), \dot{q}(\Delta t))$ analytically—$C^1$ smooth with zero DOM readback.
5. **Rest and motion are separate DOM phases.** Mounting 3 weights + 3 `<clipPath>`s for 1,000 idle icons creates 19,320 DOM nodes. Render the verbatim official SVG at rest; promote transiently to a contained compositor stage only while animating, then collapse back on settle.

**The Bet:** A **compile-time kinematic rig compiler + 16-verb modal impulse engine + CSS-cascaded Laban character space + Static-Rest/Compositor-Curtain renderer**. All 1,512 icons animate with geometry-driven physics out of the box; hero overrides take 4–8 lines.

---

## 2. Architecture

### Single Owner Per Rule

| Concern | Owner | Runs |
|---|---|---|
| Part roles, joints, pivots, fill partitioning | **Rig Compiler** (`raw/{regular,duotone,fill}`) | Build time |
| 16 physical impulse grammars | **Verb Library** (pure functions) | Runtime setup |
| Brand / set / instance character (`--ag-*`) | **CSS Custom Properties** | CSS cascade |
| Pixel-exact rest, SSR, `currentColor`, reduced motion | **Static-Rest Shell** (`<ag-icon>`) | Always |

### Build-Time Compiler (Zero Hand-Tuning)
1. **Geometry & Duotone Oracle:** Sample every `raw/regular` primitive (all SVG path commands) into polylines, centroids, areas, endpoints, tangents, principal axes, and arc fits. Use `raw/duotone`'s `opacity="0.2"` polygon as the container oracle even when `regular` draws an open U-shape (e.g., `trash`, `acorn`).
2. **Kinematic Graph:** Point-to-segment contact (`< 5` viewBox units) and point-in-polygon containment classify each primitive into 11 mechanical roles: `chassis`, `pendulum` (hangs below bottom chord), `lid` (top-rim bar + coupled handle), `shackle` (parallel-tangent prongs into top edge), `lever` (1-point hinge), `core-lens` (interior circle), `interior` (floating inside container), `emitter` + concentric `wave` series, radial `spoke` ring, parallel `bar` series, and diagonal `slash`.
3. **Verb & Transition Routing:** Combine topology + `icons.ts` tokens/categories into 16 verbs (`ring`, `hinge`, `plunge`, `radiate`, `thrust`, `spin`, `beat`, `blink`, `shutter`, `cascade`, `draw`, `slash`, `wiggle`, `flip`, `float`, `squish`). Route outline→duotone→fill transitions automatically:
   - `part-wave` (overlap $\ge 0.62$, auto-partition error $\le 5\%$): sample rasterized `raw/fill` alpha along each `regular` primitive's centerline, interior, and $\pm 14\text{px}$ normal to classify `solid` (filled), `ink` (stroked), or `cut` (knockout where centerline is transparent inside opaque fill).
   - `whole-wave` (overlap $\ge 0.62$, auto-partition error $> 5\%$): articulates `regular` parts while cross-wiping official `duotone`/`fill`.
   - `bloom-stroke` (overlap $< 0.62$, 277 open-stroke/badge icons like `wifi-high`, `check`): ripples `regular` strokes outward while `duotone`/`fill` blooms radially from the focus, eliminating double-vision seams.
4. **Order-Independent Addressing:** Address parts by geometric fingerprint (`tag:closed:quantizedBBox`), never DOM index.

### Runtime Engine (Zero-JS-Per-Frame Compositor Stage)
- **At rest / SSR:** `<ag-icon>` holds only the verbatim official Phosphor `<svg>` (0.00% pixel diff guaranteed, `currentColor`, scales with `font-size`/width, `contain: layout style`).
- **Active stage:** On play/transition, read `--ag-stiffness`, `--ag-damping`, `--ag-amplitude`, `--ag-tempo` once. Promote *only* the active icon into stacked HTML-wrapped SVG part layers. Drive duotone/fill wipes with **counter-translating `overflow: hidden` curtains** (`translateY(100%→0%)` on wrapper, `translateY(-100%→0%)` on inner)—pure `transform` WAAPI animations that avoid Blink's SVG `<clipPath>` layout invalidation.
- **Analytical Interruption:** Store `(t0, x0, v0, target, k, z)` per active icon. On mid-flight retrigger, evaluate $(q(\Delta t), \dot{q}(\Delta t))$ analytically in ~10 ns, solve the new spring IVP, sample 32 front-loaded stops ($u_i=(i/32)^{1.6}$), and swap WAAPI animations. On settle, collapse back to the verbatim target-weight SVG. Under `prefers-reduced-motion: reduce`, swap static SVG immediately.

### Data Model (21.5 B/icon gzipped)
```ts
type CompiledRig = {
  v: VerbId; a: [number, number]; h?: [number, number]; m: 'p' | 'w' | 'b';
  p: Array<{ sig: string; r: RoleCode; o: [number, number]; f: 's' | 'k' | 'c'; k?: number }>;
};
```

### Worked Examples (All Inferred Zero-Shot by `probe-rig.mjs` + `probe-fill.mjs`)
- **`bell`**: `regular` dome (`1`) + bottom arc (`0`) touch at `(96,192)` and `(160,192)`. Inferred: `verb: ring`, crown pivot `[128, 38]`, `0: pendulum @ [128, 192]`, `1: chassis`, fill `0: ink, 1: solid` (**0.00% pixel error**). Impulse swings shell about `[128, 38]` while clapper lags laterally by phase $\Delta\phi(\zeta)$.
- **`trash`**: `duotone` closes the open U-bin (`3`). Top bar (`0`) and handle (`4`) merge onto `lid` hinge **`[216, 56]`**; ribs (`1,2`) become `interior(follow)`; `verb: hinge`; fill `0: ink, 1: cut, 2: cut, 3: solid, 4: ink` (**0.00% pixel error**). Lid hinges open while ribs follow vertically.
- **`wifi-high`**: Circle-fitting groups 3 concentric arcs (`1,2,3`) around `(128, 220)` plus focal dot (`0`) at `(128, 204)`. Overlap `0.31 < 0.62` routes to `verb: radiate`, `mode: bloom-stroke`. Dot pulses, arcs ripple outward (`rank 0→1→2`), and the solid fill wedge blooms from `(128, 204)`.
- **`acorn`** *(obscure long-tail icon)*: Open U-nut (`0`, closed by duotone), cap (`1` touching `y=112`), curved top stem (`2` to `y=16`). Narrow non-grounded top span yields `verb: ring`, stem pivot **`[128, 22]`**, `1: attached(hinge)`, auto-fill error **0.49%**. It bobs gently from its stem rather than bouncing generically.

---

## 3. API & Extensibility

### Every Customization Level (Plain HTML + React)
```css
/* 1. Whole app / brand */
:root { --ag-stiffness: 340; --ag-damping: 0.78; --ag-amplitude: 0.85; --ag-tempo: 1; }
/* 2. Set / category (built-in themes: swiss | tactile | playful | editorial) */
[data-ag-set="alerts"] { --ag-stiffness: 420; --ag-damping: 0.34; --ag-amplitude: 1.2; }
[data-ag-set="nature"] { --ag-stiffness: 140; --ag-damping: 0.68; --ag-tempo: 1.3; }
```
```html
<!-- Plain HTML / SSR / Web Component -->
<ag-icon name="bell" weight="regular" data-ag-set="alerts" trigger="hover"></ag-icon>
<!-- Single icon / single use -->
<ag-icon name="trash" verb="hinge" style="--ag-damping:0.42;--ag-amplitude:1.4"></ag-icon>
```
```tsx
// React: thin ~25-line wrapper over <ag-icon> (SSR emits static verbatim <svg>)
<AfterglowProvider character="tactile" sets={{ alerts: { damping: 0.34 } }}>
  <Bell weight={unread ? 'fill' : 'regular'} set="alerts" />
  <Trash weight="duotone" damping={0.42} amplitude={1.4} onClick={remove} />
</AfterglowProvider>
```

### Contributor Effort & Phosphor Upgrade Safety
- **New motion verb:** 1 pure function in `verbs.ts` (~15–25 lines); immediately applies to all 1,512 icons.
- **New icon / hero override:** Drop raw SVGs and run `build` (0 lines). Optional hand-tune: 4–8 lines in `overrides.json` keyed by `sig`.
- **New brand/set character:** 1 CSS block or preset object (4–6 lines).
- **New Phosphor release:** Run `pnpm build:rigs && pnpm verify:rigs`. Element reorders are absorbed by geometric `sig` (97.5% unique; recovered 89/157 real Phosphor 2.1 regular-vs-duotone reorders). True redraws or new cutouts are caught automatically by CI diffing `sig`s, pivot shifts (`> 8px`), fill error (`> 5%` auto-demotes to `whole-wave`), and rest-state 0.00%-pixel checks.

---

## 4. Evidence & Sources

Re-run all probes in `docs/research/neon/` with Node 24 + `$AGENT_BROWSER_EXECUTABLE_PATH` (Chromium 161):

| Probe | Command | Measured Result |
|---|---|---|
| **Rig Inference (1,512 icons)** | `node probe-rig.mjs` | **1,395** articulated (92.3%) + **109** directed-single (7.2%) + **8** fallback (0.5%); **893** behavioral signatures; **98.7%** same-category pairwise distinctiveness; **21.5 B/icon** gzipped (32.5 KB total). |
| **Auto Fill Partition (1,512 icons)** | `node probe-fill.mjs` | 1,235 high-overlap icons: **0.81% median pixel error**, **994 (80.5%) $\le 5\%$** (`bell`, `trash`, `lock-simple`, `folder`, `heart`, `star`, `metronome` all **0.00%**). 241 icons $>5\%$ auto-route to `whole-wave`; 277 low-overlap to `bloom-stroke`. |
| **Perf (1,000 idle + animating, 4× CPU throttle)** | `node probe-perf.mjs && node probe-compositor.mjs` | Idle 1,000 icons: **53.7 ms** mount, **6,180** DOM nodes vs prototype **160.8 ms**, **19,320** nodes. 5 animating (45 frames, 4× throttle): **2.12 ms/frame** main thread (**1.59 ms** script, **4.72 ms** layout) vs prototype **20.39 ms/frame** (**38.5 ms** script, **195.8 ms** layout)—**9.6× faster**. 25 animating: **6.28 ms/frame** (60fps). |
| **Spring $C^1$ & Bytes** | `node probe-perf.mjs` | 200 random mid-flight interruptions: max position error **$4.44\times10^{-16}$**, velocity **$1.42\times10^{-14}$**; 32-stop front-loaded curve $\le 2.52\%$ worst-case error. Minimal `<ag-icon>` core: **1,052 B gzipped**; deduplicated 3-weight geometry + rig: **~195 B/icon gzipped**. |
| **Reorder Resilience** | `node probe-resilience.mjs` | **95.1%** of multi-part icons (97.5% of parts) uniquely fingerprinted order-independently. |

**Sources:**
- Apple WWDC23 *Animate symbols in your app*: https://developer.apple.com/videos/play/wwdc2023/10185/
- Apple WWDC25 *What's new in SF Symbols 7*: https://developer.apple.com/videos/play/wwdc2025/229/
- Chi et al., *The EMOTE Model for Effort and Shape*, SIGGRAPH 2000: https://dl.acm.org/doi/10.1145/344779.352172
- Kazi et al., *Motion Amplifiers*, CHI 2016: https://doi.org/10.1145/2858036.2858386
- Heider & Simmel, *An Experimental Study of Apparent Behavior*, Am. J. Psych. 1944: https://www.jstor.org/stable/1416950
- Pentland & Williams, *Good Vibrations*, SIGGRAPH 1989 (UNVERIFIED direct URL; verified via U of Toronto index)
- Chromium Blink SVG compositor transform rules (`CheckCanStartTransformAnimationOnCompositorForSVG`) & CSS `linear()` easing (developer.chrome.com, direct source paths UNVERIFIED)
- Local baselines inspected: `prototype/src/{engine.js,build.mjs}`, `vendor/pa/src/registry/icons/{bell,animated-icon}.tsx`, `vendor/iconimate/registry/icons/bell.tsx`.

---

## 5. Three Strongest Failure Modes & Cheapest Kill Experiments

1. **Semantic/joint misfires in the long tail.** `probe-rig.mjs` caught two: `air-traffic-control` got `ring` (thin antenna tripped `isTopHung`), and `lighthouse` got `thrust` (`navigation` tag). *Kill test (2h):* blind-rate 60 random uncurated long-tail icons; if $>10\%$ look jarring after tightening grounding rules, add a cached build-time LLM verb pass (0 runtime cost).
2. **Straight curtain wipes or edge clipping.** Counter-translating `overflow: hidden` curtains have a straight edge (no wavy meniscus) and can clip parts rotating outside 256×256. *Kill test (1h):* side-by-side 16/24/48px capture on Safari + Android Chrome comparing rotated curtains + radial `clip-path: circle()` + 15% overscan padding against the prototype wave.
3. **Rapid hover scrub promotion churn.** Swapping `innerHTML` across 100 icons at 120Hz could spike style recalc on low-end Android. *Kill test (1h):* script a 100-icon sweep under 6× CPU throttle in CDP to verify a 30ms hover-intent delay + 8-slot stage cap keeps p95 $< 8\text{ ms}$.

---

## 6. Ideas Rejected

- **Hand-authored per-icon rigs (`pa` / `iconimate` / Lordicon)**: unmaintainable at 1,512 icons; cannot restyle brands or sets.
- **Lottie / Rive / Canvas / WebGL**: breaks `currentColor`, inline SVG SSR, and adds 40–150 KB runtime overhead.
- **Runtime VLM/LLM animation**: non-deterministic, slow, costly, unverifiable.
- **Per-frame rAF SVG `<clipPath d>` wave**: measured 20.39 ms/frame on 5 icons at 4× CPU throttle.
- **Static CSS keyframes without spring IVP**: snaps on interruption and ignores continuous `--ag-*` physics.
- **SVG `<g>` WAAPI without `contain: layout style`**: caused 177.6 ms layout over 45 frames in Chromium CDP.
