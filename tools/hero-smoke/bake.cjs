// Bakes the static hero smoke texture by running the Figma "Clouds" shader
// module (clouds.mjs) in headless Chromium with WebGPU, using the exact
// parameters from the Figma file (nodes 508:3739 desktop and 526:432 mobile).
//   NODE_PATH=$(npm root -g) node tools/hero-smoke/bake.cjs <outDir>
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const out = process.argv[2] || '.';
const moduleSrc = fs.readFileSync(path.join(__dirname, 'clouds.mjs'), 'utf8');
const params = {
  warpScale: 6,
  globalTransform: { x: 50, y: 50, radius: 60, angle: 0 },
  coverage: 0,
  warpAmount: 51,
  globalDetail: 62,
  cloudColor: { r: 0.25436094403266907, g: 0.2545446753501892, b: 0.25465744733810425, a: 1 },
  stretch: 0,
  shadingVariation: 38,
  density: 4,
  cloudShadowColor: { r: 0.03921568766236305, g: 0.03921568766236305, b: 0.04313725605607033, a: 1 },
  brightness: 8,
  skyColor: {
    stops: [
      { position: 0, color: { r: 0.03921568766236305, g: 0.03921568766236305, b: 0.04313725605607033, a: 1 } },
      { position: 1, color: { r: 0.044696513563394547, g: 0.04189542680978775, b: 0.04189542680978775, a: 1 } },
    ],
  },
  evolution: 91,
};
const sizes = [
  ['mobile', 390, 327],
  ['desktop', 1440, 574],
];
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
  await page.goto('http://localhost:8765/package.json');
  const have = await page.evaluate(() => !!navigator.gpu);
  console.log('navigator.gpu', have);
  if (!have) {
    await browser.close();
    process.exit(2);
  }
  for (const [name, w, h] of sizes) {
    const scale = Number(process.env.SCALE || 1);
    const data = await page.evaluate(
      async ({ moduleSrc, params, w, h, scale }) => {
        const mod = await import(URL.createObjectURL(new Blob([moduleSrc], { type: 'text/javascript' })));
        const adapter = await navigator.gpu.requestAdapter();
        if (!adapter) throw new Error('no adapter');
        const device = await adapter.requestDevice();
        const W = w * scale,
          H = h * scale;
        const format = 'rgba8unorm';
        const tex = device.createTexture({
          size: [W, H],
          format,
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC,
        });
        const frame = {
          state: {},
          params,
          output: { width: W, height: H, format, createView: () => tex.createView() },
        };
        mod.setup(device, frame);
        mod.render(device, frame);
        const bpr = Math.ceil((W * 4) / 256) * 256;
        const buf = device.createBuffer({ size: bpr * H, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ });
        const enc = device.createCommandEncoder();
        enc.copyTextureToBuffer({ texture: tex }, { buffer: buf, bytesPerRow: bpr }, [W, H]);
        device.queue.submit([enc.finish()]);
        device.lost.then((i) => console.log('device lost', i.message));
        await device.queue.onSubmittedWorkDone();
        await buf.mapAsync(GPUMapMode.READ);
        const src = new Uint8Array(buf.getMappedRange());
        const rgba = new Uint8ClampedArray(W * H * 4);
        const bgra = format.startsWith('bgra');
        for (let y = 0; y < H; y++)
          for (let x = 0; x < W; x++) {
            const s = y * bpr + x * 4,
              d = (y * W + x) * 4;
            rgba[d] = bgra ? src[s + 2] : src[s];
            rgba[d + 1] = src[s + 1];
            rgba[d + 2] = bgra ? src[s] : src[s + 2];
            rgba[d + 3] = 255;
          }
        const c2 = document.createElement('canvas');
        c2.width = W;
        c2.height = H;
        c2.getContext('2d').putImageData(new ImageData(rgba, W, H), 0, 0);
        return c2.toDataURL('image/png').split(',')[1];
      },
      { moduleSrc, params, w, h, scale },
    );
    fs.writeFileSync(path.join(out, `smoke-${name}.png`), Buffer.from(data, 'base64'));
    console.log('wrote', name, w * 2, h * 2);
  }
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
