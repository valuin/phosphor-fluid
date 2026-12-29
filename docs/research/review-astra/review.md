# Keep the compiler. Redesign playback around visible actions.

A personal gesture has to survive selection, reversal and a new brand. Today the player can erase precisely the joint that makes an icon recognizable.

Control artifact: `prototype2/player.js` SHA-256 `1d5b5e52bfe9c8fe94db1367c12e19a474b4425d2bafc95db07299805a4eb421`

## Ranked by damage

**1. Selection silences the object.** 676 icons have exclusively part tracks. Those wrappers exist only on the outline. Hover a filled trash can and the lid animates behind an opaque replacement. In 11 samples at 24px, 682 filled gestures without body changed less than one opaque pixel’s worth of alpha at peak. Of those, 619 changed exactly zero. Six “still” icons also lose their group fade because `paint` applies opacity only to children. On deselection, split gestures finish at 64% while the fill barely starts draining at 60%. Body can disguise this with a wobble.

Compile a visible action per supported state. For a welded fill, split it at a reviewed seam or devise a whole-object action. Check that each state actually moves its intended part. Fail silent gestures before scoring similarity. Give duotone a real endpoint. Today `rest()` is binary.

**2. The semantics are less reusable than advertised.** Keeping 688 searchable words is cheap. Keeping two authorities consistent is expensive. 464 roots match just one icon after precedence rules. Three never win. 123 names compile with a deliberately nonexistent verb because the badge selector returns first. `file-html` says fold and types. 832 plans move only the whole object. 545 icons share exact tracks *and* reading with another icon, including screwdriver and planet.

Keep human intent. Generate a reviewable manifest keyed by name with verb, role bindings, support, direction and source digest. Prefixes suggest assignments. A new descendant must pass role and direction checks before inheritance. Badge becomes a target, never a second dispatcher. Diff changed bindings and strips on art updates. Key frozen choices by name too. Inserting one alphabetically earlier file can shift every subsequent array index.

**3. Interruptions jump even when fill is continuous.** `redirect.mjs` retriggered trash at peak. Its lid snapped from 15° to 0°. At half fill, restarting wave phase displaced the clip by up to 0.41px at 24px. Keep one stage and a canonical forward pose function, freeze character during reversal, retarget phase from its current value and slope with bounded cubic controls. In 99 reversals of the actual lid transform, the lid tip’s vertical position stayed continuous and numerical velocity mismatch below 0.007px/s.

That only works on smooth sections. With straight timing the bell’s delayed clapper starts at −46px/s from rest. Smooth lag entrances and wave endpoints, remove rounded body time, and give independent hover impulses their own position and velocity. For live character changes bridge each channel from its current value and derivative. A scalar proof alone cannot cover those cases.

**4. Delete automatic body deformation.** `stage.mjs` attempted all 1,512 mounts. `high-heel` throws because `elements()` discards an extra transparent 256×256 rectangle that `mount()` counts. Seven shapes index six geometries. One parser should own the ordered shape list. Zero-amplitude conversion tests miss this failure.

The arcade heart benefits. The sword bends like rubber, trophy stem leans and rocket pinches. Plain Wi-Fi and metronome gain little. Scissors still never cut. The solver reacts to a fixed sine pulse. Changing the sword’s reading or setting gain to zero left its bent paths identical at 33%, even after remount. Across the corpus, gzipping the actual three-mode JSON costs 144 B/icon plus 686 for preconverted geometry, versus 9 for tracks alone. Keep squash and follow-through as authored joint responses. Drop the solver, runtime converter and per-frame path rewrites from core.

**5. Casting helps rhythm within limits.** I reproduced Astra’s 842 single-timing and 13 frozen collisions. Then I rasterized the actual player on the same 4,404 edges, 3×3 bins, cosine ≥.95. Body runs omit only the invisible heel rectangle.

| Frozen choices | Clinic | Plain | Arcade |
|---|---:|---:|---:|
| Outline hover | 12 | 14 | 15 |
| With body | 19 | 37 | 96 |

Arcade body had 520 with one timing. Recasting changed 782 choices and yielded 101 collisions. The objective penalizes similarity above .72, so it needn’t minimize the .95 count. Plain body selection scored 282, deselection 744, playing selection backwards 992. The metric counts shared endpoint changes as similar motion. Score frame-to-frame motion separately and validate with people.

CSS is unwired. `--ag-force:0` still permits the full lid swing. I simulated resolved presets directly. Alternating 1×/1.4× tempo by sorted index gave 34 plain outline collisions. Arcade already inverts eyes to −0.12 vertical scale. Resolve inherited app → set → icon → use values once per play, bound gain per joint and test advertised ranges. Keep casting optional, off-device and pinned. Let a set, icon or instance select a named action as well as tune numbers. A muted bell needs a different action, even at full force.

## Vocabulary I’d ship

32 composable verbs, with pivots and sequencing in the rig. Bell combines swing and strike. Trash hinges. Metronome sweeps.

`aim launch roll stride bounce drop rise float swing buzz turn sweep hinge slide press blink beat strike fold spread join pour flow charge emit scan draw type stamp flash focus fade`

I inspected seven plain gesture frames each for 60 random names without replacement, seed 20261229. One reviewer. 31 acceptable, 12 binding or labeling fixes including pinwheel’s rotating stick, 17 intent changes below. `corpus.mjs` prints every verdict.

| Sample | Replacement |
|---|---|
| chart-line, not-member-of | draw series or slash |
| racquet, hand-soap, flag-pennant, pizza, tea-bag | strike, press, flow, rise, drop respectively |
| sliders, sliders-horizontal, text-outdent | slide |
| cell-signal-none, cell-signal-slash | fade |
| article-ny-times, identification-card | scan |
| presentation-chart, link-simple-horizontal, pipe | charge, join, flow respectively |

## The bigger bet

**Let the app conduct a transaction across icons.** A file folds toward trash, the lid catches it, then waits for confirmation. Undo returns the same item along its incoming path. Compile roles and contact poses once. Runtime supplies direction, progress and outcome. This gives a set a shared behavior that isolated clips cannot anticipate.

Cheapest test is a 24px file/trash/undo toolbar against polished independent hand-authored clips with identical state feedback. Randomize delays, failure and mid-flight undo. Counterbalance order for 12 people. Proceed only if eight prefer it and fewer misidentify what happened. Superiority remains unproven.

## Reproduction

From this directory run `proctor run -- node` with `corpus.mjs` (optional `--sheet` prints base64), `stage.mjs`, `redirect.mjs`, or `cast.mjs PRESET TRANSITION MODE 1`. Omit 1 to solve all readings. Use `cast.mjs control` for Astra. Transitions include hover, mixed, forward, reverse, mirror and filled. Modes are act and body. Chromium 161, arm64, 18 logical CPUs, one-minute load 3.2–9.0, individual probes under a minute. These are rendering and correctness probes. Gate on physical Android with 1,000 React hosts, five active, counting activation through settlement. Include scrolling and rapid reversals. Require p95 frame gaps below 20ms and report tap-to-first-motion separately. `bench/play.mjs` starts its gap clock after activation.
