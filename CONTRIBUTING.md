# Contributing to phosphor-fluid

The most useful things you can send:

- **An icon that moves wrong.** [Open an issue](https://github.com/valuin/phosphor-fluid/issues/new) with its name, its weight, your browser, and what it should do.
- **A better movement for an icon.** It is one line of text, called a score. [Change an icon](#change-an-icon) shows how to edit it.
- **A bug fix** in the React package, the player or the site.

## Set up

You need Git, Node.js 22 or later and [Bun](https://bun.sh). [Fork the repo](https://github.com/valuin/phosphor-fluid/fork), then clone your fork:

```sh
git clone https://github.com/<you>/phosphor-fluid
cd phosphor-fluid
npm run setup
npm run build
```

`npm run setup` downloads what the repo doesn't hold: Phosphor's drawings, the packages the site uses, and a headless Chromium in which the tools measure and test the icons. `npm run build` writes the npm package to `dist/package` and the gallery to `dist/site.html`. Open that file in a browser to see your changes.

## Change an icon

These steps change the umbrella.

1. Find its score. There is one file per category in `src/scores/`:

   ```sh
   grep "^umbrella:" src/scores/*.txt
   ```

   It is in `weather.txt`:

   ```
   umbrella: 1,2 pinch 50 @128,136 0-70 ; all slide 0,-10 20-84 ; pour out @128,136 28-62
   ```

2. See which number belongs to which part of the drawing. This writes a picture with the parts numbered:

   ```sh
   node tools/sheet.mjs dist/umbrella.png umbrella
   ```

3. Edit the score. [docs/writing-scores.md](docs/writing-scores.md) lists every move and has advice on choosing one. The panel in the [gallery](https://phosphorfluid.valtrizt.com) lets you try moves with sliders and copy the score.

4. Draw the icon at ten moments, and look for parts that come loose or a movement that is hard to follow. `select` is the change from outline to filled; `outline` and `filled` draw the movement without the change:

   ```sh
   node tools/strip.mjs dist/umbrella-strip.png select src/scores/weather.txt umbrella
   ```

5. Check the file. The last line must say `0 remarks`:

   ```sh
   npm run check -- src/scores/weather.txt
   ```

6. Run `npm run build` and try the icon in `dist/site.html`.

## Find your way around

| Path | What it holds |
| --- | --- |
| `src/scores/` | the scores, one line per icon |
| `src/score.js` | reads and writes scores |
| `src/player.js` | plays one icon |
| `src/become.js` | turns one icon into another |
| `src/time.js` | how long a movement takes, the presets, and the setting for less motion |
| `src/react/` | the React package; [docs/sdk.md](docs/sdk.md) explains its design |
| `src/compile/` | turns scores and Phosphor's drawings into icon data |
| `src/listen.js` | reacts to the pointer and the keyboard |
| `src/element.js` | `<fluid-icon>`, an element for pages without React; not in the npm package |
| `site/` | the gallery, the sandbox and the benchmark page |
| `tools/` | the build and the checks |
| `bench/compare/` | the benchmarks against other icon sets; [docs/bench](docs/bench/README.md) explains them |

## Check your change

Run `npm run build`, then the checks for the part you changed:

| You changed | Run | It passes when |
| --- | --- | --- |
| a score | `npm run check -- <scores file>` | it ends with `0 remarks` |
| | `node tools/scan.mjs '' <scores file>` | every line says `0 of` |
| `src/player.js` or `src/compile/` | `node tools/moves-check.mjs` | each weight says `still: none` and `wrong end 0` |
| | `node tools/interrupt-check.mjs` | it says `over 2%: 0` |
| | `node tools/duotone-check.mjs` | it says `over 4%: 0` |
| `src/become.js` | `node tools/swap/sweep.mjs regular 1` | it says `bad 0` |
| `src/score.js` | `node tools/notation-check.mjs` | it says `0 problems` |
| `src/react/` | `node tools/pixels-check.mjs` | it says `over 2% different: 0` |
| | `node tools/sdk-check.mjs chromium` | it says `0 failed` |
| `src/react/value.js` or `src/extras.js` | `node tools/value-check.mjs chromium` | it says `0 failed` |
| React types or SDK exports | `node tools/sdk-types.mjs /path/to/typescript-project` | both Bundler and NodeNext report `OK` |
| `src/listen.js` or `src/element.js` | `node tools/build.mjs && node tools/bindings-check.mjs` | no line says `FAIL`; it needs all three engines, see below |

For the [SDK type check](docs/sdk.md#proof), point the command at a project with TypeScript and `@types/react` installed. It reads that project's tools and checks the package you just built.

To compare editor latency, run `node bench/sdk-editor.mjs /path/to/before /path/to/after`. Each app needs its SDK version installed as `phosphor-fluid` and matching React types. The benchmark borrows the first app's TypeScript 5 or 6 language service. It checks diagnostics and hover after 80 edits per import style, all in memory. Repeat with the apps reversed to check for startup and load effects.

GitHub runs the two checks for scores on every push and pull request. There are no automatic checks for `site/`, so try your change in `dist/site.html`.

Browsers differ in how they draw, so a change to the player or the React package is worth testing in Safari's and Firefox's engines too. `npm run setup -- webkit firefox` installs them, and `node tools/sdk-check.mjs` without `chromium` then tests all three.

## Extra icons

`src/extras.js` holds the icons that Phosphor doesn't have. Each is one drawing, as [`defineIcon`](docs/sdk.md#your-own-drawings) takes it, with no code of its own. An icon belongs here if:

- Phosphor has nothing that does the job;
- it is useful in many kinds of apps. An icon for one app stays in that app;
- it looks like Phosphor: its grid, line widths and round ends, and shapes of Phosphor's where they exist;
- it works in all six weights, filled and duotone included;
- its name isn't taken by a Phosphor icon. The build stops if it is.

Run `node tools/sdk.mjs --pack` and `node tools/value-check.mjs chromium`, then look at it on the Extras page of `dist/site.html`, also at 16 px.

## Send it

- Name commits after [Conventional Commits](https://www.conventionalcommits.org), such as `fix(scores): open the umbrella wider`.
- In the pull request, say which checks you ran. For a change to an icon, add the picture from step 4 of [Change an icon](#change-an-icon).
- Contributions are published under the [MIT license](LICENSE), like the rest of the project.

## Release

For maintainers:

1. Set the new version in `package.json` and run `npm run build`.
2. Run `npm publish` in `dist/package`.
3. Run `bunx wrangler deploy` to put the gallery online.
