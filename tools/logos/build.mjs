// Encodes the transparent lockup renders (tools/logos/render.cjs) as WebP with
// alpha into public/images/brand/.
//   SOURCE_DIR=/path/to/renders node tools/logos/build.mjs
import sharp from 'sharp';
import { mkdir, stat } from 'node:fs/promises';
import path from 'node:path';

const SRC = process.env.SOURCE_DIR;
if (!SRC) throw new Error('Set SOURCE_DIR to the folder holding logo-wide.png, logo-square.png and logo-stacked.png');
const OUT = new URL('../../public/images/brand/', import.meta.url).pathname;
await mkdir(OUT, { recursive: true });
for (const name of ['wide', 'square', 'stacked']) {
  const meta = await sharp(path.join(SRC, `logo-${name}.png`)).metadata();
  const file = `logo-${name}-${meta.width}.webp`;
  await sharp(path.join(SRC, `logo-${name}.png`))
    .webp({ quality: 90, alphaQuality: 100, effort: 6 })
    .toFile(OUT + file);
  console.log(file, `${meta.width}x${meta.height}`, ((await stat(OUT + file)).size / 1024).toFixed(0) + ' KB');
}
