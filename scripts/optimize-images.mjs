// Converts source photos (large PNG/JPG straight from the client) into
// web-ready WebP at fixed widths.
//
// Why fixed widths and not just one big file: wrangler.jsonc has no `images`
// binding, so @opennextjs/cloudflare's /_next/image handler passes originals
// through unoptimized in production. next/image's `sizes` attribute therefore
// does NOT get us a smaller download — each width has to exist on disk.
//
// Usage:
//   node scripts/optimize-images.mjs <input> <outputDir> [--widths 1408,800]
//
// <input> is a directory of images or a single image file.
//
// The first width listed keeps the plain name ({slug}.webp); each later width
// gets a suffix from SUFFIXES, falling back to -{width}.
//
// Source files are matched to slugs via SLUGS below rather than being
// slugified, so a renamed or missing source fails loudly instead of silently
// producing an image no page references.

import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

/** Source basename (no extension) -> output slug. */
const SLUGS = {
  Bricklaying: "bricklaying",
  Concreting: "concreting",
  Paving: "paving",
  Tiling: "tiling",
  Rendering: "rendering",
  "Plastering & Gyprock": "plastering-gyprock",
  "Retaining Walls": "retaining-walls",
  Waterproofing: "waterproofing",
  "Landscaping & Gardening": "landscaping-gardening",
  "Garden Maintenance": "garden-maintenance",
  "Lawn & Turf": "lawn-turf",
  Handyman: "handyman",
  "Patios & Driveways": "patios-driveways",
  // Not a service — the homepage hero background.
  hero: "hero-home",
};

/** Suffix for non-primary widths. The first width listed gets no suffix. */
const SUFFIXES = { 800: "-card" };

const QUALITY = 78;

function parseArgs(argv) {
  const positional = [];
  let widths = [1408, 800];

  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--widths") {
      widths = argv[++i].split(",").map((w) => Number(w.trim()));
    } else {
      positional.push(argv[i]);
    }
  }

  const [input, outputDir] = positional;
  if (!input || !outputDir) {
    console.error(
      "Usage: node scripts/optimize-images.mjs <input> <outputDir> [--widths 1408,800]"
    );
    process.exit(1);
  }
  if (widths.some((w) => !Number.isFinite(w) || w <= 0)) {
    console.error(`Invalid --widths: ${widths.join(",")}`);
    process.exit(1);
  }

  return { input, outputDir, widths };
}

async function main() {
  const { input, outputDir, widths } = parseArgs(process.argv.slice(2));

  // Accept either a directory of images or a single file, so adding one new
  // photo doesn't mean pointing this at a folder full of unrelated downloads.
  const isDir = (await stat(input)).isDirectory();
  const inputDir = isDir ? input : path.dirname(input);
  const entries = (isDir ? await readdir(input) : [path.basename(input)]).filter(
    (f) => /\.(png|jpe?g|webp)$/i.test(f)
  );
  if (entries.length === 0) {
    console.error(`No images found in ${input}`);
    process.exit(1);
  }

  const unmapped = entries.filter((f) => !(path.parse(f).name in SLUGS));
  if (unmapped.length > 0) {
    console.error(
      `No slug mapping for: ${unmapped.join(", ")}\n` +
        `Add them to SLUGS in this script (and to content/services.ts).`
    );
    process.exit(1);
  }

  await mkdir(outputDir, { recursive: true });

  let totalBytes = 0;

  for (const file of entries.sort()) {
    const slug = SLUGS[path.parse(file).name];
    const src = path.join(inputDir, file);
    const image = sharp(src);
    const { width: srcWidth, height: srcHeight } = await image.metadata();

    for (const [i, width] of widths.entries()) {
      const suffix = i === 0 ? "" : (SUFFIXES[width] ?? `-${width}`);
      const dest = path.join(outputDir, `${slug}${suffix}.webp`);

      // withoutEnlargement: sources are 1408px wide, so the 1408 output is a
      // straight re-encode. Never upscale — it only costs bytes.
      // No crop: preserving the native aspect lets CSS decide the framing,
      // so a layout change later doesn't mean regenerating every file.
      const buffer = await sharp(src)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: QUALITY })
        .toBuffer();

      await writeFile(dest, buffer);
      totalBytes += buffer.length;

      const kb = (buffer.length / 1024).toFixed(0);
      console.log(`${file} (${srcWidth}x${srcHeight}) -> ${path.basename(dest)}  ${kb} KB`);
    }
  }

  console.log(
    `\n${entries.length} sources -> ${entries.length * widths.length} files, ` +
      `${(totalBytes / 1024 / 1024).toFixed(2)} MB total`
  );
}

await main();
