// Shared by the tools in this folder.
import { readFileSync } from 'node:fs'; import { browser } from '../browser.mjs';
export { browser }; export const root = new URL('../../', import.meta.url), defs = JSON.parse(readFileSync(new URL('dist/defs.json', root)));
