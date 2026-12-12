#!/usr/bin/env node
// Checks the ten interior pages (About, Our Work, Moneytakers, TwinWay, Fashion, Acting, Dance & Tap,
// Modeling, Events & Press, Services & Booking), the navigation that leads to them and the redirects
// from the older addresses, in the built site (dist/), in Chromium:
//  - every nav, menu and footer link resolves: each page at its final route, booking links with a
//    valid ?type=, the rest to an existing section of the homepage
//  - /entertainment/, /contact/ and the older placeholder pages redirect to their replacements
//  - one h1 per page, no empty alt on content images, no autoplay, no embeds
//  - no horizontal overflow from 320 to 1920 px, no console errors
//  - header dropdown opens by keyboard on an interior page; mobile menu opens
//    and Escape closes it
// Run after `npm run build`, with the same BASE_PATH the build used.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const dist = path.resolve('dist');
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
const types = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
};
const server = createServer(async (req, res) => {
  const fullPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (base && !fullPath.startsWith(base)) return res.writeHead(404).end();
  const urlPath = fullPath.slice(base.length) || '/';
  for (const candidate of [urlPath, path.join(urlPath, 'index.html')]) {
    const file = path.join(dist, candidate);
    try {
      if (file.startsWith(dist) && (await stat(file)).isFile()) {
        res.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' });
        return res.end(await readFile(file));
      }
    } catch {
      // next candidate
    }
  }
  res.writeHead(404).end();
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

const live = {
  about: `${base}/about/`,
  work: `${base}/our-work/`,
  music: `${base}/music/`,
  podcasts: `${base}/podcasts/`,
  shop: `${base}/shop/`,
  acting: `${base}/acting/`,
  dance: `${base}/dance/`,
  modeling: `${base}/modeling/`,
  events: `${base}/events/`,
  book: `${base}/book/`,
};
// older addresses and where they must redirect
const redirects = {
  '/entertainment/': '/our-work/',
  '/contact/': '/book/',
  '/epk/': '/events/',
  '/home-preview/': '/',
  '/events/placeholder-event/': '/events/',
  '/music/releases/placeholder-release/': '/music/',
  '/podcasts/placeholder-show/': '/podcasts/',
  '/podcasts/placeholder-show/placeholder-episode-1/': '/podcasts/',
  '/podcasts/placeholder-show/placeholder-episode-2/': '/podcasts/',
};
const inquiryValues = [...(await readFile('src/data/booking.ts', 'utf8')).matchAll(/value: '([a-z-]+)'/g)].map(
  (m) => m[1],
);
const home = `${base}/`;
const pages = Object.values(live);
const problems = [];
const fail = (msg) => problems.push(msg);

const browser = await chromium.launch(
  process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : undefined,
);

// ids on the homepage, for links to its sections
const homeCtx = await browser.newContext();
const homePage = await homeCtx.newPage();
await homePage.goto(origin + home);
const homeIds = new Set(await homePage.$$eval('[id]', (els) => els.map((e) => e.id)));
await homeCtx.close();

const widths = [320, 375, 390, 768, 1024, 1279, 1280, 1440, 1920];
for (const width of widths) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  for (const route of [...pages, home]) {
    const page = await ctx.newPage();
    const errors = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.route(
      (u) => u.origin !== origin,
      (r) => r.abort(),
    );
    await page.goto(origin + route);
    const tag = `${route} @${width}`;
    if (await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth))
      fail(`${tag}: page scrolls horizontally`);
    if (errors.length) fail(`${tag}: console errors: ${errors.join(' | ')}`);

    if (width === 1440 || width === 390) {
      // the parent company name is singular: It's True Entertainment (page text, titles, alt text, metadata)
      const nameText = await page.evaluate(() =>
        [
          document.title,
          document.querySelector('meta[name="description"]')?.content ?? '',
          document.body.innerText,
          ...[...document.images].map((i) => i.alt),
          ...[...document.querySelectorAll('[aria-label]')].map((e) => e.getAttribute('aria-label')),
        ].join('\n'),
      );
      if (/it[\u2019']?s true entertainments\b/i.test(nameText)) fail(`${tag}: the plural company name appears`);
      // every image loads (scroll through so lazy images are requested)
      await page.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += 500) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 40));
        }
        await new Promise((r) => setTimeout(r, 400));
      });
      const broken = await page.$$eval('img', (is) =>
        is.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src),
      );
      if (broken.length) fail(`${tag}: broken images: ${broken.join(', ')}`);
      // reduced motion: nothing is animating or transitioning once the page has settled
      if (width === 1440) {
        const running = await page.evaluate(() => document.getAnimations().length);
        if (running) fail(`${tag}: ${running} animations run with prefers-reduced-motion: reduce`);
      }
      // links: header, mobile menu (hidden but present), footer, page content
      const hrefs = await page.$$eval('a[href]', (as) => as.map((a) => a.getAttribute('href')));
      for (const href of hrefs) {
        if (/^(https:|mailto:|tel:)/.test(href)) continue;
        if (
          /\/(entertainment|contact|epk|home-preview)\//.test(href) ||
          /(music\/releases|podcasts\/[^/]+|events\/[^/]+)\//.test(href)
        )
          fail(`${tag}: link to a legacy page: ${href}`);
        const type = href.match(new RegExp(`^${base}/book/\\?type=([^#]*)`))?.[1];
        if (type !== undefined && !inquiryValues.includes(decodeURIComponent(type)))
          fail(`${tag}: ${href} preselects an unknown inquiry type`);
        if (/\/book\/\?/.test(href) && !href.startsWith(`${base}/book/?type=`))
          fail(`${tag}: unexpected booking link ${href}`);
        if (href.startsWith('#')) {
          if (!(await page.$(href))) fail(`${tag}: in-page anchor ${href} has no target`);
        } else if (href.startsWith(home + '#')) {
          if (!homeIds.has(href.slice(home.length + 1))) fail(`${tag}: ${href} has no target on the homepage`);
        }
      }
      for (const target of Object.values(live)) {
        if (target === route) continue;
        if (!hrefs.includes(target)) fail(`${tag}: no link to ${target}`);
      }
      if (route !== home && !hrefs.includes(home)) fail(`${tag}: no link to the homepage`);
    }
    if (route !== home && (width === 1440 || width === 390)) {
      const text = await page.evaluate(() => document.querySelector('main').innerText);
      // No unfinished-looking copy anywhere: no placeholder labels, pending notes or internal annotations.
      if (
        /exclusive|pending|coming soon|placeholder|\bproposed date\b|to be selected|review pending|actual stage footage/i.test(
          text,
        )
      )
        fail(`${tag}: placeholder, pending or internal-note copy on the page`);
      if (route === live.events) {
        if (/radio setting|image credit and context/i.test(text)) fail(`${tag}: outdated image caption on Events`);
        if (!text.includes('Twin Chino and Twin Casso / Studio portrait'))
          fail(`${tag}: the Events media caption is missing`);
        if (/\\b28 nov|\\bproposed date/i.test(text)) fail(`${tag}: the superseded proposed November date is shown`);
        if (!text.includes('December 19, 2026') || !text.includes('GLA Soundstage'))
          fail(`${tag}: the owner-confirmed December event is missing`);
        if (/Past appearances/i.test(text)) fail(`${tag}: the removed Past Appearances section was restored`);
        if (
          /buy tickets|on sale|sold out|rsvp|doors open|as seen in|featured in|press coverage|in the news|headlin/i.test(
            text,
          )
        )
          fail(`${tag}: invented ticketing or press claims on Events`);
        // The flyer is supporting artwork: it must be present, loaded, and the facts must stay in HTML.
        const flyer = await page
          .$eval('.party__flyer', (fig) => {
            const img = fig.querySelector('img');
            const full = fig.querySelector('figcaption a');
            return {
              loaded: !!img && img.complete && img.naturalWidth > 0,
              fullHref: full ? full.getAttribute('href') : '',
              fullRel: full ? full.getAttribute('rel') : '',
              label: fig.querySelector('figcaption [aria-label]')?.getAttribute('aria-label') ?? '',
            };
          })
          .catch(() => null);
        if (!flyer || !flyer.loaded) fail(`${tag}: the December 19 flyer image is missing or did not load`);
        else if (
          !/ev-flyer-1536\.webp$/.test(flyer.fullHref) ||
          !/noopener/.test(flyer.fullRel) ||
          !flyer.label.includes('December 19')
        )
          fail(`${tag}: the flyer needs a full-size link (noopener) and a text description`);
        const eventTickets = await page.$$eval('main a[href*="ticket"]', (links) => links.map((a) => a.href));
        if (
          eventTickets.length !== 1 ||
          eventTickets[0] !==
            'https://www.eventbrite.com/e/moneytakers-birthday-bash-album-listening-party-tickets-2006005696037'
        )
          fail(`${tag}: missing or unexpected official Eventbrite ticket destination`);
      }
      if (route === live.book && /thank you|successfully|was sent|has been submitted/i.test(text))
        fail(`${tag}: a success message on the booking page`);
      // content guards: nothing that implies a store, published episodes or unverified credits
      if (
        route === live.shop &&
        /add to (cart|bag)|checkout|buy now|in stock|sold out|\$\s?\d|\bsize\b|\bprice/i.test(text)
      )
        fail(`${tag}: commerce copy on the fashion page`);
      if (route === live.podcasts && /\bepisodes?\b|\bguests?:|\bseason\b/i.test(text))
        fail(`${tag}: episode copy on the podcast page`);
      if (
        route === live.acting &&
        /\bawards?\b|represented by|\bagency\b|filmography|\bcredits?\b|\bstarring\b/i.test(text)
      )
        fail(`${tag}: unverified acting claims`);
      const h1 = await page.$$eval('h1', (hs) => hs.length);
      if (h1 !== 1) fail(`${tag}: ${h1} h1 elements`);
      const noAlt = await page.$$eval('img:not([alt])', (is) => is.length);
      if (noAlt) fail(`${tag}: ${noAlt} images without alt`);
      // No embeds or autoplay anywhere. The one exception: the owner-cleared Events promo clip, which must be a
      // single native video with controls, no autoplay or loop, preload="none", a poster and a text description.
      const media = await page.$$eval('iframe, audio[autoplay], [autoplay]', (e) => e.length);
      if (media) fail(`${tag}: embeds or autoplay media`);
      const videos = await page.$$eval('video', (vs) =>
        vs.map((v) => ({
          controls: v.hasAttribute('controls'),
          loop: v.hasAttribute('loop'),
          preload: v.getAttribute('preload'),
          poster: !!v.getAttribute('poster'),
          described: !!document.getElementById(v.getAttribute('aria-describedby') || ''),
          captions: !!v.querySelector('track[kind="captions"]'),
        })),
      );
      if (route === live.events) {
        const v = videos[0];
        if (
          videos.length !== 1 ||
          !v.controls ||
          v.loop ||
          v.preload !== 'none' ||
          !v.poster ||
          !v.described ||
          !v.captions
        )
          fail(
            `${tag}: the Events promo video must be one controlled, non-autoplay, non-looping video with a poster, a captions track and a description`,
          );
      } else if (videos.length) fail(`${tag}: unexpected video`);
      const audioPreload = await page.$$eval('audio:not([preload="none"])', (e) => e.length);
      if (audioPreload) fail(`${tag}: audio without preload="none"`);
      const extNoRel = await page.$$eval('a[target="_blank"]:not([rel~="noopener"])', (e) => e.length);
      if (extNoRel) fail(`${tag}: ${extNoRel} new-tab links without rel="noopener"`);
    }
    await page.close();
  }
  await ctx.close();
}

// interaction on an interior page: desktop dropdown by keyboard, mobile menu
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(origin + live.music);
  const trigger = page.locator('[data-dd]').first();
  await trigger.focus();
  await page.keyboard.press('Enter');
  if ((await trigger.getAttribute('aria-expanded')) !== 'true')
    fail('music: Our Work dropdown does not open with Enter');
  const first = await page.locator('#dd-work a').first().getAttribute('href');
  if (first !== live.work) fail(`music: first Our Work item is ${first}, expected ${live.work}`);
  await page.keyboard.press('Escape');
  if ((await trigger.getAttribute('aria-expanded')) !== 'false') fail('music: Escape does not close the dropdown');
  await ctx.close();
  const mctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const mp = await mctx.newPage();
  await mp.goto(origin + live.about);
  await mp.locator('[data-menu-open]').click();
  if (!(await mp.locator('#site-menu').evaluate((d) => d.open))) fail('about: mobile menu does not open');
  const labels = await mp.$$eval('#site-menu .menu__list a', (as) =>
    Object.fromEntries(as.map((a) => [a.textContent.trim(), a.getAttribute('href')])),
  );
  if (
    labels['About'] !== live.about ||
    labels['Our Work'] !== live.work ||
    labels['Moneytakers'] !== live.music ||
    labels['TwinWay Podcast'] !== live.podcasts ||
    labels['It’s True'] !== live.shop ||
    labels['Acting'] !== live.acting ||
    labels['Dance & Tap'] !== live.dance ||
    labels['Modeling'] !== live.modeling ||
    labels['Events & Press'] !== live.events ||
    labels['Services & Contact'] !== live.book
  )
    fail(`about: mobile menu routes are wrong: ${JSON.stringify(labels)}`);
  await mp.keyboard.press('Escape');
  if (await mp.locator('#site-menu').evaluate((d) => d.open)) fail('about: Escape does not close the mobile menu');
  await mctx.close();
}

// redirects from the older addresses
for (const [from, to] of Object.entries(redirects)) {
  let html;
  try {
    html = await readFile(path.join(dist, from, 'index.html'), 'utf8');
  } catch {
    fail(`redirect: ${from} was not built`);
    continue;
  }
  const target = html.match(/http-equiv="refresh" content="0;url=([^"]+)"/)?.[1];
  if (target !== `${base}${to}`) fail(`redirect: ${from} goes to ${target}, expected ${base}${to}`);
  // no chains or loops: the destination must be a real page, not another redirect
  try {
    const dest = await readFile(path.join(dist, to, 'index.html'), 'utf8');
    if (dest.includes('http-equiv="refresh"')) fail(`redirect: ${from} leads to ${to}, which itself redirects`);
  } catch {
    fail(`redirect: the destination ${to} was not built`);
  }
}

await browser.close();
server.close();
if (problems.length) {
  console.error(`Interior page problems (${problems.length}):\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(
  `Interior pages OK (${pages.length + 1} pages × ${widths.length} widths, navigation, interaction and ${Object.keys(redirects).length} redirects).`,
);
