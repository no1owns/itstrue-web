#!/usr/bin/env node
// Prepare web-ready guest flyers from archived owner source artwork.
// Source files are never modified. Julian confirmed the singular company name
// "It's True Entertainment" on December 10, 2026.
// Only IMG_0677 and IMG_0678 print the older plural name; IMG_0682 does not.
import { copyFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const source = path.resolve('archive/event-2026-12-19/originals');
const outputDir = path.resolve('public/images/site');

async function correctCompanyName(input, output) {
  const { data, info } = await sharp(input).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  if (info.width !== 1122 || info.height !== 1402 || info.channels !== 3) {
    throw new Error('Unexpected event flyer dimensions: ' + input);
  }

  // Remove only the terminal S in ENTERTAINMENTS, not the final T or
  // the contact number above it. Both source flyers have different text
  // baselines, so use their individually inspected letter bounds.
  const { width, height, channels } = info;
  const isTheo = path.basename(input) === 'IMG_0678.webp';
  const [x0, x1, y0, y1] = isTheo ? [656, 682, 1255, 1285] : [658, 683, 1243, 1273];
  const original = Buffer.from(data);

  for (let y = y0; y < y1; y++) {
    const samples = [[], [], []];
    // Sample clean dark background on the right of the removed S.
    for (let sy = y - 1; sy <= y + 1; sy++) {
      for (let sx = 686; sx < 698; sx++) {
        const offset = (sy * width + sx) * channels;
        for (let c = 0; c < channels; c++) {
          samples[c].push(original[offset + c]);
        }
      }
    }
    const medians = samples.map((values) => values.sort((a, b) => a - b)[18]);
    for (let x = x0; x < x1; x++) {
      const offset = (y * width + x) * channels;
      for (let c = 0; c < channels; c++) {
        data[offset + c] = medians[c];
      }
    }
  }

  await writeFile(
    output,
    await sharp(data, { raw: { width, height, channels } }).webp({ quality: 91, effort: 5 }).toBuffer(),
  );
  console.log('Prepared corrected event flyer: ' + path.basename(output));
}

await mkdir(outputDir, { recursive: true });
await correctCompanyName(path.join(source, 'IMG_0677.webp'), path.join(outputDir, 'ev-guest-dj-duke.webp'));
await correctCompanyName(path.join(source, 'IMG_0678.webp'), path.join(outputDir, 'ev-guest-theo.webp'));
await copyFile(path.join(source, 'IMG_0682.webp'), path.join(outputDir, 'ev-guest-misty.webp'));
console.log('Prepared guest flyer: ev-guest-misty.webp (source has no company-name text)');
