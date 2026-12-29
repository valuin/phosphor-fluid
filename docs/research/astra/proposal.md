Control artifact: `prototype/demo.html` SHA-256 `5e012a51411392dee8e62de4f9596b5e782d319f92fdcc34eabc2691544f15c7`

# Cast the whole toolbar together

**Ship a compiler that can see the neighbors.** Each icon gets a job. Each brand decides how that job may be performed. At build time, render competing takes and choose a combination that makes nearby actions easy to tell apart. The same bell could ring immediately in an inbox and wind up beside a vibrating phone. Freeze the result per set so icons never change personality as the user navigates.

## Four ways to frame the problem

1. **Mechanics.** The pivot of a lid matters more than the easing curve.
2. **Acting.** “Ring” survives changes in tempo, force and emphasis.
3. **Editing.** A weight change can happen *after* the meaningful action. This frees us from inventing joints inside a welded silhouette.
4. **Perception. My bet is on the set.** Two individually good performances can make a bad pair. A single-icon generator cannot see this failure.

The closest set-level result I found was [Laursen et al.](https://elenagarces.es/pdf_papers/laursen_PG2016_icon.pdf). They optimized sets of **static** candidates using human ratings. Their comprehension score tracked understanding. Their identifiability result was inconclusive. [Ternes and MacLean](https://www.cs.ubc.ca/labs/spin/sites/default/files/local_pdfs/ternes2008eh_0.pdf) found that length and unevenness mattered in tactile rhythms. Transfer to vision is **UNVERIFIED**. [MotionGraphicsBench](https://arxiv.org/abs/2611.10592) reports 93.3% agreement with people on 180 animation judgments, but each verifier knows a specific prompt. It cannot tell us which adjacent performances to commission.

[SF Symbols](https://developer.apple.com/sf-symbols/) propagates annotated drawing guides across weights. [Lordicon](https://lordicon.com/docs/web) exposes triggers and named sequences. Locally, [PA’s Wi-Fi](file://vendor/pa/src/registry/icons/wifi-high.tsx) authors staggered arcs and [Iconimate’s trash](file://vendor/iconimate/registry/icons/trash.tsx) cuts a compound glyph at a measured seam. Keep their specific intent. Replace per-icon timelines with a competition among rendered alternatives.

## What actually runs

**1. Give the editor a cheap decision.** `verbs.mjs` assigns 688 family prefixes to actions, longest match first, plus a logo rule. I wrote the vocabulary. This is deliberate human semantics, with zero learned accuracy claims. Every one of 1,512 names resolves to one of 42 intents. Unknown roots fail compilation. A single-path airplane flies along its heading. An acorn lands point-first, compressing 12% vertically around its bottom at y=240. Logos retain their shape and shift emphasis only. An editor can forbid that too.

**2. Bind actions to geometry.** `action.mjs` alone owns selectors and kinematics. Read transformed bounds and primitive types once. Inside common frames, target the changing badge. Emit `[reading, [[element, pivotX, pivotY, dx, dy, degrees, scaleXΔ%, scaleYΔ%, fade%, lag%, curve]…]]`. Trim trailing zeros. Index −1 moves the group. Other indices are generated addresses valid only for this art digest. 680 plans address individual elements. The rest move the object as a unit.

| Icon | Compiled action in 256 units |
|---|---|
| bell | Swing shell and clapper together around (128,32), with a damped oscillation scaled by 16°. Counter-slide the small lower arc by up to 15 units, 8% late. |
| trash | Find the long horizontal lip. Both shapes ending at or above it turn 15° about (216,56). The bin stays planted. |
| wifi-high | Expand the emitter at (128,204) by 55%. Starting at 16%, 32%, 48%, expand and dim each arc outward, then restore it. |
| metronome | Intersect the diagonal’s lower end with the crossbar at (128,168). Rotate only that line through −2 atan(80/88), rounded to −85°, then back. |

**3. Audition the set.** Supply toolbar membership as edges. For the corpus I connected each outline to its four closest alpha-overlap neighbors in its Phosphor Figma category, yielding 4,404 distinct pairs. Sample four readings of the same trajectory, straight, early, late and echo. Following the separation of path and timing in [motion warping](https://www.cs.cmu.edu/~aw/pdf/motion_warping.pdf), preserve the physical pivot and vary the clock.

Render 11 moments at 24px. Sum absolute alpha change from rest in each cell of a 3×3 grid. Normalize the resulting 99 values together. Eight passes visit the most connected icons first, choosing the reading minimizing summed squared excess cosine similarity above .72 plus a small preference for simple timing. Pins remove choices. A release should freeze approved takes and reopen only affected neighborhoods. No runtime randomness.

| Near-identical motion traces, cosine ≥ .95 | One timing | Shuffled median¹ | Solved |
|---|---:|---:|---:|
| 24px | 842 | 272 | **13** |
| Same decisions, 16px, 16 samples | 801 | 253 | **13** |
| Quiet set, 24px, 60% force, no echo, recompiled | 839 | 315 | **58** |

¹ 100 seeded permutations preserving the solved timing counts. Quiet changed 508 readings. At .90 the standard 24px count goes from 1,452 to 29. Every icon changes pixels, including all 117 singletons and 259 divergent silhouettes. The weakest 16px change totals only 0.84 opaque pixels (`cell-signal-none`).

**Important counterexample.** Collapse time and 1,160 pairs still match spatially versus 1,185 before. Rhythm does most of the work. `contrast.mjs` additionally subtracts strokes shared by siblings and replays the verb on the residual mark. A naive subtraction separated a phone arrowhead from its shaft. Close over touching bounds first and abstain if the whole drawing joins. Only nine alternatives survived and three were picked. Spatial matches fell by four. Leave this out.

**4. Play one reversible track.** The prototype’s automatic branch attaches the same pop and wave to unrelated objects. Delete the part reconstruction, mask and per-frame wave strings. During activation only, place three official SVGs in an isolated stack. Perform on regular strokes through 56%, blend regular → duotone by 78%, then duotone → fill by 100% using complementary smoothstep opacity and additive `plus-lighter`. Reverse the same track to deselect. Duotone ↔ fill travels only the last segment. This intentionally gives up simultaneous articulation and filling. In the [sample strip](docs/research/astra/sheet.png), Wi-Fi briefly shows both wedge and arcs.

One scheduler owns `rest(weight) | running(position, velocity, target, plan)`. Retarget a bounded cubic from the sampled position and velocity. Across 18,018 scalar redirects, position error was zero and velocity error below 2e−16/ms. DOM interruption remains **UNVERIFIED**. Reduced motion, including a mid-run preference change, cancels and installs the target immediately. SSR emits one official SVG inside an accessible host. Keep it through hydration. One delegated listener activates loaded scores. Restore that static representation at settlement. Use inherited currentColor, a 256 viewBox and host sizing. The probe fixes 24px for measurement.

## Proposed public boundary

One build manifest, also consumed by the HTML build transform. Merge app → set → icon → use. A use can pick another compiled take without rerunning the optimizer.

```js
export default defineMotion({
  app: { ms: 640, gain: 1 },
  sets: { clinic: { ms: 420, gain: .6, echo: false,
                    together: [['bell','phone','trash']] } },
  icons: { bell: { reading: 'early' } }
})
```
```jsx
<MotionSet name="clinic">
  <Icon name="bell" weight={on ? 'fill' : 'outline'} ms={480} />
</MotionSet>
```
```html
<nav data-motion-set="clinic">
  <ag-icon name="bell" weight="outline" ms="480"></ag-icon>
</nav>
<script>document.querySelector('ag-icon').setAttribute('weight','fill')</script>
```

The HTML transform inserts static children. The React adapter and custom element forward weight changes to the same player. These bindings are **UNVERIFIED**.

**Contributing.** Existing-family icon, zero authored lines after import. New root, one vocabulary entry. New motion, one mapping plus a selector and tracks (the metronome case takes six lines). New set, one manifest entry. New release, one source pin and regeneration. CI should reject missing names, changed selector cardinality, unexpected paint and rest-image diffs. Review altered motion strips and unresolved pairs. Reversing element order initially changed 102 bindings. A deterministic source-order-independent tie-break reduced that to zero across the corpus. Changed geometry still needs review.

## Evidence and shipping decision

**Rest and size.** Six paired full-grid PNGs matched byte-for-byte in Chromium at 24px. That covers 4,536 official states in black and again in blue. Blue references explicitly tint three hard-coded black strokes in duotone `code-block`. Preserve all source geometry. The name, all three SVGs and chosen plan cost 492 B median, 744 B p95 individually gzipped as JSON, or 333,212 B together. Motion alone costs 33 B median raw, 14,579 B gzipped across the library. The shared probe renderer is 1,088 B gzipped, excluding scheduler, loaders and bindings. Import only the required icons.

**Directional desktop evidence.** React 19.3.1 production mounted 200 and 1,000 distinct 24px hosts on macOS arm64, Chromium 161, no throttling. Three alternating runs each, 12 warm-up frames then 96 forward/back seeks, four active (bell, trash, Wi-Fi, check). Static hosts require zero animation callbacks or writes. At 1,000, 6,815 descendant elements idle versus 22,077 with the prototype engine and its automatic recipe extended to the same names. Activation adds 44 elements in 0.6–0.8 ms. No React updates per frame. Main-thread JS evaluates tracks and writes SVG transforms and opacity. [Blink checks SVG compositing eligibility](https://chromium.googlesource.com/chromium/src/+/HEAD/third_party/blink/renderer/core/animation/compositor_animations.cc), so budget for paint.

Final p95 JS was ~0.2 ms for all four at both sizes. At 1,000, CDP task time averaged 3.32–3.60 ms/frame versus 11.46–15.49 for the control. Both had p95 frame gaps below 17 ms. Different choreography and variable host load preclude a speedup claim. GPU time, Android, SSR hydration and live reduced-motion changes are **UNVERIFIED**.

From this folder, Node 24.15, configured headless shell and local Bun cache (Playwright Core 1.66.1, React/DOM 19.3.1, Scheduler 0.28.0)—

```sh
proctor run -- node probe.mjs --sheet
proctor run -- node contrast.mjs
proctor run -- node interrupt.mjs
proctor run -- node bench.mjs --raw
```

## Three ways to lose

1. People may see the same gesture despite different rhythms. Excel and Word still collide. **Cheapest kill test** — give 12 people 20 randomized, blinded paired clips at 24px, solved versus shuffled, including ten obscure pairs. Ask which feels less repetitive and which fits the objects. Stop if fewer than eight prefer solved overall or object fit falls. Budget 10 minutes per person.
2. Fading between incompatible silhouettes may look like a double exposure. Reject the transition if frame stepping produces a false state in check, Wi-Fi or lock.
3. Layer creation and repaint may miss budget on cheap phones. Gate on a physical low-end Android React grid, four active among 1,000 for 30 seconds, p95 frame gap under 20ms.

**Rejected.** Hash-based delays ignore neighbors. Universal path morphing invents correspondences. Unconstrained generated keyframes make releases expensive to review.
