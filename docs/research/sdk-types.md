# React SDK types and editor cost

Control artifact: `d4cbc00fe2d6388fd134e9ef02f01d0f3863163d`

## What the SDK can check

An icon already knows its original score. A consumer can [edit it or supply a preset](../sdk.md#reusing-a-score-in-typescript) without losing SVG props, refs or inline previews.

| Boundary | What the code knows | What the declarations promise |
| --- | --- | --- |
| [Compiler](../../src/compile/score.js) and [stage](../../src/react/stage.js) | The callback receives the shipped score before any custom moves run. | Narrow a `BuiltinClause` by `move`. A jab has two coordinates, a swing has a number and a pour has a route. |
| [Parser and player](../../src/score.js) | Text can name a move from context. The player handles `pour` separately and checks for a custom move before a built-in. | Parsed data stays editable. `Score` checks built-ins. `Score<keyof typeof moves>` includes local moves and overrides. A direct prop can also accept names from context. |
| [React component](../../src/react/base.js) | A region shares appearance, triggers, motion and moves. Each icon gets its own score and progress. | `IconContextProps` describes a region. `IconProps` adds per-icon controls. Both preserve Phosphor's SVG props and ref. |
| [Motion helpers](../../src/react/motion.js) | A literal sequence has known endpoints. The player also accepts arrays built at runtime and clock functions. | A keyframe tuple needs at least two frames, starting and ending at zero. A timed frame uses its first coordinate for that check. |
| [Package generator](../../tools/sdk.mjs) | The moving and static exports share declarations. Only a moving icon carries the original score. | Check for `icon.score` before reading it. Direct imports expose just the icon and its aliases. |

## Choices that affect consumers

1. **Keep each move distinct.** The [correlated union examples in TypeScript](https://github.com/microsoft/TypeScript/issues/30581) and [Chart.js dataset types](https://github.com/chartjs/Chart.js/blob/v4.4.7/src/types/index.d.ts#L3581-L3586) illustrate why the name and its data need to travel together. The `Amounts` table maps each name to its amount. `Movement` gives each name a separate `MoveStep` before combining the cases. This preserves `Extract<BuiltinClause, { move: "jab" }>`. One object with several names in its `move` field would make that extraction return `never`.
2. **Let each preset specify its vocabulary.** [Polymorphic variants](https://www.math.nagoya-u.ac.jp/~garrigue/papers/variants.pdf) and [Redux's open action set](https://phryneas.de/redux-typescript-no-discriminating-union) informed the split between authored and dynamic scores. A global registry would leak local names into unrelated components. A `Record<string, CustomMove>` annotation erases the keys that catch spelling mistakes.
3. **Check a reusable editor's result.** `ScoreEditor` defaults to a built-in score. Give it a named result type for custom moves. TypeScript 5 rejected valid assignments when the editor took the names directly and inferred variance through the conditional score type. The package check covers typed variables, JSX spreads and incompatible edits in both directions.
4. **Use React's existing props.** `SVGProps<SVGSVGElement>` includes the ref. Keeping the optional attributes mapped lets TypeScript check a spread lazily. Inferring prop keys at every JSX call cost more on a toolbar and some variants missed invalid props in spreads.
5. **Give common calls a direct match.** `format(parse(text))` can use the editable array signature. Readonly data still has a signature of its own. Literal keyframes match the tuple directly. The generic overload admits dynamic arrays while retaining the endpoint checks for tuples.

## Why the declarations are grouped

The original root re-exported 1,512 individual icon files. The first type changes lowered instantiation counts but made edits involving score callbacks slower. The [TypeScript program](https://github.com/microsoft/TypeScript/blob/v5.9.3/src/compiler/program.ts) still had to revisit the catalogue on edits. Work on [incremental type checking](https://aronzwaan.github.io/assets/oopsla22.pdf) and [Kotlin's compilation dependencies](https://blog.jetbrains.com/kotlin/2022/07/a-new-approach-to-incremental-compilation-in-kotlin/) suggested measuring the files each import makes reachable.

The generator keeps one copy of every icon's declaration, including its regular and fill previews, score and deprecation tags. The root and SSR entry points re-export 95 private groups of up to 16 icons. Each individual path re-exports only its own names from one group. The existing JavaScript files and package export map stay the same.

A shared list of named re-exports still loaded every icon. Duplicating the declarations almost doubled their total size. A single file made one direct import load the whole catalogue. Groups of 16 kept root edits close to the fastest group sizes tested while limiting how much a direct import loads. The [Bell example](../sdk.md#reusing-a-score-in-typescript) opened 72 files with direct paths and 168 with the root in the test project, including the standard library and React.

The generator also [transpiles the eleven unbundled modules together](https://bun.com/docs/bundler) and keeps their source paths in `dist/sdk-modules`. It flattens their relative imports when writing `dist/lib` inside the package. That removes ten process launches per build and keeps the intermediate modules out of npm.

When changing the template, keep its shared import on the first line and every public name in an exported constant declaration. An explicit export declaration in [types.d.ts](../../src/react/types.d.ts) keeps helpers private. Otherwise the internal `Target` type collides with the icon of that name in the barrel.

## Reproducing the checks

Build with `npm run build`, then run `node tools/sdk-types.mjs /path/to/typescript-project`. The [package check](../../tools/sdk-types.mjs) borrows the compiler and React types and compiles a temporary TSX consumer through the built export map under Bundler and NodeNext. It checks both directions of the move vocabulary and parses all 1,635 regular and alternate scores. Run `node tools/notation-check.mjs` for text round trips. The compiler and player still own numeric ranges, part indices, pivot counts and timing relationships.

The consumer exports functions that find a swing, find a draw and filter the pours. A private interface in the inferred result produced TS4023 when another library emitted its declarations. `MoveStep`, `DrawStep`, `LinearPour` and `CircularPour` give those results public names. `--declaration --noEmit` checks that the compiler can name them while keeping test artifacts out of the package.

The local checks used TypeScript 5.7.2 and 5.9.3 with React 18 types, and 5.9.3, 6.0.3 and 7.1.2 with React 19 types. The check caught 42 seeded defects, including four private types that would break declaration emit. Clean copies passed before and after. Separate consumers resolved every one of the 6,048 per-icon routes in each mode and compared the metadata for all 3,042 public icon names.

The npm archive went from 1,916,779 to 1,873,633 bytes. All 3,038 JavaScript files and five minified browser builds matched byte for byte. These comparisons cover delivered code and package size. They do not measure frame rate on a user's device.

## Editor measurements

Run `node bench/sdk-editor.mjs /path/to/before /path/to/after` on two apps with the packages installed, matching React types and TypeScript 5 or 6 in the first app. The [benchmark](../../bench/sdk-editor.mjs) alternates apps and includes invalid edits. It reports diagnostics plus hover for a toolbar with 25 icons, including five inline edits. Run it again with the arguments reversed. Compare root and direct imports separately.

The wider check below used the TypeScript 5.9.3 server against installed archives on a shared Mac. Each median covers four launches with 24 measured weight edits each. A request includes the change, semantic diagnostics and hover. One edit in four used an invalid weight. The server had to flag it and clear the diagnostic on the next valid edit.

| Workload | Original root | Updated root | Original direct | Updated direct |
| --- | ---: | ---: | ---: | ---: |
| 25 imports, one rendered icon | 23.73 ms | 16.29 ms | 11.79 ms | 10.86 ms |
| Mixed SVG props, context, SSR and motion | 44.72 ms | 19.40 ms | 12.42 ms | 13.86 ms |
| 25 rendered icons, five score callbacks | 53.12 ms | 34.06 ms | 18.96 ms | 20.80 ms |

The root medians also improved on TypeScript 6.0.3 and the native 7.1.2 server. Some slower edits took longer. In a second run of 384 back-to-back weight edits on the native server, the mixed example's median fell from 51.27 to 42.73 ms while its p90 rose from 76.26 to 84.30 ms.

Direct imports already skip most of the catalogue. With an inline callback, the checker still has to compare the individual move variants. Over 320 incremental edits using the 5.9.3 language service, the direct toolbar median rose from 15.56 to 17.51 ms. The root toolbar median fell from 38.96 to 22.15 ms.

Sharing an edit outside the component lets the [player](../../src/react/stage.js) reuse its prepared score across progress changes. For an edit used in several places, a separate module also lets the editor check just that file. On the updated direct toolbar, 96 changes to the amount took a median of 19.50 ms inline and 5.68 ms in a separate `ScoreEditor` module. Checking the module and the toolbar together took 21.82 ms. Choose the split for reuse.

**Import limits.** Use the named exports of `phosphor-fluid/lib` for the bases and context. The upstream ESM paths `dist/lib/context`, `dist/lib/IconBase` and `dist/lib/SSRBase` are unavailable here. The CommonJS paths share a bundle, so use `SSR.BellIcon` for the static icon with `require`. The ESM `/ssr` entry exports static icons directly.
