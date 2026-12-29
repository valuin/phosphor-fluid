import type { ComponentPropsWithoutRef, ForwardRefExoticComponent, ReactElement, RefAttributes } from "react";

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

export type Move =
  | "swing" | "tilt" | "strike" | "turn" | "lean" | "pop" | "dip" | "squash" | "pinch"
  | "blink" | "slide" | "jab" | "shake" | "stretch" | "draw" | "flow";

export type Point = [x: number, y: number];

/** One movement of some parts of the drawing. */
export interface Act {
  move: Move | (string & {});
  /** Part numbers. `[0, 2]` move together; `[[0], [1], [2]]` move in turn. Left out: the whole icon. */
  parts?: number[] | number[][];
  /** Degrees, percent or units of the 256 grid, depending on the move. `[x, y]` for slide, jab, shake and stretch. */
  amount?: number | Point;
  /** What it turns or grows around. */
  at?: Point | Point[] | "mid" | "top" | "bottom" | "left" | "right";
  /** Share of the time, 0 to 100. */
  from?: number;
  to?: number;
  /** Only the outline, or only the filled drawing. */
  layer?: "line" | "fill";
}

/** The way the fill travels when `weight` changes to `fill`. */
export interface Pour {
  move: "pour";
  way: "up" | "down" | "left" | "right" | "up-left" | "up-right" | "down-left" | "down-right" | "out" | "in" | "sweep" | "unsweep" | Point;
  at?: Point;
  /** A liquid edge. */
  wet?: true;
  /** Going back, the fill leaves the way it was going. */
  through?: true;
  /** Land with this act, counted from 1. */
  on?: number;
  from?: number;
  to?: number;
}

export type Clause = Act | Pour;

export interface CustomMove {
  clock: (u: number, bounce: number) => number;
  transform: (value: number, act: { amount: number; across: number; at: Point }) => string;
}

export interface MotionProps {
  /** When it plays. Default: hover, press, focus and change. `false`: only from code. */
  trigger?: Trigger | Trigger[] | (string & {}) | false;
  /** How it plays. `false` keeps the icon still, as in Phosphor. */
  motion?: false | "calm" | "lively" | Character;
  /** What it plays: a line of text, clauses, or a function from this icon's own clauses to yours. */
  score?: string | Clause[] | ((own: Clause[]) => Clause[]);
  /** Moves of your own, by name, for use in `score`. */
  moves?: Record<string, CustomMove>;
  /** 0 to 1: you hold the clock. */
  progress?: number;
}

export interface IconProps extends ComponentPropsWithoutRef<"svg">, RefAttributes<SVGSVGElement>, MotionProps {
  alt?: string;
  color?: string;
  size?: string | number;
  weight?: IconWeight;
  mirrored?: boolean;
}

export type Icon = ForwardRefExoticComponent<IconProps>;

export interface IconBaseProps extends IconProps {
  weights: Map<IconWeight, ReactElement>;
}
