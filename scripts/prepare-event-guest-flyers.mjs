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

  // Surgical correction: cover only the last S in the final ENTERTAINMENTS
  // contact row, sampling the neighboring dark background. No other artwork
  // or type is redrawn, preserving the owner's approved design.
  const { width, height, channels } = info;
  const original = Buffer.from(data);
  const x0 = 653;
  const x1 = 694;
  const y0 = 1229;
  const y1 = 1275;
  for (let y = y0 - 4; y < y1 + 4; y++) {
    if (y < 0 || y >= height) continue;
    const samples = [[], [], []];
    for (let sy = y - 2; sy <= y + 2; sy++) {
      for (let sx = 694; sx < 699; sx++) {
        const offset = (sy * width + sx) * channels;
        for (let c = 0; c < channels; c++) samples[c].push(original[offset + c]);
      }
    }
    const medians = samples.map((values) => values.sort((a, b) => a - b)[12]);
    for (let x = x0 - 4; x < x1 + 4; x++) {
      const alpha = Math.max(
        0,
        Math.min(1, (x - (x0 - 4)) / 6, (x1 + 4 - x) / 6, (y - (y0 - 4)) / 6, (y1 + 4 - y) / 6),
      );
      const offset = (y * width + x) * channels;
      for (let c = 0; c < channels; c++) {
        data[offset + c] = Math.round(original[offset + c] * (1 - alpha) + medians[c] * alpha);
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
await correctCompanyName(
  path.join(source, 'IMG_0677.webp'),
  path.join(outputDir, 'ev-guest-dj-duke.webp'),
);
await correctCompanyName(
  path.join(source, 'IMG_0678.webp'),
  path.join(outputDir, 'ev-guest-theo.webp'),
);
await copyFile(path.join(source, 'IMG_0682.webp'), path.join(outputDir, 'ev-guest-misty.webp'));
console.log('Prepared guest flyer: ev-guest-misty.webp (source has no company-name text)');
