#!/usr/bin/env node
// Search and sharing metadata, in both launch states.
//  1. The normal (pre-launch) build in dist/: every page is noindex, robots.txt
//     disallows everything, no sitemap is published.
//  2. A throw-away LIVE build (SITE_LIVE=true, a placeholder SITE_URL, no base path):
//     robots.txt allows crawling and names the sitemap; the sitemap lists exactly the
//     public pages and none of the redirect stubs, the homepage review route or the
//     older placeholder pages; the live pages are indexable with a canonical URL on the
//     site, a unique title and description and complete Open Graph / Twitter tags; the
//     homepage review route and redirect stubs stay noindex.
// Run after `npm run build` (the pre-launch build).
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

const problems = [];
const fail = (m) => problems.push(m);
const read = (dir, rel) => readFile(path.join(dir, rel), 'utf8').catch(() => null);
const file = (p) => (p ? `${p}/index.html` : 'index.html');
const route = (p) => (p ? `/${p}/` : '/');
const meta = (html, re) => html.match(re)?.[1];

const pages = ['', 'about', 'our-work', 'music', 'podcasts', 'shop', 'acting', 'dance', 'modeling', 'events', 'book'];
const stubs = [
  'entertainment',
  'contact',
  'epk',
  'home-preview',
  'events/placeholder-event',
  'music/releases/placeholder-release',
  'podcasts/placeholder-show',
];

// 1. pre-launch build
const pre = path.resolve('dist');
for (const p of [...pages, ...stubs]) {
  const html = await read(pre, file(p));
  if (!html) {
    fail(`pre-launch: ${p} was not built`);
    continue;
  }
  if (!/<meta name="robots" content="noindex/.test(html)) fail(`pre-launch: ${p} is not noindex`);
}
if (!/Disallow: \//.test((await read(pre, 'robots.txt')) ?? ''))
  fail('pre-launch: robots.txt does not disallow crawling');
if ((await readdir(pre)).some((f) => f.startsWith('sitemap'))) fail('pre-launch: a sitemap is published');

// 2. live build
const out = await mkdtemp(path.join(tmpdir(), 'itstrue-live-'));
const site = 'https://example.com';
try {
  execFileSync('npx', ['astro', 'build', '--outDir', out], {
    env: { ...process.env, SITE_LIVE: 'true', SITE_URL: site, BASE_PATH: '' },
    stdio: 'ignore',
  });
  const robots = (await read(out, 'robots.txt')) ?? '';
  if (!/Allow: \//.test(robots) || !robots.includes(`${site}/sitemap-index.xml`))
    fail(`live: robots.txt is wrong: ${robots}`);
  const sitemap = (await read(out, 'sitemap-0.xml')) ?? '';
  const locs = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
  for (const p of pages)
    if (!locs.includes(`${site}${route(p)}`)) fail(`live: ${p || 'the homepage'} is missing from the sitemap`);
  for (const s of stubs) if (locs.some((l) => l.includes(`/${s}`))) fail(`live: the sitemap lists ${s}`);

  const titles = new Map();
  const descs = new Map();
  for (const p of pages) {
    const html = (await read(out, file(p))) ?? '';
    const tag = `live: ${p || 'homepage'}`;
    if (/<meta name="robots" content="noindex/.test(html)) fail(`${tag} is noindex`);
    if (meta(html, /<link rel="canonical" href="([^"]+)"/) !== `${site}${route(p)}`)
      fail(`${tag} has the wrong canonical`);
    const title = meta(html, /<title>([^<]+)<\/title>/);
    const desc = meta(html, /<meta name="description" content="([^"]+)"/);
    if (!title || title.length > 70) fail(`${tag} title is missing or over 70 characters: ${title}`);
    if (!desc || desc.length < 50 || desc.length > 200) fail(`${tag} description length is off: ${desc?.length}`);
    if (titles.has(title)) fail(`${tag} shares a title with ${titles.get(title)}`);
    if (descs.has(desc)) fail(`${tag} shares a description with ${descs.get(desc)}`);
    titles.set(title, p);
    descs.set(desc, p);
    for (const [k, re] of Object.entries({
      'og:title': /property="og:title" content="[^"]+"/,
      'og:description': /property="og:description" content="[^"]+"/,
      'og:url': new RegExp(`property="og:url" content="${site}${route(p)}"`),
      'og:image': new RegExp(
        `property="og:image" content="${site}/images/site/${p === 'events' ? 'og-events' : 'og-default'}.jpg"`,
      ),
      'twitter:card': /name="twitter:card" content="summary_large_image"/,
      lang: /<html lang="en"/,
    })) {
      if (!re.test(html)) fail(`${tag} is missing ${k}`);
    }
    for (const rel of ['favicon.ico', 'apple-touch-icon.png', 'site.webmanifest']) {
      if (!html.includes(`href="/${rel}"`)) fail(`${tag} does not link /${rel}`);
    }
  }
  // the old homepage must not be served at /: the root is the promoted homepage
  const root = (await read(out, 'index.html')) ?? '';
  if (!/Acting, modeling, dance, music/.test(root) || /\(preview\)|design review/.test(root))
    fail('live: the root is not the approved homepage');
  const hp = (await read(out, 'home-preview/index.html')) ?? '';
  if (!hp.includes('url=/')) fail('live: /home-preview/ does not redirect to the homepage');
  for (const s of stubs) {
    // the placeholder stubs are not built at all in a live build (placeholder content is hidden)
    const html = await read(out, `${s}/index.html`);
    if (html && !/<meta name="robots" content="noindex/.test(html)) fail(`live: redirect stub ${s} is not noindex`);
  }
  if (!(await read(out, 'images/site/og-default.jpg'))) fail('live: the sharing image was not published');
  const manifest = JSON.parse((await read(out, 'site.webmanifest')) ?? '{}');
  if (manifest.start_url !== '/' || !manifest.icons?.length)
    fail('live: the web manifest start URL or icons are wrong');
} finally {
  await rm(out, { recursive: true, force: true });
}

if (problems.length) {
  console.error(`check:seo: ${problems.length} problem(s)\n - ${problems.join('\n - ')}`);
  process.exit(1);
}
console.log(
  `check:seo: ok (${pages.length} pages: noindex before launch, canonical, titles, descriptions, Open Graph, sitemap and robots when live)`,
);
