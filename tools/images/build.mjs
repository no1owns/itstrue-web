// Builds the optimized homepage images in public/images/site/ from the Figma
// originals. Sources are not stored in the repository; point SOURCE_DIR at a
// folder holding them (names as in `src` below, see
// docs/design-handoff/asset-reconciliation.md for the Figma node and hash of
// each). Widths never exceed the source width (no upscaling).
//   SOURCE_DIR=/path node tools/images/build.mjs
import sharp from 'sharp';
import { mkdir, stat } from 'node:fs/promises';
import path from 'node:path';

const SRC = process.env.SOURCE_DIR;
if (!SRC) throw new Error('Set SOURCE_DIR');
const OUT = new URL('../../public/images/site/', import.meta.url).pathname;
await mkdir(OUT, { recursive: true });

/** name, source file, widths, webp options */
const jobs = [
  // Hero portrait ALP05149 (RGBA cut-out) - Figma board ite-001, node 508:3740
  {
    name: 'hero-portrait',
    src: 'figma_raw/bb490f04.png',
    widths: [640, 960, 1264],
    opts: { quality: 84, alphaQuality: 92 },
  },
  // Hero smoke, baked from the Figma "Clouds" shader (tools/hero-smoke)
  {
    name: 'hero-smoke-desktop',
    src: 'smoke2/smoke-desktop.png',
    widths: [1440, 2880],
    opts: { quality: 82 },
    flat: true,
  },
  { name: 'hero-smoke-mobile', src: 'smoke2/smoke-mobile.png', widths: [390, 780], opts: { quality: 82 }, flat: true },
  // About portrait - board ite-015 (1616x1080), node 508:3533
  { name: 'about-portrait', src: 'figma_raw/0248dd00.jpeg', widths: [640, 960, 1280], opts: { quality: 80 } },
  // Podcast artwork - board ite-009, node 508:3608
  { name: 'podcast-artwork', src: 'figma_raw/a1a31d59.jpeg', widths: [640, 960, 1280], opts: { quality: 80 } },
  // Fashion concept imagery - nodes 508:3633, 508:3634
  { name: 'fashion-styling', src: 'dl/d_fashion1.png', widths: [640, 960, 1280], opts: { quality: 80 } },
  { name: 'fashion-joggers', src: 'dl/d_fashion2.png', widths: [640, 960, 1280], opts: { quality: 80 } },
  // Closing CTA texture - board ite-002, node 508:4003
  { name: 'cta-texture', src: 'figma_raw/1f3b72de.jpeg', widths: [640, 960, 1254], opts: { quality: 70 } },
  // Moneytakers supplied mark (RGBA) - board ite-007, node 358:4287
  {
    name: 'moneytakers-mark',
    src: 'figma_raw/8982ee63.png',
    widths: [480, 960],
    opts: { quality: 90, alphaQuality: 95 },
  },
  // Parent logo, wide raster (review artwork, black ground, screen-blended)
  { name: 'logo-wide', src: 'dl/d_nav_logo.png', widths: [640], opts: { quality: 92 }, flat: true },
];

const report = [];
for (const j of jobs) {
  const input = path.join(SRC, j.src);
  const meta = await sharp(input).metadata();
  for (const w of j.widths) {
    const width = Math.min(w, meta.width);
    const file = `${j.name}-${width}.webp`;
    let img = sharp(input).resize({ width, withoutEnlargement: true });
    if (j.flat) img = img.removeAlpha();
    await img.webp({ effort: 6, ...j.opts }).toFile(OUT + file);
    const size = (await stat(OUT + file)).size;
    const h = Math.round((meta.height * width) / meta.width);
    report.push(`${file}\t${width}x${h}\t${meta.hasAlpha ? 'alpha' : 'opaque'}\t${(size / 1024).toFixed(0)} KB`);
  }
}
console.log(report.join('\n'));
