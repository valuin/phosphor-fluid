import type { Character, Clause, CustomMove, IconWeight, Move, Score } from "./types.js";
export type * from "./types.js";

/** Read score text, including custom names. The player resolves those names against `moves`. */
export declare function parse(text: string): Clause[];

/** Format the editable result of parse or a readonly score. */
export declare function format(clauses: Clause[]): string;
export declare function format(clauses: Score<string>): string;
export declare const MOVES: readonly Move[];

export interface PlayOptions {
  weight?: IconWeight;
  /** Use the gentler movement played when the pointer passes over the icon. */
  soft?: boolean;
  /** The icon has only just appeared: `draw` starts from an empty line instead of erasing it first. Call it in a layout effect. */
  enter?: boolean;
}

/** Play the icon behind an `<svg>`. Resolves true when it ends, false when something else took over. */
export declare function play(svg: SVGSVGElement | null, options?: PlayOptions): Promise<boolean>;

/** How long a movement takes, in ms: `play` is a performance or a change of weight, `change` is one icon into another. Going back to a lighter weight takes three quarters of `play`. 0 when `motion` is false or the device asks for less motion. A tempo set in CSS is not included. */
export declare function duration(what: "play" | "change", motion?: false | "calm" | "lively" | Character): number;

type Frame<Value extends number = number> = Value | readonly [value: Value, time: number];
type Keyframes = readonly [Frame<0>, ...Frame[], Frame<0>];

/** A move of your own. Keyframes run from 0 back to 0: `[0, 1, -0.2, 0]` or `[value, time]` pairs. */
export declare function move(clock: CustomMove["clock"] | Keyframes, draw: CustomMove["transform"]): CustomMove;
/** Arrays with unknown lengths have their endpoints checked at runtime. */
export declare function move<const F extends readonly Frame[]>(
  clock: CustomMove["clock"] | (number extends F["length"] ? F : Keyframes),
  draw: CustomMove["transform"]
): CustomMove;
