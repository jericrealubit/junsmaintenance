// Running-bond brick tile (mortar hairlines + one accent brick), used as a
// background-image so its drift can be animated via background-position —
// far more broadly supported than animating an SVG <pattern>'s own transform,
// which most browsers don't render since <pattern> is a paint server, not a
// rendered box. Colors are hardcoded (not CSS vars) because a data: URI is a
// standalone document with no access to the page's styles.
//
// Shared by the hero background (animated, see --animate-brick-rise in
// globals.css) and the navbar mega-menu promo rail (static).
const BRICK_TILE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="60"><rect x="2" y="2" width="56" height="26" fill="#DC5810" fill-opacity="0.24"/><g stroke="#ffffff" stroke-opacity="0.16" stroke-width="1" fill="none"><path d="M0 0H120M0 30H120M0 60H120"/><path d="M0 0V30M60 0V30M120 0V30"/><path d="M30 30V60M90 30V60"/></g></svg>`;

export const BRICK_TILE_URL = `url("data:image/svg+xml,${encodeURIComponent(BRICK_TILE_SVG)}")`;

/** One tile — also the scroll distance animate-brick-rise loops over. */
export const BRICK_TILE_SIZE = "120px 60px";

/** For panels too narrow to fit more than a brick or two at full size. */
export const BRICK_TILE_HALF_SIZE = "60px 30px";
