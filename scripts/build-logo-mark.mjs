// Crops the badge (roofline + brick wall + trowel + leaf) out of the full logo
// lockup for use in the navbar.
//
// Why this exists: public/images/logo.png is the complete lockup — badge, the
// "Jun's" script, "MAINTENANCE SERVICE", and the domain pill — and at the ~40px
// the navbar gives it, all of that collapses into an unreadable smudge. The
// navbar sets the business name in type beside it, so it only needs the mark.
//
// The crop box is hand-measured, not derived: the "Jun's" script physically
// overlaps the bottom of the badge circle in the source, so there is no
// transparent gutter to trim against and no crop that keeps the whole circle
// without pulling in wordmark. CROP therefore stops just above the script's
// ascenders, which clips the very bottom of the circle — deliberate, and it
// reads as an intentionally cropped badge rather than a mistake.
//
// Usage:
//   node scripts/build-logo-mark.mjs
//
// This is a stopgap. CLAUDE.md > Brand still lists "get an SVG or high-res
// transparent PNG of the logo" as outstanding; when that lands, replace
// public/images/logo-mark.png with the real mark and delete this script.

import path from "node:path";
import sharp from "sharp";

const SOURCE = "public/images/logo.png";
const OUTPUT = "public/images/logo-mark.png";

/** Measured against the 404x388 source. Verify visually after any re-export. */
const CROP = { left: 52, top: 6, width: 306, height: 186 };

/** 2x the ~48px the navbar renders it at, so it stays crisp on retina. */
const OUTPUT_HEIGHT = 96;

const { width: srcWidth, height: srcHeight } = await sharp(SOURCE).metadata();

if (
  CROP.left + CROP.width > srcWidth ||
  CROP.top + CROP.height > srcHeight
) {
  throw new Error(
    `Crop box ${JSON.stringify(CROP)} falls outside ${SOURCE} (${srcWidth}x${srcHeight}). ` +
      `The source was probably re-exported at a different size — re-measure CROP.`
  );
}

const info = await sharp(SOURCE)
  .extract(CROP)
  .resize({ height: OUTPUT_HEIGHT })
  .png({ compressionLevel: 9 })
  .toFile(OUTPUT);

console.log(
  `${path.basename(OUTPUT)}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(1)} kB`
);
