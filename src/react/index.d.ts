import type { Context, ForwardRefExoticComponent } from "react";
import type { Icon, IconBaseProps, IconContextProps, IconDrawing, PieIconProps } from "./types.js";
export type * from "./types.js";
export declare const IconContext: Context<IconContextProps>;
export declare const IconBase: ForwardRefExoticComponent<IconBaseProps>;
/** An icon from a drawing of your own. Call it once, outside your components. */
export declare function defineIcon(drawing: IconDrawing): Icon;
/** A pie that grows and shrinks with `value`. */
export declare const PieIcon: ForwardRefExoticComponent<PieIconProps>;
export declare const SSRBase: ForwardRefExoticComponent<IconBaseProps>;
