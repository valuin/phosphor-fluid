import type { ForwardRefExoticComponent, ReactElement, SVGProps } from "react";

// Keep declaration helpers private. Target is also a public icon name.
export {};

export type IconWeight = "thin" | "light" | "regular" | "bold" | "fill" | "duotone";

/** When an icon plays. `press` includes Enter and Space; `focus` is arriving by keyboard; `change` is a new `weight`, or another icon in the same place; `busy` is `aria-busy="true"` on the icon or the control around it, for as long as it lasts; `view` is scrolling into sight; `always` is going round for as long as it is there. */
export type Trigger = "hover" | "press" | "focus" | "change" | "view" | "always" | "busy";

/** How it plays. */
export interface Character {
  /** Speed. 1 is normal, 2 twice as fast. 0.25 to 4. */
  tempo?: number;
  /** Size of the movement. 1 is as written, 0 is none. 0 to 2. */
  force?: number;
  /** 0 lands firmly, 1 is springy. */
  bounce?: number;
}

export type Point = [x: number, y: number];

interface Timing {
  /** Share of the time, 0 to 100. */
  from?: number;
  to?: number;
}

interface Target extends Timing {
  /** Part numbers. `[0, 2]` move together; `[[0], [1], [2]]` move in turn. Left out: the whole icon. */
  parts?: number[] | number[][];
  /** What it turns or grows around. */
  at?: Point | Point[] | "mid" | "top" | "bottom" | "left" | "right";
  /** Only the outline, or only the filled drawing. */
  layer?: "line" | "fill";
}

type Amounts =
  Record<"swing" | "tilt" | "strike" | "turn" | "lean" | "pop" | "dip" | "squash" | "pinch" | "blink", number>
  & Record<"slide" | "jab" | "shake" | "stretch", Point>
  & { flow: 1 | -1 };

/** One built-in movement with the amount its name requires. */
export interface MoveStep<Name extends keyof Amounts> extends Target {
  move: Name;
  amount: Amounts[Name];
}

/** Drawing in reverse uses -1. Forward drawing omits the amount. */
export interface DrawStep extends Target {
  move: "draw";
  amount?: -1;
}

// One member per name keeps narrowing and Extract precise even when moves share an amount type.
type Movement = { [Name in keyof Amounts]: MoveStep<Name> }[keyof Amounts] | DrawStep;

export type Move = Movement["move"];

/** Text can name a move registered on the icon or its surrounding IconContext. */
export interface Act extends Target {
  move: Move | (string & {});
  /** Degrees, percent or units of the 256 grid. A pair gives a horizontal and a vertical amount. */
  amount?: number | Point;
}

type Direction = "up" | "down" | "left" | "right" | "up-left" | "up-right" | "down-left" | "down-right" | Point;
type Circular = "out" | "in" | "sweep" | "unsweep";

/** The way the fill travels when `weight` changes to `fill`. */
export interface Pour extends Timing {
  move: "pour";
  way: Direction | Circular;
  at?: Point;
  /** A liquid edge. */
  wet?: true;
  /** Going back, the fill leaves the way it was going. */
  through?: true;
  /** Land with this act, counted from 1. */
  on?: number;
}

/** Editable data returned by `parse`. Names are resolved when the icon plays. */
export type Clause = Act | Pour;

/** A straight fill can have a liquid edge but no pivot. */
export interface LinearPour extends Pour {
  way: Direction;
  at?: never;
}

/** A radial fill or sweep can specify its pivot. */
export interface CircularPour extends Pour {
  way: Circular;
  wet?: never;
}

/** A clause in an icon's own score. Narrow by `move` to read the amount or the fill route. */
export type BuiltinClause = Movement | LinearPour | CircularPour;

// Preserve primitive move names when making nested score data readonly. parse() stays editable.
type ReadonlyData<T> = T extends string | number | boolean ? T : { readonly [K in keyof T]: ReadonlyData<T[K]> };

/** Check built-ins with `satisfies Score`, or include local names with `Score<keyof typeof moves>`.
 * `Score<string>` also accepts data parsed from text and names supplied by context. */
export type Score<Custom extends string = never> = readonly ReadonlyData<
  string extends Custom
    ? Clause
    : BuiltinClause | (Custom extends "pour" ? never : Act & { move: Custom })
>[];

/** A reusable edit of an icon's own score. The result can be a named score type. */
export type ScoreEditor<Result extends Score<string> = Score> = (own: BuiltinClause[]) => Result;

export interface CustomMove {
  clock: (u: number, bounce: number) => number;
  transform: (value: number, act: { amount: number; across: number; at: Point }) => string;
}

interface SharedMotion<Custom extends string> {
  /** When it plays. Default: hover, press, focus, change and busy. `false`: only from code. */
  trigger?: Trigger | readonly Trigger[] | false;
  /** How it plays. `false` keeps the icon still, as in Phosphor. */
  motion?: false | "calm" | "lively" | Character;
  /** Moves of your own. The player reserves `pour` for the fill. */
  moves?: Record<Custom, CustomMove> & { pour?: never };
}

/** Pass the names of your custom moves to check a reusable preset. Icons also accept moves from context. */
export type MotionProps<Custom extends string = string> = SharedMotion<Custom> & {
  /** A line of text, clauses, or a function from this icon's own clauses to yours. */
  score?: string | Score<Custom> | ScoreEditor<Score<Custom>>;
  /** 0 to 1: you hold the clock. */
  progress?: number;
  /** With `progress`: hold the change from this weight, or from this icon, instead of the score. 0 is the old drawing, 1 the new one. */
  from?: IconWeight | Icon | ValueIcon;
  /** Called when a change that a prop started has ended, also when it was skipped. When another change takes over, only that one's end counts. */
  onChangeEnd?: () => void;
};

// Keep the optional SVG attributes mapped. TypeScript can then check a props spread lazily. `from` belongs to SVG's own animation elements.
interface PhosphorProps extends Partial<Omit<SVGProps<SVGSVGElement>, "from">> {
  alt?: string;
  color?: string;
  size?: string | number;
  weight?: IconWeight;
  mirrored?: boolean;
}

/** Defaults for a region. Set `score`, `progress`, `from` and `onChangeEnd` on the individual icon. */
export interface IconContextProps extends PhosphorProps, SharedMotion<string> {}
export interface IconProps<Custom extends string = string> extends PhosphorProps, MotionProps<Custom> {}

export interface Icon extends ForwardRefExoticComponent<IconProps> {
  /** The original score on a moving icon. Static icons omit it. */
  readonly score?: string;
}

export interface ValueIconProps<Custom extends string = string> extends IconProps<Custom> {
  /** The number the icon shows, 0 to 1. Give it `role="progressbar"` or `"meter"` and a label, and it tells screen readers too. */
  value: number;
}

/** An icon that shows a number. */
export interface ValueIcon extends ForwardRefExoticComponent<ValueIconProps> {
  readonly score?: string;
}

export interface IconBaseProps extends IconProps {
  /** For a drawing with a `value` line: 0 to 1. */
  value?: number;
  weights: Map<IconWeight, ReactElement> | IconDrawing;
}

/** A drawing of your own, on a 256 × 256 grid: SVG shapes as text, one element for each part, as strokes with `fill="none"`. Leave out color and stroke width. */
export interface IconDrawing {
  name: string;
  /** The regular outline. */
  line: string;
  /** What it does. Left out: it stays still, and still changes into another icon. */
  score?: string;
  /** What follows the number: a score played over 0 to 1 instead of over time, with the moves `draw`, `turn` and `slide`. The drawing is how the icon looks at 1. */
  value?: string;
  /** The filled drawing. Left out: the outline. With a `value`, mark each shape that follows with `data-part="…"`. */
  fill?: string;
  /** The shade of the duotone. */
  tone?: string;
  /** Other outlines, with the same parts in the same order. Left out: `line` with a thinner or thicker stroke. */
  thin?: string;
  light?: string;
  bold?: string;
}
