// node tools/sdk-types.mjs <TypeScript project> after the SDK build. Borrow its compiler and React types.
import { execFileSync } from 'node:child_process';
import { readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { MOVES, parse } from '../dist/package/dist/lib/motion.js';

const modules = resolve(process.argv[2] ?? '.', 'node_modules');
const icons = Object.values(JSON.parse(readFileSync(new URL('../dist/defs.json', import.meta.url))));
const lines = icons.flatMap(icon => [icon.score, ...Object.values(icon.alt ?? {})]);

// Self-references here resolve through the built package's export map. The repo root exports a different API.
const entry = fileURLToPath(new URL(`../dist/package/check-${process.pid}.tsx`, import.meta.url));
writeFileSync(entry, `
import { createRef, type ReactElement } from "react";
import { ActivityIcon, IconContext, SSR, Target, defineIcon } from "phosphor-fluid";
import type { BuiltinClause, Icon, IconContextProps, IconProps, IconWeight, Move, ScoreEditor, ValueIcon } from "phosphor-fluid";
import { Bell, BellIcon } from "phosphor-fluid/Bell";
import { HeartIcon } from "phosphor-fluid/dist/icons/Heart";
import { BatteryLevelIcon, PieIcon } from "phosphor-fluid/extras";
import { PieIcon as StillPieIcon } from "phosphor-fluid/extras/ssr";
import { BellIcon as Still } from "phosphor-fluid/dist/ssr/Bell";
import { IconBase, IconContext as SharedContext, SSRBase } from "phosphor-fluid/lib";
import { MOVES, duration, format, move, parse, play, type MotionProps, type PlayOptions, type Score } from "phosphor-fluid/motion";

const icons: Icon[] = [BellIcon, ActivityIcon, HeartIcon, SSR.BellIcon, Still, Target];
// @ts-expect-error the score's internal target shape is not a public type
import type { Target as InternalTarget } from "phosphor-fluid/lib";
// A direct import exposes exactly its own exports, including renamed icons.
const bell: typeof import("phosphor-fluid/Bell") = { Bell, BellIcon };
const pulse: typeof import("phosphor-fluid/dist/csr/Pulse") = { Pulse: SSR.Pulse, PulseIcon: SSR.PulseIcon, ActivityIcon };
const ref = createRef<SVGSVGElement>();
const context: typeof IconContext = SharedContext;
const weights = new Map<IconWeight, ReactElement>([["bold", <path d="M0 0h9" />]]);
<IconBase ref={ref} weights={weights} />;
<SSRBase weights={weights} />;
// Drawings of your own.
const ring = { name: "Ring", line: '<circle cx="128" cy="128" r="96" fill="none"/>' };
const RingIcon: Icon = defineIcon(ring);
<RingIcon ref={ref} size={24} trigger="change" weight="fill" score="all pop 10" />;
<IconBase weights={{ ...ring, score: "all pop 10" }} />;
// @ts-expect-error a drawing has a line
defineIcon({ name: "Ring" });
// @ts-expect-error a field that does not exist
defineIcon({ name: "Ring", line: "", shade: "" });
// A held change, its end and its length.
<BellIcon from="regular" weight="fill" progress={0.4} onChangeEnd={() => {}} />;
<BellIcon from={RingIcon} progress={0.4} />;
// @ts-expect-error not a weight
<BellIcon from="heavy" progress={0.4} />;
const wait: number = duration("change", { tempo: 1.8 }) + duration("play", "calm");
// @ts-expect-error neither a performance nor a change
duration("swap");
// Icons that show a number.
const BarIcon: ValueIcon = defineIcon({ ...ring, value: "0 draw" });
<BarIcon ref={ref} value={0.5} weight="fill" trigger="change" role="progressbar" aria-label="Upload" />;
<PieIcon value={0.5} from={BatteryLevelIcon} progress={0.4} onChangeEnd={() => {}} />;
<StillPieIcon value={0.5} size={24} />;
<IconBase weights={{ ...ring, value: "0 draw" }} value={0.5} />;
// @ts-expect-error it has to show something
<PieIcon />;
// @ts-expect-error a number, not text
<PieIcon value="50%" />;
// @ts-expect-error a bell shows no number
<BellIcon value={0.5} />;
// @ts-expect-error the extra icons are not among Phosphor's
import { PieIcon as Missing } from "phosphor-fluid";
const options: PlayOptions = { weight: "fill", soft: true, enter: true };
const played: Promise<boolean> = play(ref.current, options);
if (BellIcon.score !== undefined) format(parse(BellIcon.score));
const parsed = parse("all hop 20");
parsed.push({ move: "hop" });
format(parsed);
const triggers = ["hover", "focus"] as const;
const frames = [0, [1, 0.4], 0] as const;
const moves = { hop: move(frames, (v, { amount }) => "translate(0 " + v * amount + ")") };
move((u, bounce) => u * bounce, moves.hop.transform);
move([[0, 0], 1, [0, 1]], moves.hop.transform);
declare const dynamicFrames: number[];
move(dynamicFrames, moves.hop.transform);
// A local move can replace a built-in. The fill route is handled separately.
const override = { swing: moves.hop };
<BellIcon moves={override} score={[{ move: "swing", amount: [0, 10] }] satisfies Score<keyof typeof override>} />;
const jab: Extract<BuiltinClause, { move: "jab" }> = { move: "jab", amount: [0, 20] };
// Libraries must be able to emit declarations for inferred results of score edits.
export const firstSwing = (own: BuiltinClause[]) => own.find(c => c.move === "swing");
export const drawing = (own: BuiltinClause[]) => own.find(c => c.move === "draw");
export const pours = (own: BuiltinClause[]) => own.filter(c => c.move === "pour");
const score = [
  { move: "hop", parts: [[0], [1]], at: [[20, 40], [60, 80]] },
  jab, { move: "pour", way: "down", on: 1 }
] as const satisfies Score<keyof typeof moves>;
const preset = { moves, score, trigger: triggers } satisfies MotionProps<keyof typeof moves>;
const props = { ...preset, ref, progress: 0.4 } satisfies IconProps<keyof typeof moves>;
const defaults = { moves, trigger: triggers, weight: "bold" } satisfies IconContextProps;
format(score);
const doubleSwing: ScoreEditor = own => own.map(c =>
  c.move === "swing" ? { ...c, amount: c.amount * 2 } : c
);
type HopScore = Score<keyof typeof moves>;
const addHop: ScoreEditor<HopScore> = own => [...doubleSwing(own), { move: "hop" }];
const edit: ScoreEditor<Score<string>> = addHop;
const withHop: MotionProps<"hop"> = { ...preset, score: addHop };
const withSize: IconProps<"hop"> = { ...withHop, size: 24 };
const reusable: MotionProps = withHop;
const reusableIcon: IconProps = withSize;
<IconContext.Provider value={defaults}>
  <BellIcon {...props} onClick={event => event.currentTarget.getBBox()} />
  <BellIcon score={parsed} />
  <BellIcon score={doubleSwing} />
  <HeartIcon score={addHop} />
  <BellIcon {...withSize} />
  <BellIcon score={own => own.map(c => {
    if (c.move === "pour") return { ...c, way: c.way };
    if (c.move === "jab") return { ...c, amount: [c.amount[0], -10] };
    if (c.move === "swing") return { ...c, amount: c.amount * 2 };
    return c;
  })} />
</IconContext.Provider>;

// @ts-expect-error unknown trigger
<BellIcon trigger="hvoer" />;
// @ts-expect-error an icon's score belongs on the icon
<IconContext.Provider value={{ score: "all hop 20" }} />;
// @ts-expect-error context does not control the clock
<IconContext.Provider value={{ progress: 0.4 }} />;
// @ts-expect-error the ref points to the svg
<BellIcon ref={createRef<HTMLButtonElement>()} />;
const badSpread = { weight: "bold", viewBox: 24 } as const;
// @ts-expect-error a spread must still check native SVG properties
<BellIcon {...badSpread} />;
// @ts-expect-error a base component needs the custom drawings
<IconBase />;
// @ts-expect-error a static icon can omit the score
parse(Still.score);
// @ts-expect-error unknown custom move
[{ move: "hpo" }] satisfies Score<keyof typeof moves>;
// @ts-expect-error a shared editor checks its result against the named moves
const badEditor: ScoreEditor<HopScore> = () => [{ move: "hpo" }];
// @ts-expect-error an editor cannot introduce a move the preset does not support
const unrelated: ScoreEditor<Score<"skip">> = addHop;
// @ts-expect-error an open editor can return moves outside a closed preset
const closed: ScoreEditor = edit;
// @ts-expect-error presets with incompatible local names cannot be exchanged
const wrongProps: IconProps<"skip"> = withSize;
// @ts-expect-error a shared editor checks built-in amounts by default
const badSlide: ScoreEditor = () => [{ move: "slide", amount: 1 }];
declare const stored: Score;
for (const c of stored) if (c.move === "slide") {
  // @ts-expect-error a preset can contain shared, readonly coordinates
  c.amount[0] = 0;
}
// @ts-expect-error open move names are still primitive strings
format([{ move: new String("hop") }]);
// @ts-expect-error the fill route is reserved
<BellIcon moves={{ pour: moves.hop }} />;
// @ts-expect-error a typed preset can only use its declared moves
({ score: [{ move: "hpo" }] }) satisfies MotionProps<"hop">;
// @ts-expect-error a slide needs both coordinates
[{ move: "slide", amount: 12 }] satisfies Score;
// @ts-expect-error a built-in swing needs a single amount
[{ move: "swing", amount: [0, 10] }] satisfies Score;
// @ts-expect-error draw only takes -1 or no amount
[{ move: "draw", amount: 1 }] satisfies Score;
// @ts-expect-error flow takes a direction
[{ move: "flow", amount: 2 }] satisfies Score;
// @ts-expect-error a pour needs a route
[{ move: "pour" }] satisfies Score;
// @ts-expect-error only a circular pour has a pivot
[{ move: "pour", way: "up", at: [128, 128] }] satisfies Score;
// @ts-expect-error a circular pour cannot have a liquid edge
[{ move: "pour", way: "out", wet: true }] satisfies Score;
// @ts-expect-error a keyframe sequence ends at rest
move([0, [1, 1]], () => "");
// @ts-expect-error a keyframe sequence starts at rest
move([1, 0], () => "");
// @ts-expect-error timed frames must also start at rest
move([[1, 0], 0], () => "");
// @ts-expect-error a sequence needs at least two frames
move([0], () => "");
// @ts-expect-error an empty literal is not a dynamic array
move([], () => "");
// @ts-expect-error consumers cannot edit the shared vocabulary
MOVES.pop();

const names = ${JSON.stringify(MOVES)} as const satisfies readonly Move[];
const covered: readonly (typeof names)[number][] = MOVES;
${lines.map(text => JSON.stringify(parse(text)) + ' satisfies Score;').join('\n')}
`, { flag: 'wx' });

try {
  for (const mode of ['bundler', 'nodenext']) {
    execFileSync(process.execPath, [join(modules, 'typescript/bin/tsc'), '--noEmit', '--declaration', '--strict',
      '--exactOptionalPropertyTypes', '--noUncheckedIndexedAccess', '--target', 'es2022',
      '--jsx', 'preserve', '--moduleResolution', mode, '--module', mode === 'bundler' ? 'esnext' : 'nodenext',
      '--typeRoots', join(modules, '@types'), '--types', 'react', entry],
    { stdio: 'inherit' });
    console.log(mode, 'OK:', MOVES.length, 'moves,', lines.length, 'scores');
  }
} finally {
  unlinkSync(entry);
}
