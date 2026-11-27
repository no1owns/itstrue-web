# Rebuilt homepage: implementation notes (2026-11-27)

The homepage is rebuilt from the current Figma frames (desktop `508:3734`, mobile `526:429`) at a **separate review route**, `/home-preview/`. The existing homepage at `/` and every existing route are unchanged and keep working until the new one is approved. Both are `noindex, nofollow`.

Preview URL once deployed: <https://no1owns.github.io/itstrue-web/home-preview/>

## What was built

| Part                         | Location                                                                                                                                |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Page                         | `src/pages/home-preview.astro`                                                                                                          |
| Layout (own head and styles) | `src/layouts/SiteLayout.astro`                                                                                                          |
| Shared components            | `src/components/site/`: `SiteHeader` (dropdowns, mobile dialog menu), `SiteFooter`, `Button`, `Icon`, `Img`                             |
| Sections                     | `src/components/site/home/`: `Hero`, `About`, `WorkIndex`, `Music`, `Podcast`, `Fashion`, `Musical`, `Services`, `Follow`, `ClosingCta` |
| Navigation and link data     | `src/data/site.ts` (final routes with interim homepage anchors); contacts and channels still from `src/data/home.ts`                    |
| Styles                       | `src/styles/site/`: `tokens.css`, `fonts.css`, `base.css`, `components.css`, `home.css` (about 25 KB over the wire)                     |
| Fonts                        | Anton added (`src/assets/fonts/anton-latin-400-normal.woff2`, OFL licence beside it)                                                    |
| Images                       | `public/images/site/` (1.1 MB), built by `tools/images/build.mjs`                                                                       |
| Hero smoke                   | `tools/hero-smoke/` (shader module verbatim and the baking script)                                                                      |

Responsive behaviour: below 768 px the mobile composition; 768–1023 px an adapted layout (no Figma tablet frame exists for the homepage); 1024 px and up the desktop layout; from 1280 px the hero is the exact 1440 composition, scaled, centred and capped at 1440 px. Headline sizes scale between the mobile and desktop sizes and are capped at the Figma size.

Interactions: dropdowns by click and keyboard (Escape, focus restore, `aria-expanded`); full-screen mobile menu as a modal `<dialog>`; button hover, pressed and focus states from `575:110`; entrance and reveal motion from `575:318`, off under `prefers-reduced-motion` and absent without script. Nothing autoplays.

Navigation: the interior pages do not exist, so each link goes to the matching homepage section. Flip `FINAL_ROUTES` in `src/data/site.ts` to point them at the real routes.

| Link                                  | Interim target | Final route (register)                      |
| ------------------------------------- | -------------- | ------------------------------------------- |
| About                                 | `#about`       | `/about/`                                   |
| Our Work / Overview, Acting, Modeling | `#work`        | `/entertainment/`, `/acting/`, `/modeling/` |
| Dance & Tap, Trap Tap Twins           | `#musical`     | `/dance/`                                   |
| Moneytakers                           | `#music`       | `/music/`                                   |
| TwinWay Podcast                       | `#podcast`     | `/podcasts/`                                |
| It's True / Fashion                   | `#fashion`     | `/shop/`                                    |
| Events & Press                        | `#follow`      | `/events/`                                  |
| Book the Twins, Services & Contact    | `#services`    | `/book/`                                    |

## Measured against Figma

Section heights in px, 1440 and 390 wide (implementation, Figma, difference). Every section is within 8 px.

| Section        | 1440 built | 1440 Figma | Δ    | 390 built | 390 Figma | Δ    |
| -------------- | ---------- | ---------- | ---- | --------- | --------- | ---- |
| Hero + header  | 860.0      | 860        | 0.0  | 788.3     | 790       | -1.7 |
| About          | 730.8      | 728        | 2.8  | 841.8     | 843       | -1.2 |
| Our Work       | 837.3      | 836        | 1.3  | 1430.8    | 1424      | 6.8  |
| Moneytakers    | 763.2      | 763        | 0.2  | 861.7     | 860       | 1.7  |
| TwinWay        | 593.5      | 596        | -2.5 | 701.9     | 700       | 1.9  |
| Fashion        | 834.0      | 834        | 0.0  | 840.2     | 842       | -1.8 |
| Trap Tap Twins | 791.8      | 790        | 1.8  | 839.5     | 840       | -0.5 |
| Services       | 609.3      | 609        | 0.3  | 1013.4    | 1012      | 1.4  |
| Follow         | 602.0      | 602        | 0.0  | 695.6     | 688       | 7.6  |
| Closing CTA    | 493.8      | 492        | 1.8  | 357.6     | 358       | -0.4 |
| Footer         | 401.0      | 396        | 5.0  | 1250.0    | 1244      | 6.0  |
| Whole page     | 7517       | 7506       | 11   | 9621      | 9601      | 20   |

Side-by-side screenshots (implementation left, Figma right) were compared section by section at 1440 and 390. Known visual differences: the hero button arrow is now the shared vector icon (the Figma arrow turned to point right) instead of Figma's text glyph; mobile touch targets for text links are enlarged without changing the layout; the Moneytakers logo is the transparent master on a black panel.

## Evidence

| Check                                                                                                                              | Result                                                                                                                                                                                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run validate` (lint, Prettier, `astro check`, inventory, build, internal links, axe WCAG 2.2 at two widths in light and dark) | passes: 17 pages, 268 internal links, 0 accessibility violations                                                                                                                                                                                                                        |
| Horizontal overflow at 320, 375, 390, 768, 1024, 1280, 1440, 1920                                                                  | none                                                                                                                                                                                                                                                                                    |
| Browser behaviour test (Chromium, scripted)                                                                                        | 22 of 22 pass: images decode, no console errors or failed requests, dropdown open/Escape/focus restore/outside click, closed menus not focusable, in-page anchors resolve, mobile menu open/focus trap/Escape/focus return/scroll lock/close on navigation, menu targets at least 44 px |
| Page weight (first view, cold)                                                                                                     | 390 px: 261 KB (HTML 29, CSS 25, fonts 60, images 147); 1440 px: 426 KB (fonts 77, images 295). No JavaScript files (the two small scripts are inline)                                                                                                                                  |
| Images                                                                                                                             | WebP at 640 / 960 / 1280 (hero 640 / 960 / 1264, no upscaling), `srcset` and `sizes`, `width` and `height`, lazy below the fold, `fetchpriority="high"` on the hero portrait only. Largest file 144 KB                                                                                  |
| Not yet done                                                                                                                       | real iOS and Android devices, Safari and Firefox, screen reader pass, Lighthouse on the deployed URL                                                                                                                                                                                    |

Touch targets: text link rows are enlarged to 44 px hit areas (negative margin keeps the Figma layout). The phone and email links inside the Services paragraph are inline text and keep their line height (they meet the WCAG 2.2 inline-link exception but not the 44 px target in the handoff). Footer link rows are 44 px on mobile.

## Hero smoke: how it is made

The hero smoke is the Figma "Clouds" shader with the exact parameters from nodes `508:3739` and `526:432`, baked to a texture:

```bash
# serve the repository root on localhost (WebGPU needs a secure origin), then:
NODE_PATH=$(npm root -g) SCALE=2 node tools/hero-smoke/bake.cjs out/
# then
SOURCE_DIR=... node tools/images/build.mjs
```

The output is deterministic (a second bake was byte-identical) and was compared with Figma's own render. See the decision in [figma-verification.md](figma-verification.md), section 5, item 1.

## Refinement round 2 (2026-11-27)

Decisions are recorded in [figma-verification.md](figma-verification.md), section 5. Changes made:

| Change                | Detail                                                                                                                                                                                                                                                                                          |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hero smoke            | Static baked texture kept; no code change. Tools and shader source retained.                                                                                                                                                                                                                    |
| Fashion image         | Desktop and tablet crop is undistorted (`object-fit: cover`, top-aligned); the stretch rule is removed.                                                                                                                                                                                         |
| Button arrows         | The text glyph is replaced by the shared stroke icon set (`Icon.astro`, `arrow-right`, derived from the Figma arrow). Decorative (`aria-hidden`), so button names are plain text.                                                                                                               |
| Tablet                | At 1024 px the About heading broke mid-word and the Moneytakers column was narrow. Image columns are now proportional (`min(620px, 48%)`, `min(592px, 46%)`, `min(500px, 42%)`); 1440 is unchanged.                                                                                             |
| Withdrawn photographs | `scripts/check-withdrawn.mjs` and `scripts/withdrawn-media.json`, run by `npm run validate` and CI. Fails on either photograph (by hash or file name) in source, content, styles, scripts, docs-free paths or built output. Verified with a deliberate copy of the photograph, which it caught. |
| Figma                 | Modeling frames: withdrawn photograph replaced by a labelled placeholder.                                                                                                                                                                                                                       |

Not changed, as instructed: `/`, the parent logo, the favicon, `FINAL_ROUTES` (still `false`), the interior pages, the domain and hosting, and Git history.

## Tablet review (768, 1024, 1279 px)

Checked navigation, typography, image cropping and spacing. Navigation is the mobile header up to 1023 px and the desktop header with dropdowns from 1024 px; nothing wraps or overlaps at 1024 or 1279. Headline sizes scale smoothly and stay at or below the Figma sizes. No horizontal overflow at any width.

Flagged for design refinement (none blocks this batch):

1. At 768–1279 px the hero art is a short banner (the desktop composition at 1440 × 574 scaled down), so the portrait is smaller than on mobile. A taller crop for tablet would help.
2. At 768 px the About portrait spans the full width (about 700 × 470) and dominates the section.
3. At 768 px the Our Work list is two columns with nine items, which leaves an empty cell beside item nine.
4. At 1024 px the Our Work description sits bottom-aligned beside a very large headline; the headline could step down one size.
5. The phone and email links inside the Services paragraph are inline text, below the 44 px touch-target guideline on mobile (they meet the WCAG 2.2 inline-link exception).

## Evidence (round 2)

| Check                                             | Result                                                                                                                                                                                                                                                       |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `npm run validate` (adds `check:withdrawn`)       | Run before the commit; see the CI result in the review message                                                                                                                                                                                               |
| Widths 320, 375, 390, 768, 1024, 1279, 1440, 1920 | No horizontal overflow; all 11 images load and none is distorted (rendered aspect within 1 % of natural, or an explicit cover/contain crop) at every width                                                                                                   |
| Keyboard                                          | Skip link is the first Tab stop; header links, dropdown triggers and actions follow in order; focus outline 3 px; dropdown open, Escape, focus restore, outside click; closed panels not focusable                                                           |
| Mobile menu                                       | Opens as a modal dialog, focus trapped across 16 Tab presses, Escape closes, focus returns to Menu, scroll lock removed, closes after navigation, all targets at least 48 px                                                                                 |
| Reduced motion                                    | Hero entrance removed, every reveal block fully visible and untransformed from the start, no smooth scrolling. With motion allowed, blocks start at 0.7 opacity and settle to 1 on entering the viewport. With JavaScript disabled, content is fully visible |
| Icons                                             | 23 SVGs on the page, all from the shared stroke set (arrow up-right, arrow right, chevron, close, Instagram, TikTok), `aria-hidden`, `currentColor`; no emoji or text arrow glyphs in page text                                                              |
| Names and spelling                                | Company name always ends in "Entertainments"; owner email kept exactly as `Itstrueentertaiment@gmail.com`                                                                                                                                                    |
| Withdrawn photographs                             | Not referenced by the homepage, its components, styles or build output; the check guards future imports                                                                                                                                                      |

Still to test, outside this environment: real iOS and Android devices (menu dialog, safe areas, scroll lock), Safari and Firefox (dialog, `:focus-visible`, `object-fit`, `100cqw` hero scaling), and a screen-reader pass (VoiceOver, NVDA, TalkBack) of the dropdowns, mobile menu and link text.

## Awaiting Julian's confirmation (factual and operational)

Asset rights are approved; these are separate gates. Shown on the page as owner-supplied and not verified:

| Item                                                                                                                                                                      | Where it appears                     |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| TRAP TAP TWINS: "Planned mid-July 2027", "Venue to be announced", auditions "To be announced", youth and young adults up to age 21, the description, the "Planned" status | Trap Tap Twins section               |
| Baltimore business address (23 E North Ave, Baltimore, MD 21202) and whether to show it publicly                                                                          | Footer                               |
| Booking phone numbers (443-977-2750, 443-801-7422) and email routing (`Itstrueentertaiment@gmail.com`, spelling kept exactly)                                             | Services, footer                     |
| Social handles and streaming destinations (Instagram, TikTok, YouTube, Apple Music, Spotify)                                                                              | Moneytakers, TwinWay, Follow, footer |
| "New York roots and a Baltimore foundation"                                                                                                                               | About                                |
| Any event dates, venues, appearances or affiliations                                                                                                                      | None are shown; none were invented   |

No events, podcast episodes, releases, credits, pricing, inventory or checkout are shown or implied. The quote action opens an email only.

## Outstanding items

- **Design:** supply a dedicated right-arrow icon (or approve the turned arrow); the `raised` token; the tablet refinements above; a decision on the withdrawn photograph in the Events & Press frames; the final logo exports and, separately, the favicon.
- **Technical:** none blocking. Real-device and cross-browser testing as listed above.
- **Asset export:** final clean parent-logo exports (wide, square, stacked, compact) from the Figma workstream.
