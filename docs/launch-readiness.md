# Launch readiness (Phase 7, 2026-11-28)

Status: all ten interior pages and the homepage review route are built, validated and deployed to staging (`https://no1owns.github.io/itstrue-web/`). **Nothing has been cut over.** `/` is still the earlier homepage preview, the custom domain and DNS are untouched, `SITE_LIVE` is `false` and `FINAL_ROUTES` is `false`. This document is the plan for the launch decision; it changes no production setting.

## 1. Prioritized launch blockers

Blockers are items that must be resolved or consciously accepted before the site is public.

| #   | Blocker                                                                                                                                                                                                                                                                 | Owner               |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| 1   | **Homepage promotion not done.** The approved homepage lives at `/home-preview/` (kept noindex); `/` is still the earlier preview. Launching with `SITE_LIVE=true` before promoting would index the old homepage. See section 2.                                        | Engineering         |
| 2   | **Direct video URLs.** "Money Takers" and "S.H.I.T." cards open the channel's videos page. YouTube cannot be reached from the build environment and two further searches (Phase 7) found only unrelated artists with similar titles. Needs the two URLs (and platform). | Owner               |
| 3   | **Factual confirmations** (section 7): release titles and years, the Trap Tap Twins details, the twins' legal names on About, the public address, social handles, the S.H.I.T. title spelling.                                                                          | Owner               |
| 4   | **Redirects from the existing public site.** The URLs the current production site uses are not documented in the repository. Redirects exist for this repository's own earlier addresses only (section 5).                                                              | Owner / engineering |
| 5   | **Older pages still built.** `/epk/` (earlier press-kit page, old layout) is public and in the live sitemap; the old homepage components remain in the repository. Retire, redirect or redesign `/epk/` (the new Events page says press materials are by inquiry).      | Design lead         |
| 6   | **Browser and device QA not done.** Only Chromium was available (section 8). Safari/iOS, Firefox, a real Android device and a screen reader have not been tested.                                                                                                       | QA                  |
| 7   | **Domain and DNS** decisions and a rollback plan (sections 6 and 9).                                                                                                                                                                                                    | Owner               |

Not blockers (documented, accepted for initial launch): the booking form has no backend and no delivery confirmation (section 7); the Fashion page is a concept lookbook, not a store; per-page tablet layouts follow the established pattern rather than dedicated Figma frames.

## 2. Homepage promotion plan (`/home-preview/` to `/`)

Do these in one reviewed change, after the blockers above are cleared:

1. Replace `src/pages/index.astro` with the contents of `src/pages/home-preview.astro` (delete the earlier homepage and, once unused, its `src/components/itstrue/*`, `ItsTrueLayout` and the old `BaseLayout` pages that depend on them, or keep them behind explicit decisions: `/epk/` is the only one still linked by URL).
2. In `src/data/site.ts` set `const PREVIEW = '/'` (the interim link base) and review the one remaining use: the footer's "All channels" and every "Follow for updates" link call `previewSection('#follow')`, which then resolves to `/#follow`. `SiteLayout`'s default `home` (`url('/home-preview/')`) becomes `url('/')`.
3. Remove `index={false}` from the promoted page so it is indexable; keep a redirect stub from `/home-preview/` to `/`.
4. Update the scripts that name the preview route: `scripts/check-interior.mjs` (`preview`), `scripts/check-seo.mjs` (`home-preview` entries), and the docs.
5. Set `FINAL_ROUTES = true` (it has no effect today because every route is already switched on individually; flipping it makes later additions go straight to their final route).
6. Run `npm run validate`, deploy to staging, review `/` on phone and desktop, then proceed to section 4.

## 3. Navigation activation

Every navigation, footer, mobile menu, Our Work card and booking link points to its final route (`check:interior` verifies this on 10 pages at 9 widths plus the homepage review route). The only links that still use the interim "homepage section" mechanism are the "Follow" links (`/home-preview/#follow`); they are resolved by step 2 above. No link leads to an unfinished page, a placeholder page or a redirect.

## 4. SEO and indexing changes at launch

Current state (verified by `npm run check:seo`): every page is `noindex, nofollow`, `robots.txt` is `Disallow: /`, no sitemap is published. Launch switch, in this order:

1. Complete section 2 (so `/` is the approved homepage).
2. Set the repository variable `SITE_LIVE=true` (Settings, Secrets and variables, Actions, Variables). The deploy workflow reads `SITE_URL` and `BASE_PATH` from the Pages configuration, so a custom domain gives the right canonical URLs automatically.
3. The build then: removes `noindex` from the live pages; adds canonical, `og:url`, `og:image` (1200 x 630 studio portrait), Twitter card tags; publishes `robots.txt` (`Allow: /` plus the sitemap URL) and `sitemap-index.xml` listing exactly the public pages; hides placeholder content (the older placeholder pages are not built at all). Redirect stubs stay `noindex` and are not in the sitemap. The homepage review route stays `noindex` until promoted.
4. After deploy: view source on `/`, `/book/` and `/events/`, check `robots.txt` and the sitemap, submit the sitemap in Search Console, and confirm the old URLs redirect.

`check:seo` builds a throw-away live build and asserts all of the above, so the switch is tested before it is used. Pages without their own Open Graph image share the studio portrait; per-page images and structured data (JSON-LD) are optional later improvements.

## 5. Redirect migration

GitHub Pages cannot send HTTP status codes, so redirects are static pages with a meta refresh, a `canonical` link to the destination and `noindex`. Search engines treat them as redirects, but they are not true 301s.

| Old address                                                        | Destination                         | Note                                                                  |
| ------------------------------------------------------------------ | ----------------------------------- | --------------------------------------------------------------------- |
| `/entertainment/`                                                  | `/our-work/` (canonical)            | first staging address of Our Work                                     |
| `/contact/`                                                        | `/book/`                            | Services & Booking carries the contact details and form               |
| `/events/<slug>/`, `/music/releases/<slug>/`, `/podcasts/<show>/…` | `/events/`, `/music/`, `/podcasts/` | older placeholder templates; only built in preview builds             |
| `/home-preview/`                                                   | `/` (add at promotion)              | section 2                                                             |
| **URLs of the current production site**                            | **to be mapped**                    | not in the repository; list them, then add one stub or host rule each |

If the site moves to a host with server-side redirects (for example Cloudflare, Netlify or Vercel), replace the stubs with 301 rules from this table. No redirect chains or loops exist (`check:interior` fails on either).

## 6. Domain and DNS dependencies

- Custom domain: set in Settings, Pages, Custom domain. No code change is needed (`BASE_PATH` becomes empty, `SITE_URL` becomes the domain; both come from the Pages configuration).
- DNS: the records GitHub Pages requires for the chosen domain (apex A/AAAA records and a `www` CNAME). Lower the TTL a day ahead of the change so a rollback is quick.
- HTTPS: enable "Enforce HTTPS" once the certificate is issued.
- Email: the booking form uses the visitor's own email app, so no email DNS (SPF, DKIM) is involved.
- Nothing in this phase modifies the domain or DNS.

## 7. Remaining factual content confirmations

| Item                                                                                                                                                                         | Where it shows                         |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| Direct URLs for "Money Takers" and "S.H.I.T." videos; whether KSAL Empire Channel 2 hosts either                                                                             | Moneytakers                            |
| Release titles, years and Apple Music links (nine releases); spelling of the 2026 release ("Sugar Honey Ice Tea (S.H.I.T)" on the page, "Sugar Honey Iced Tea" in the brief) | Moneytakers                            |
| Trap Tap Twins: mid-July 2027, venue, auditions, age range, status                                                                                                           | Homepage, Dance & Tap, Events          |
| Any upcoming event with a verified date, venue and status (none is shown; the earlier "proposed" date was removed)                                                           | Events & Press                         |
| Past-appearance photographs: what they show, credit and permission to describe them                                                                                          | Events & Press                         |
| Legal names shown on About (Julius Dorsey, Julian Dorsey)                                                                                                                    | About                                  |
| Public address, phone numbers and the business email (spelling `Itstrueentertaiment@gmail.com` kept as supplied)                                                             | Footer, Services & Booking             |
| Social handles and streaming destinations                                                                                                                                    | Homepage, Moneytakers, TwinWay, footer |
| Provenance of the booking hero, Dance hero and fashion concept imagery (AI or photograph) for captions                                                                       | Booking, Dance & Tap, Fashion          |
| Fashion: whether the look labels stay as concept labels; the plan for real products                                                                                          | Fashion                                |
| Acting: what the T.O.N.Y. poster represents; any verified credits                                                                                                            | Acting                                 |
| Press kit contents and a press contact if different from booking                                                                                                             | Events & Press                         |

## 8. Booking behavior and limitations

- "Send inquiry" validates the required fields (name, email format, inquiry type, project details, contact consent), then opens the visitor's email app with a prefilled, encoded message to the recipient in `src/data/booking.ts` (confirmed for initial launch; change it there and redeploy). The panel under the form says the email app should open and that **nothing is sent until the visitor presses Send**. There is **no success message**, because the page cannot know whether the visitor sent anything.
- Fallbacks: reopen link, copy button and read-only text, direct email address. Messages over about 1,900 characters are shortened in the link and flagged; the full text can be copied.
- Limitations: it depends on the visitor having an email app or webmail handler configured; the page keeps no record of attempts, so there are no submission statistics and no spam filtering beyond the visitor sending the mail; the recipient address is visible in the page source. A managed form service (and a confirmation message) is a post-launch decision.
- Tested (`npm run check:booking`): empty and invalid submits, focus handling, encoded subject and body (including `&`, `+`, `#`, `%`, quotes, accents, line breaks), long messages, `?type=` preselection, keyboard-only completion, 390 px layout, no network request.

## 9. Rollback

- Code: every change is a commit on `main`; a revert plus the normal deploy restores the previous staging or production site in about two minutes. Tag the last known-good commit before launch.
- Switches: `SITE_LIVE` is a repository variable; setting it back to `false` and redeploying restores `noindex` and `Disallow: /`. Search engines may take days to drop pages that were already crawled, so do not launch and revert casually.
- Homepage: keep the earlier homepage reachable (a tag, or a `/previous-home/` copy marked noindex) until the new one has been live for a week.
- DNS: keep the old records and a low TTL until the new site is verified; revert the records to roll back.
- Redirects: keep the stubs and any host-level 301s in the same commit as the launch so a revert removes them together.

## 10. Quality assurance still open

See section 8 of [design-handoff/interior-implementation.md](design-handoff/interior-implementation.md) (Phase 7) for results of the automated checks. Not yet tested: Safari and iOS Safari (including the `mailto:` handoff and the date/select controls), Firefox, a real Android phone and tablet, VoiceOver, NVDA or TalkBack, a slow-network run, and a Lighthouse run on the live domain.
