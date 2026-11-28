// @ts-check
import { defineConfig, envField } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { pruneUnusedMedia } from './scripts/prune-unused-media.mjs';

// Deployment settings come from the environment, so nothing here names the
// repository or the domain. On GitHub Pages the deploy workflow sets
// SITE_URL and BASE_PATH from the Pages configuration:
//   project URL:    SITE_URL=https://no1owns.github.io  BASE_PATH=/itstrue-web
//   custom domain:  SITE_URL=https://example.com        BASE_PATH= (empty)
// Locally both are empty and the site is served from the root.
const site = process.env.SITE_URL || undefined;
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  integrations: [
    // Owner photos and videos in public/ are working material: leave out of the
    // published site any that no page uses.
    pruneUnusedMedia(),
    // Sitemap only at launch (SITE_LIVE=true): pre-launch builds publish none.
    // Redirect stubs (including the old homepage review address and /epk/) and the older placeholder pages are not listed.
    ...(process.env.SITE_LIVE === 'true'
      ? [
          sitemap({
            filter: (page) =>
              !/\/(entertainment|contact|home-preview|epk)\/?$/.test(page) &&
              !/\/(events|music\/releases|podcasts)\/[^/]+\/?/.test(page),
          }),
        ]
      : []),
  ],
  env: {
    schema: {
      // The launch switch. While false (the default), every page is
      // noindex, robots.txt disallows crawling, and placeholder content and
      // media pending approval are shown with visible labels. Set to true
      // only when the site goes live.
      SITE_LIVE: envField.boolean({ context: 'server', access: 'public', default: false }),
    },
  },
});
