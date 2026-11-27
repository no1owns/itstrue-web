// Bakes the Figma "Color adjust" shader onto the Twin Chino portrait by running
// the exact module (color-adjust.mjs) in headless Chromium with WebGPU, with the
// parameters set on Figma node 344:123 (About, individual portraits).
// Input must be an upright PNG/JPEG served from
// http://localhost:8766/ ; the result is written next to the output path.
//   NODE_PATH=$(npm root -g) node tools/color-adjust/bake.cjs <inputUrlPath> <out.png>
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const [inPath, outFile] = process.argv.slice(2);
const moduleSrc = fs.readFileSync(path.join(__dirname, 'color-adjust.mjs'), 'utf8');
const params = {
  tint: 7,
  blackPoint: 0,
  highlights: 0,
  whitePoint: 15,
  gamma: 7,
  shadows: 0,
  exposure: 0,
  definition: 51,
  saturation: 0,
  brilliance: 0,
  contrast: 8,
  vibrance: 24,
  colorFilter: { r: 1, g: 1, b: 1, a: 1 },
  temperature: 29,
};
// The input is the image as Figma serves it for node 344:123 (its image-fill
// adjustments already applied, 1080x1616). Plain rgba8unorm textures reproduce
// Figma's render (mean abs error 1.8/255 against the Figma screenshot).
const inFormat = 'rgba8unorm';
const outFormat = 'rgba8unorm';
(async () => {
  const browser = await chromium.launch({
    args: [
      '--enable-unsafe-webgpu',
      '--enable-features=Vulkan',
      '--use-angle=swiftshader',
      '--use-webgpu-adapter=swiftshader',
      '--ignore-gpu-blocklist',
      '--no-sandbox',
    ],
  });
  const page = await browser.newPage();
  await page.goto('http://localhost:8766/');
  if (!(await page.evaluate(() => !!navigator.gpu))) {
    console.error('no navigator.gpu');
    process.exit(2);
  }
  const b64 = await page.evaluate(
    async ({ moduleSrc, params, inPath, inFormat, outFormat }) => {
      const mod = await import(URL.createObjectURL(new Blob([moduleSrc], { type: 'text/javascript' })));
      const bmp = await createImageBitmap(await (await fetch(inPath)).blob(), { imageOrientation: 'none' });
      const W = bmp.width,
        H = bmp.height;
      const adapter = await navigator.gpu.requestAdapter();
      const device = await adapter.requestDevice();
      const format = outFormat;
      const input = device.createTexture({
        size: [W, H],
        format: inFormat,
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
      });
      device.queue.copyExternalImageToTexture({ source: bmp }, { texture: input }, [W, H]);
      const tex = device.createTexture({
        size: [W, H],
        format,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC,
      });
      const frame = {
        state: {},
        params,
        input,
        output: { width: W, height: H, format, createView: () => tex.createView() },
      };
      mod.setup(device, frame);
      mod.render(device, frame);
      const bpr = Math.ceil((W * 4) / 256) * 256;
      const buf = device.createBuffer({ size: bpr * H, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ });
      const enc = device.createCommandEncoder();
      enc.copyTextureToBuffer({ texture: tex }, { buffer: buf, bytesPerRow: bpr }, [W, H]);
      device.queue.submit([enc.finish()]);
      await device.queue.onSubmittedWorkDone();
      await buf.mapAsync(GPUMapMode.READ);
      const src = new Uint8Array(buf.getMappedRange());
      const rgba = new Uint8ClampedArray(W * H * 4);
      for (let y = 0; y < H; y++) rgba.set(src.subarray(y * bpr, y * bpr + W * 4), y * W * 4);
      const c2 = document.createElement('canvas');
      c2.width = W;
      c2.height = H;
      c2.getContext('2d').putImageData(new ImageData(rgba, W, H), 0, 0);
      return c2.toDataURL('image/png').split(',')[1];
    },
    { moduleSrc, params, inPath, inFormat, outFormat },
  );
  fs.writeFileSync(outFile, Buffer.from(b64, 'base64'));
  console.log('wrote', outFile);
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
