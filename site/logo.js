// The logo: Phosphor's own mark, always part full, so it is told from the official one. One drawing for the page, the browser tab and docs/brand.
const LINES = '<rect x="72" y="40" width="72" height="128"/><path d="M144 168v72a72 72 0 0 1-72-72M72 40l72 128M144 168h8a64 64 0 0 0 0-128h-8"/>', WAVE = 'M-160 0' + 'q18-14 36 0t36 0'.repeat(7) + 'V230H-160Z';
/** Where the surface rests, in the mark's own units: 40 is the top, 240 the foot. */
export const REST = 128;
export const COLORS = { yellow: '#f8c666', red: '#e8612b', stone: '#343330' };
/** id: a name for the clip that is not used twice on a page. extra: markup to put first, as a <style>. */
export const logo = (id, extra = '', attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" ${attrs}>${extra}<circle cx="128" cy="128" r="128" fill="${COLORS.yellow}"/><g transform="translate(24 30) scale(.75)"><clipPath id="${id}"><path d="M72 40h80a64 64 0 0 1 0 128h-8v72a72 72 0 0 1-72-72Z"/></clipPath><g clip-path="url(#${id})"><g class="level" style="transform:translateY(${REST}px)"><path class="wave" d="${WAVE}" fill="${COLORS.red}"/></g></g><g fill="none" stroke="#1b1b19" stroke-width="16" stroke-linecap="round" stroke-linejoin="round">${LINES}</g></g></svg>`;
/** How the surface moves: full, then settling back. */
export const LEVEL = [[0, REST], [.4, 14], [.66, 152], [.84, 118], [1, REST]], ARRIVE = [[0, 256], [.55, 104], [.8, 140], [1, REST]], WAVES = 144;
