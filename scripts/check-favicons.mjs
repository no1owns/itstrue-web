// Verifies the favicon set in dist/ the way GitHub Pages will serve it: every
// icon, Apple touch icon and manifest link on every page resolves to a built
// file under the deployment base path, with the expected pixel size, and the
// manifest's icons and URLs resolve too. Run after the build, with the same
// BASE_PATH as the deploy.
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const base = (process.env.BASE_PATH ?? '').replace(/\/$/, '');
const problems = [];

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(full);
    else yield full;
  }
}
const toFile = (href) => {
  if (!href.startsWith(base + '/')) return null;
  return path.join(dist, href.slice(base.length));
};
const pngSize = async (file) => {
  const b = await readFile(file);
  if (b.readUInt32BE(0) !== 0x89504e47) return null;
  return `${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`;
};
const expected = {
  '/favicon-16x16.png': '16x16',
  '/favicon-32x32.png': '32x32',
  '/apple-touch-icon.png': '180x180',
  '/icon-192.png': '192x192',
  '/icon-512.png': '512x512',
};

let pages = 0;
for await (const file of walk(dist)) {
  if (!file.endsWith('.html')) continue;
  const html = await readFile(file, 'utf8');
  if (!/<head/i.test(html)) continue; // redirect stubs
  pages++;
  const rel = path.relative(dist, file);
  const links = [...html.matchAll(/<link\b[^>]*>/gi)]
    .map((m) => m[0])
    .filter((l) => /rel="(icon|apple-touch-icon|manifest)"/i.test(l));
  const kinds = new Set(links.map((l) => /rel="([^"]+)"/i.exec(l)[1]));
  for (const need of ['icon', 'apple-touch-icon', 'manifest'])
    if (!kinds.has(need)) problems.push(`${rel}: no <link rel="${need}">`);
  for (const l of links) {
    const href = /href="([^"]+)"/i.exec(l)?.[1];
    const target = href && toFile(href);
    if (!target) {
      problems.push(`${rel}: ${href} is not under the base path "${base}"`);
      continue;
    }
    if (!(await stat(target).catch(() => null))) problems.push(`${rel}: ${href} does not exist in dist`);
  }
}

for (const [p, size] of Object.entries(expected)) {
  const got = await pngSize(path.join(dist, p)).catch(() => null);
  if (got !== size) problems.push(`${p} is ${got ?? 'missing'}, expected ${size}`);
}
const ico = await readFile(path.join(dist, 'favicon.ico')).catch(() => null);
if (!ico) problems.push('favicon.ico missing');
else {
  const n = ico.readUInt16LE(4);
  const sizes = Array.from({ length: n }, (_, i) => ico.readUInt8(6 + 16 * i));
  if (!sizes.includes(16) || !sizes.includes(32))
    problems.push(`favicon.ico holds ${sizes.join(', ')}, expected 16 and 32`);
}
const manifestFile = path.join(dist, 'site.webmanifest');
const manifest = JSON.parse(await readFile(manifestFile, 'utf8').catch(() => 'null'));
if (!manifest) problems.push('site.webmanifest missing');
else {
  for (const u of [manifest.start_url, manifest.scope, ...manifest.icons.map((i) => i.src)]) {
    if (!u.startsWith(base + '/')) problems.push(`manifest URL ${u} is not under the base path "${base}"`);
  }
  for (const i of manifest.icons) {
    const t = toFile(i.src);
    if (!t || !(await stat(t).catch(() => null))) problems.push(`manifest icon ${i.src} does not exist`);
  }
}
if (problems.length) {
  console.error(`Favicon check failed:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(
  `Favicons OK (${pages} pages checked, base path "${base || '/'}", 16 px native icon, 32 px, 180 px Apple touch icon, ICO 16+32, manifest).`,
);
