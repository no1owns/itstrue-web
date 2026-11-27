// Renders the approved parent logo lockups from the Figma production asset
// board (580:2705 wide, 580:2744 square, 580:2783 stacked; SVG exports, 2-3 MB
// each) to transparent PNGs at the sizes the site needs, in headless Chromium.
// tools/logos/build.mjs turns these into the WebP files in public/images/brand.
//   NODE_PATH=$(npm root -g) node tools/logos/render.cjs <svgDir> <outDir>
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const [svgDir, outDir] = process.argv.slice(2);
const jobs = [
  ['wide', 640],
  ['square', 512],
  ['stacked', 512],
];
(async () => {
  const b = await chromium.launch();
  for (const [name, width] of jobs) {
    const svg = fs.readFileSync(path.join(svgDir, `${name}.svg`)).toString('base64');
    const p = await b.newPage({ viewport: { width, height: width }, deviceScaleFactor: 1 });
    await p.setContent(
      `<body style="margin:0;background:transparent"><img id="i" src="data:image/svg+xml;base64,${svg}" style="display:block;width:${width}px"></body>`,
    );
    await p.waitForFunction(() => document.getElementById('i').complete);
    await p.waitForTimeout(800);
    const el = await p.$('#i');
    await el.screenshot({ path: path.join(outDir, `logo-${name}.png`), omitBackground: true });
    console.log('rendered', name);
    await p.close();
  }
  await b.close();
})();
