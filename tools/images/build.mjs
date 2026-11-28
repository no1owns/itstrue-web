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
  // ---- Interior pages (Phase 4, batch 01) ----
  // About hero ALP05153 - board ite-003 (1616x1080), node 502:953
  { name: 'about-hero', src: 'figma_raw/448a25d6.jpeg', widths: [640, 960, 1280, 1616], opts: { quality: 80 } },
  // Twin Chino AR505079 with the Figma "Color adjust" shader baked in
  // (tools/color-adjust), node 344:123. Input: the image as Figma serves it.
  { name: 'twin-chino', src: 'p4/bake/chino_baked.png', widths: [480, 640, 1080], opts: { quality: 82 }, flat: true },
  // Twin Casso ALP05118, node 344:128 (EXIF orientation 8 is applied)
  { name: 'twin-casso', src: 'figma_raw/3673f473.jpeg', widths: [480, 640, 1080], opts: { quality: 82 } },
  // Closing CTA photo ALP05128, node 330:16
  { name: 'cta-photo-duo', src: 'figma_raw/5ad65ac0.jpeg', widths: [640, 960, 1280], opts: { quality: 80 } },
  // Film burn texture for the About / Our Work closing CTA, node 361:576 / 521:1499
  { name: 'cta-film', src: 'figma_raw/c2c4f0fb.jpeg', widths: [640, 960, 1254], opts: { quality: 70 } },
  // Our Work collage photographs, nodes 498:730-734
  { name: 'ow-dance', src: 'figma_raw/8b11b041.jpeg', widths: [455, 910], opts: { quality: 80 } },
  { name: 'ow-redcarpet', src: 'figma_raw/52e88e04.jpeg', widths: [540], opts: { quality: 82 } },
  { name: 'ow-radio', src: 'figma_raw/32e74bc2.jpeg', widths: [404], opts: { quality: 82 } },
  // Moneytakers music video poster (also the Our Work "Music" photograph), nodes 498:734, 511:1430
  { name: 'poster-money-takers', src: 'figma_raw/cf0afbf3.jpeg', widths: [455, 910], opts: { quality: 80 } },
  // S.H.I.T. footage poster, node 511:1433
  { name: 'poster-shit', src: 'figma_raw/a6845943.jpeg', widths: [568], opts: { quality: 82 } },
  // Moneytakers hero background "image 1", node 358:4134
  { name: 'mt-hero', src: 'figma_raw/b108e8b5.png', widths: [960, 1672], opts: { quality: 80 }, flat: true },
  // Printed distress texture (page background tile + CTA), node 358:4011 / 361:569
  { name: 'mt-print', src: 'figma_raw/311175b8.jpeg', widths: [960], opts: { quality: 62 }, flat: true },
  // Moneytakers artist portrait (black and white), node 368:1013
  { name: 'mt-artists', src: 'figma_raw/4528886d.jpeg', widths: [640, 960, 1280], opts: { quality: 80 } },
  // Moneytakers catalog artwork: nine published covers, 632 px originals (nodes 358:3710-367:617)
  ...[
    ['cover-sugar-honey-ice-tea', '20a85460'],
    ['cover-megatron', 'b58e91a0'],
    ['cover-julio', '0cbc9e1c'],
    ['cover-different', '7d268ee0'],
    ['cover-bag-on-it', '758e824a'],
    ['cover-patwah', 'ea7bdf28'],
    ['cover-bosses-are-made', '3c55445b'],
    ['cover-new-new', '38543bb9'],
    ['cover-bring-it', '3fe3cb77'],
  ].map(([name, h]) => ({ name, src: `figma_raw/${h}.png`, widths: [340, 632], opts: { quality: 82 } })),
  // ---- Interior pages, batch 02 ----
  // TwinWay hero illustration (selected cinematic hero), board ite-009, node 411:551
  { name: 'twinway-hero', src: 'figma_raw/a1a31d59.jpeg', widths: [640, 960, 1280, 1500], opts: { quality: 80 } },
  // It's True Fashion (Figma 350:465). Crops of the lookbook and detail sheets
  // (IMG_9559 / IMG_9558) at the Figma crop boxes, at native size; hero cut-out
  // with the Figma triple-stacked alpha; studio backdrop; men's concept photo
  ...Array.from({ length: 6 }, (_, i) => ({
    name: `look-0${i + 1}`,
    src: `p5/fa/out2/look-0${i + 1}.png`,
    widths: [324],
    opts: { quality: 84 },
    flat: true,
  })),
  ...Array.from({ length: 6 }, (_, i) => ({
    name: `detail-0${i + 1}`,
    src: `p5/fa/out2/detail-0${i + 1}.png`,
    widths: [324],
    opts: { quality: 84 },
    flat: true,
  })),
  { name: 'fashion-cutout', src: 'p5/fa/out/cutout.png', widths: [768, 1536], opts: { quality: 84, alphaQuality: 92 } },
  { name: 'fashion-backdrop', src: 'p5/fa/out/backdrop.png', widths: [640, 1024], opts: { quality: 80 }, flat: true },
  { name: 'fashion-men', src: 'p5/fa/out/men.png', widths: [640, 960, 1280], opts: { quality: 80 } },
  { name: 'fashion-bread', src: 'p5/fa/out/bread.png', widths: [153], opts: { quality: 90, alphaQuality: 95 } },
  // Acting (Figma 346:210): night wall as served by Figma (node 450:537) and the
  // T.O.N.Y. poster, board hash 02045e09, used unchanged
  { name: 'acting-wall', src: 'p5/ac/wall_d.png', widths: [640, 1024], opts: { quality: 80 }, flat: true },
  { name: 'acting-poster', src: 'figma_raw/02045e09.jpeg', widths: [404], opts: { quality: 84 } },
  // Dance & Tap hero: AI-generated concept 04 "Cross-step hero" selected by the design lead (Figma 491:575)
  {
    name: 'dance-hero',
    src: 'figma_raw/07beeace.png',
    widths: [640, 960, 1280, 1672],
    opts: { quality: 80 },
    flat: true,
  },
  // Modeling full-length portraits ALP05095 and ALP05112 (EXIF orientation applied), Figma 330:xx
  { name: 'model-05095', src: 'figma_raw/48fc63b5.jpeg', widths: [480, 640], opts: { quality: 82 } },
  { name: 'model-05112', src: 'figma_raw/4df626ae.jpeg', widths: [480, 640], opts: { quality: 82 } },
];

const report = [];
for (const j of jobs) {
  const input = path.join(SRC, j.src);
  const raw = await sharp(input).metadata();
  // EXIF orientations 5-8 swap the axes; sizes below are of the upright image.
  const turned = (raw.orientation ?? 1) >= 5;
  const meta = { ...raw, width: turned ? raw.height : raw.width, height: turned ? raw.width : raw.height };
  for (const w of j.widths) {
    const width = Math.min(w, meta.width);
    const file = `${j.name}-${width}.webp`;
    let img = sharp(input).rotate().resize({ width, withoutEnlargement: true });
    if (j.flat) img = img.removeAlpha();
    await img.webp({ effort: 6, ...j.opts }).toFile(OUT + file);
    const size = (await stat(OUT + file)).size;
    const h = Math.round((meta.height * width) / meta.width);
    report.push(`${file}\t${width}x${h}\t${meta.hasAlpha ? 'alpha' : 'opaque'}\t${(size / 1024).toFixed(0)} KB`);
  }
}
console.log(report.join('\n'));
