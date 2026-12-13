# Launch readiness (Phase 8, 2026-11-28)

> **Owner update, December 10, 2026 (status 2026-12-11):** Julian has superseded the October plural company name. The public identity is **It’s True Entertainment** (singular). The corrected singular-name logo is **done**: the parent-logo masters were corrected in Figma and the website wide, stacked and square logos were re-exported from them (the favicon artwork is a microphone only and needed no change). The December 19, 2026 Moneytakers Birthday Bash is on /events/ as accessible text with the official Eventbrite link. The **event flyer, guest flyers and promotional videos have not been imported**: the files (IMG_0731.webp, IMG_0730.webp, IMG_0677/0678/0682.webp, IMG_0679/0680/0681/0683.mp4) were not available to the build session. See [owner-update-2026-12-10.md](owner-update-2026-12-10.md). Publication/indexing and domain cutover are still separate decisions.

**State:** the approved homepage is promoted to the staging root (`https://no1owns.github.io/itstrue-web/`), all ten interior pages are built and linked at their final routes, and `FINAL_ROUTES` is `true`. `SITE_LIVE` is still `false` (every page is `noindex`, `robots.txt` disallows crawling, no sitemap). The custom domain and DNS are untouched. Public indexing and the DNS cutover are separate, explicitly authorized steps (section 4). Route and redirect details: [routes-and-redirects.md](routes-and-redirects.md).

## 1. Outstanding launch dependencies

| #   | Item                                                                                                                                                                                                                                                                                                                                                                                                | Owner               | Blocks launch?                                     |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | -------------------------------------------------- |
| 1   | **Final launch decision**: authorize setting `SITE_LIVE=true` and, separately, the custom-domain and DNS cutover (section 4).                                                                                                                                                                                                                                                                       | Design lead / owner | Yes (it is the launch)                             |
| 2   | **Production URL inventory.** The current production site and its domain are not recorded in the repository (the architecture notes say "existing provider, possibly Squarespace"). List its public URLs so each can be redirected (section 5).                                                                                                                                                     | Owner               | Yes for the cutover; not for staging               |
| 3   | **Domain and DNS access** (registrar, who controls DNS) and a cutover time.                                                                                                                                                                                                                                                                                                                         | Owner               | Yes for the cutover                                |
| 4   | **Browser and device QA** that could not be run here: Safari and iOS Safari (including the `mailto:` handoff), Firefox, a real Android phone and tablet, VoiceOver, NVDA or TalkBack (section 7).                                                                                                                                                                                                   | QA                  | Recommended before the switch                      |
| 5   | **December 19 media**: primary flyer (`IMG_0731`), second flyer (`IMG_0730`), guest flyers and promo video `IMG_0683` are published. Open: the web-corrected guest flyers `IMG_0677`/`0678` have visible patch defects (clipped final T, smudged phone digits; see owner-update-2026-12-10.md, 2026-12-13); promo videos `IMG_0679`, `0680`, `0681` print the plural spelling and stay unpublished. | Owner / design lead | No (event, flyers, video and ticket link are live) |
| 6   | **Post-launch content**: direct URLs for the "Money Takers" and "S.H.I.T." videos (see section 6).                                                                                                                                                                                                                                                                                                  | Owner               | No                                                 |

Nothing else is outstanding. Items previously listed as blockers and now closed: homepage promotion, `/epk/` decision (redirects to Events & Press), release titles and years, Trap Tap Twins details, the twins' legal and public names, the public address and contact details, and the social and streaming destinations. Resolved decisions that are not reopened: media rights and publication, the logo and favicon, the visual direction, and the booking recipient.

## 2. Verified content (design-lead confirmed)

Status for these, as selected in the website and Figma: **Design-lead confirmed / Verified for current website content**. They are not outstanding owner confirmations and were not changed from search results.

- Moneytakers release titles and years (including the spelling "Sugar Honey Ice Tea (S.H.I.T)" on the Moneytakers page)
- Trap Tap Twins details (planned mid-July 2027; venue and auditions "to be announced"; youth and young adults up to age 21)
- The twins' legal and public names (About)
- The public business address, phone numbers and business email (footer and Services & Booking; spelling `Itstrueentertaiment@gmail.com` as supplied)
- Official social media and streaming destinations

**December 10 update:** An owner-announced December 19, 2026 Moneytakers Birthday Bash is shown on /events/, with the verified official Eventbrite listing. The previous proposed November event remains removed.

## 3. Launch checklist

| Step                                                                                                                          | Status                                                |
| ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Approved homepage served at `/`; old homepage no longer served; `/home-preview/` redirects                                    | Done (Phase 8)                                        |
| Final routes active (`FINAL_ROUTES = true`); no navigation depends on `/home-preview/`                                        | Done                                                  |
| `/our-work/` canonical; `/entertainment/` redirects                                                                           | Done                                                  |
| `/epk/` redirects to `/events/`; out of the sitemap                                                                           | Done                                                  |
| Legacy contact, event, release, show and episode addresses redirect                                                           | Done                                                  |
| Figma synchronized with the site (Events, Dance & Tap, Modeling, press component)                                             | Done                                                  |
| `npm run validate` (lint, format, types, inventory, build, links, withdrawn, favicons, interior, booking, SEO, accessibility) | Passing                                               |
| Live-build metadata test (`check:seo`, `SITE_LIVE=true` in a throw-away build)                                                | Passing                                               |
| Booking form: mailto workflow, validation, consent, fallbacks, no success message                                             | Passing (`check:booking`)                             |
| Safari, Firefox, real-device and screen-reader QA                                                                             | **Not done** (not available in the build environment) |
| Production URL inventory and redirect map for the cutover                                                                     | **Open** (section 5)                                  |
| Authorization to enable public indexing                                                                                       | **Open**                                              |
| Authorization and schedule for DNS / custom-domain cutover                                                                    | **Open**                                              |

## 4. Final launch switch (not yet authorized)

Do these only on an explicit decision, in this order:

1. Confirm section 1 items 2 and 3 and that the staging root, `/book/` and `/events/` have had a final review.
2. **Domain (optional first step):** in Settings, Pages, set the custom domain and the DNS records GitHub Pages requires (apex A/AAAA, `www` CNAME). Lower the TTL a day earlier. Enable "Enforce HTTPS" once the certificate is issued. No code change is needed: the deploy workflow reads the origin and base path from the Pages configuration, so canonical, Open Graph and sitemap URLs follow the domain automatically.
3. **Indexing:** set the repository variable `SITE_LIVE=true` and redeploy. The build then publishes `robots.txt` (`Allow: /` plus the sitemap), `sitemap-index.xml` (the eleven public pages only), removes `noindex`, and adds canonical, `og:url`, `og:image` (1200 x 630 studio portrait) and Twitter tags. Redirect stubs (`/home-preview/`, `/entertainment/`, `/contact/`, `/epk/`) stay `noindex` and out of the sitemap; the 404 page stays `noindex`; the older placeholder pages are not built.
4. Verify: view source on `/`, `/book/`, `/events/`; open `robots.txt` and the sitemap; submit the sitemap in Search Console; click through each redirect.

Do not set `SITE_LIVE=true` as a side effect of any other change. `npm run check:seo` already builds a throw-away live build and asserts the points in step 3, so the switch is tested before it is used.

## 5. Production URL structure and redirects

- **This repository's own addresses** are all handled (table in [routes-and-redirects.md](routes-and-redirects.md)). GitHub Pages cannot send HTTP status codes, so they are static pages with a meta refresh, a canonical link to the destination and `noindex`. Search engines treat these as redirects, but they are not true 301s.
- **The existing production site's URLs are not recorded here.** To preserve inbound links: (1) export the old site's page list (most site builders publish `/sitemap.xml`), (2) map each URL to a page above (for example a contact or booking page to `/book/`, an about page to `/about/`, a press or media page to `/events/`), (3) add one redirect page per URL in `src/pages` (same pattern as `src/pages/contact.astro`) or, if the site moves to a host with server-side rules (Cloudflare, Netlify, Vercel), 301 rules, (4) add them to the `redirects` table in `scripts/check-interior.mjs` so they stay tested. Any URL that has no equivalent should go to `/`.
- Keep the redirects and the launch in the same commit so a revert removes them together.

## 6. Moneytakers direct-video links (post-launch content)

The "Money Takers" and "S.H.I.T." cards open the Moneytakers channel's videos page, labelled accurately ("Browse … on the Moneytakers YouTube channel"), with no embed and no autoplay. No exact video URL has been established by independent search; a public promotional reference associates the S.H.I.T. premiere with KSAL Empire Channel 2, but that is not a video URL. This is a post-launch content update, not a launch blocker: set `href` and `where` for each entry in `src/data/interior.ts` (two lines each) and redeploy. No page rebuild or layout change is needed.

## 7. Booking behavior and limitations

Unchanged and tested (`npm run check:booking`). "Send inquiry" validates the required fields (name, email, inquiry type, project details, contact consent), then opens the visitor's email app with a prefilled, encoded message to the recipient set once in `src/data/booking.ts` (confirmed for initial launch). The page says plainly that nothing is sent until the visitor presses Send and shows **no success message**. Fallbacks: reopen link, copy button and text box, direct email address. Limitations: it needs an email app or webmail handler; no record of attempts is kept; the recipient address is visible in the page source; long messages (about 1,900 characters) are shortened in the link, flagged on screen, and the full text can be copied. No form service, backend, database or account is used; a managed form is a post-launch decision.

## 8. Rollback

- **Code:** every change is a commit on `main`; the staging state before the homepage promotion is at commit `949a0fc` (old homepage at `/`, approved homepage at `/home-preview/`). A revert plus the normal deploy restores it in about two minutes.
- **Indexing:** `SITE_LIVE` is a repository variable; setting it back to `false` and redeploying restores `noindex` and `Disallow: /`. Search engines may take days to drop pages already crawled, so do not flip it casually.
- **DNS:** keep the old records and a low TTL until the new site is verified; reverting the records rolls the domain back.
- **Redirects:** committed with the launch, so a revert removes them with it.

## 9. QA coverage and gaps

Automated and run in CI (`npm run validate`): lint, Prettier, `astro check`, asset inventory, build, internal links, withdrawn-media guard, favicons, interior pages and navigation (11 pages at 320, 375, 390, 768, 1024, 1279, 1280, 1440 and 1920 px: overflow, console errors, headings, alt text, embeds, new-tab `rel`, broken images, reduced motion, link targets, redirects), booking form (including keyboard-only), SEO in both launch states, and axe (WCAG 2.2 AA, light and dark, phone and desktop).

**Not tested, honestly:** only Chromium is available in the build environment (Firefox and WebKit cannot be downloaded). Safari and iOS Safari (including date and select controls and the `mailto:` handoff), Firefox, real phones and tablets, screen readers (VoiceOver, NVDA, TalkBack), throttled-network timing and a Lighthouse run on the live domain remain to be done by a person.
