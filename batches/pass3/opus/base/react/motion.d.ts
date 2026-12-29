import type { Clause, CustomMove, IconWeight, Move } from "./types.js";
export type * from "./types.js";
/** Text to clauses. `format(parse(text))` gives the same line back. */
export declare function parse(text: string): Clause[];
export declare function format(clauses: Clause[]): string;
export declare const MOVES: Move[];
/** Play the icon behind an `<svg>`. Resolves true when it ends, false when something else took over. */
export declare function play(svg: SVGSVGElement | null, options?: { weight?: IconWeight; soft?: boolean }): Promise<boolean>;
/** A move of your own. Keyframes run from 0 back to 0: `[0, 1, -0.2, 0]` or `[value, time]` pairs. */
export declare function move(clock: (number | [value: number, time: number])[] | CustomMove["clock"], draw: CustomMove["transform"]): CustomMove;
