// Builds the approved favicon set in public/ from the Figma favicon board
// (node 591:230, "Original microphone"). The 16 px icons use the dedicated
// native 16 px raster (image hash 4e8987da..., 593:684) as supplied; they are
// NOT scaled down from the large vector. The dark-background 16 px variant is
// Figma's export of component 593:686 (that raster on a radius 2 tile filled
// #101011). 32 px and larger are the "Ground" tile exports (591:196).
// Figma's PNG export keeps the parent frame colour behind rounded corners, so
// the corners are cut to transparent with a rounded mask of the component's
// radius (4 px at 32, 12.5 % of the size).
//   SOURCE_DIR=/path node tools/favicon/build.mjs
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';

const SRC = process.env.SOURCE_DIR;
if (!SRC) throw new Error('Set SOURCE_DIR to the folder holding the Figma exports');
const OUT = new URL('../../public/', import.meta.url).pathname;
const GROUND = '#101011';
const f = (name) => path.join(SRC, name);

const rounded = (size, r, fill = '#fff') =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" ry="${r}" fill="${fill}"/></svg>`,
  );

const cut = (input, size) =>
  sharp(input)
    .ensureAlpha()
    .composite([{ input: rounded(size, size * 0.125), blend: 'dest-in' }])
    .png({ compressionLevel: 9 });

// 16 px, dark background: Figma's own render of component 593:686 (the native
// raster on the radius 2 tile), corners cut to transparent.
const f16dark = await cut(f('f16_dark_export.png'), 16).toBuffer();
const f32 = await cut(f('f32_ground_export.png'), 32).toBuffer();
const f180 = await cut(f('ground_180.png'), 180)
  .flatten({ background: GROUND })
  .png({ compressionLevel: 9 })
  .toBuffer();
const f192 = await cut(f('ground_192.png'), 192).toBuffer();
const f512 = await cut(f('ground_512.png'), 512).toBuffer();
const f16t = await sharp(f('f16_transparent_raw.png')).png({ compressionLevel: 9 }).toBuffer();

// ICO container with PNG entries (16 px native, 32 px)
const entries = [
  [16, f16dark],
  [32, f32],
];
const head = Buffer.alloc(6 + 16 * entries.length);
head.writeUInt16LE(0, 0);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(entries.length, 4);
let offset = head.length;
entries.forEach(([size, buf], i) => {
  const o = 6 + 16 * i;
  head.writeUInt8(size, o);
  head.writeUInt8(size, o + 1);
  head.writeUInt16LE(1, o + 4);
  head.writeUInt16LE(32, o + 6);
  head.writeUInt32LE(buf.length, o + 8);
  head.writeUInt32LE(offset, o + 12);
  offset += buf.length;
});
const files = {
  'favicon.ico': Buffer.concat([head, ...entries.map((e) => e[1])]),
  'favicon-16x16.png': f16dark,
  'favicon-32x32.png': f32,
  'apple-touch-icon.png': f180,
  'icon-192.png': f192,
  'icon-512.png': f512,
  'favicon-16x16-transparent.png': f16t,
};
for (const [name, buf] of Object.entries(files)) {
  await writeFile(OUT + name, buf);
  console.log(name.padEnd(32), (buf.length / 1024).toFixed(1) + ' KB');
}
