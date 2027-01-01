import type { Context, ForwardRefExoticComponent } from "react";
import type { Icon, IconBaseProps, IconContextProps, IconDrawing, ValueIcon } from "./types.js";
export type * from "./types.js";
export declare const IconContext: Context<IconContextProps>;
export declare const IconBase: ForwardRefExoticComponent<IconBaseProps>;
/** An icon from a drawing of your own. Call it once, outside your components. */
/** With a `value` line, the icon shows a number. */
export declare function defineIcon(drawing: IconDrawing & { value: string }): ValueIcon;
export declare function defineIcon(drawing: IconDrawing): Icon;
export declare const SSRBase: ForwardRefExoticComponent<IconBaseProps>;
