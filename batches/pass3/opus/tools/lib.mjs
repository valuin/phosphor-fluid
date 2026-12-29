// Shared by the tools in this folder. Reads the project, writes only here.
import { readFileSync } from 'node:fs'; import { browser } from '../../../../tools/browser.mjs';
export { browser }; export const here = new URL('../', import.meta.url), proj = new URL('../../../../', import.meta.url);
export const defs = JSON.parse(readFileSync(new URL('dist/defs.json', proj)));
export const WIDTH = { regular: 16, bold: 24, light: 12, thin: 8 };
