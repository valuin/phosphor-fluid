export { Glyph as Old } from '../base/player.js'; export { Glyph as New } from '../src/player.js'; import { stage } from '../src/react/stage.js'; import * as E from '../src/element.js'; Object.assign(window, { stage, E });
import { Glyph as Old } from '../base/player.js'; import { Glyph as New } from '../src/player.js'; Object.assign(window, { Old, New });
