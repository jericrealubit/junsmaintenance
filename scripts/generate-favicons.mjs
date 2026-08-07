// Regenerates the whole favicon/app-icon set from the brand mark.
//
//   node scripts/generate-favicons.mjs [sourcePng]
//
// Defaults to public/images/logo-mark.png — the circular badge with the
// wordmark stripped off. Don't point this at logo.png: the "Jun's" script
// overlaps the bottom of the badge there, so it can't be cropped out cleanly.
//
// The mark is wider than it is tall (~1.65:1), so every output letterboxes it
// on a square canvas rather than cropping — cropping would cut the leaf off
// one side and the trowel off the other.

import { writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = process.argv[2] ?? "public/images/logo-mark.png";
const PUBLIC = "public";

// Transparent for browser tab icons; white for iOS and Android, neither of
// which composites transparent icons well (iOS flattens onto black).
const TRANSPARENT = { r: 0, g: 0, b: 0, alpha: 0 };
const WHITE = { r: 255, g: 255, b: 255, alpha: 1 };

/**
 * Fit the mark to `widthRatio` of a square canvas, centred, on `background`.
 * Width-fit (not height-fit) keeps the whole mark: the source is landscape,
 * so fitting to height would push the leaf and trowel outside the canvas.
 */
async function square(size, { widthRatio, background }) {
  const markWidth = Math.round(size * widthRatio);
  const resized = await sharp(SRC)
    .resize({ width: markWidth })
    .toBuffer({ resolveWithObject: true });

  const left = Math.round((size - resized.info.width) / 2);
  const top = Math.round((size - resized.info.height) / 2);

  return sharp(resized.data)
    .extend({
      left,
      right: size - resized.info.width - left,
      top,
      bottom: size - resized.info.height - top,
      background,
    })
    .png()
    .toBuffer();
}

/**
 * Minimal ICO container around PNG payloads (supported since Vista), so we
 * don't need an encoder dependency just for one file.
 */
function buildIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(pngs.length, 4);

  let offset = 6 + pngs.length * 16;
  const entries = [];
  for (const { size, data } of pngs) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0); // 0 means 256
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2); // palette count
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // colour planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    entries.push(entry);
    offset += data.length;
  }

  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.data)]);
}

async function main() {
  const written = [];
  const write = async (name, buffer) => {
    await writeFile(path.join(PUBLIC, name), buffer);
    written.push(`${name}  ${(buffer.length / 1024).toFixed(1)} KB`);
  };

  // Tab icons: transparent, mark near full width — these render at 16-32px
  // where every pixel of the mark counts.
  const icoSizes = [16, 32, 48];
  const icoPngs = await Promise.all(
    icoSizes.map(async (size) => ({
      size,
      data: await square(size, { widthRatio: 0.96, background: TRANSPARENT }),
    }))
  );
  await write("favicon.ico", buildIco(icoPngs));
  await write(
    "favicon-96x96.png",
    await square(96, { widthRatio: 0.96, background: TRANSPARENT })
  );

  // iOS home screen: opaque, with margin since iOS applies its own rounding.
  await write(
    "apple-touch-icon.png",
    await square(180, { widthRatio: 0.82, background: WHITE })
  );

  // The manifest declares these "maskable", so the mark has to sit inside the
  // safe zone: a centred circle 80% of the icon's width. For a 1.65:1 mark
  // that caps its width at ~68% of the canvas (diagonal = width * 1.171).
  for (const size of [192, 512]) {
    await write(
      `web-app-manifest-${size}x${size}.png`,
      await square(size, { widthRatio: 0.68, background: WHITE })
    );
  }

  // Modern browsers prefer the SVG icon, but the mark is raster art with no
  // vector source, so this can only wrap the PNG. Embedded at 192px, not 512:
  // the source is 158px wide, so anything larger is pure upscale and the
  // base64 payload is what every visitor downloads.
  const SVG_PX = 192;
  const embedded = await square(SVG_PX, {
    widthRatio: 0.96,
    background: TRANSPARENT,
  });
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SVG_PX} ${SVG_PX}" width="${SVG_PX}" height="${SVG_PX}">` +
    `<image href="data:image/png;base64,${embedded.toString("base64")}" width="${SVG_PX}" height="${SVG_PX}"/>` +
    `</svg>`;
  await write("favicon.svg", Buffer.from(svg, "utf8"));

  console.log(`Source: ${SRC}\n${written.map((w) => `  ${w}`).join("\n")}`);
}

await main();
