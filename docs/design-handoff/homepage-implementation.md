> **Update (Phase 8, 2026-11-28):** the approved homepage was promoted from `/home-preview/` to `/` (`src/pages/index.astro`); `/home-preview/` now redirects to `/`. The earlier homepage and its `src/components/itstrue/` sources were removed from the active build and remain in Git history (tag `pre-homepage-promotion`). References below to `/home-preview/` and `src/pages/home-preview.astro` describe the review stage. See [../routes-and-redirects.md](../routes-and-redirects.md).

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

Navigation (updated 2026-11-27, interior batch 01): About, Our Work and Moneytakers now go to their real pages (`/about/`, `/entertainment/`, `/music/`); every other link still goes to the matching homepage-preview section, written as an absolute path so it also works from interior pages. See [interior-implementation.md](interior-implementation.md). `FINAL_ROUTES` stays `false` until every interior page is approved.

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

Not changed in round 2, as instructed (the favicon and parent lockup were updated in round 3 on approval): `/`, `FINAL_ROUTES` (still `false`), the interior pages, the domain and hosting, and Git history.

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

## Refinement round 3 (2026-11-27)

| Area                           | Change                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Favicon                        | The approved favicon set from the Figma favicon board (`591:230`) is used site-wide. The 16 px icons are the dedicated native 16 px optimized raster (image `4e8987da…`, component `593:684`) as supplied, not scaled from the vector; the dark-background variant is Figma's own render of `593:686`. 32 px and up are the "Ground" tile exports (`591:196`). Files: `favicon.ico` (16 and 32), `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png`, `favicon-16x16-transparent.png`, and a generated `site.webmanifest`. Linked by `src/components/Favicons.astro` in all three layouts, so the old homepage at `/` gets the new icon too and nothing else on it changed. The previous placeholder `favicon.svg` is removed. Rebuild with `tools/favicon/build.mjs`. |
| Favicon checks                 | `scripts/check-favicons.mjs` (in `npm run validate` and CI) verifies every page links an icon, Apple touch icon and manifest under the base path, that each file exists with the right pixel size, that the ICO holds 16 and 32, and that the manifest's icons, `start_url` and `scope` resolve.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Parent logo                    | Header and footer use the approved wide lockup from the production asset board (`580:2705`). The board's SVG is transparent and renders well, but it is about 3 MB, so it is rendered once to a transparent WebP (45 KB, `public/images/brand/logo-wide-640.webp`). Square (`580:2744`) and stacked (`580:2783`) lockups are rendered the same way for later use. `mix-blend-mode: screen` and the black-ground raster are gone. The board has wide, square and stacked lockups but **no compact lockup**; none is used. Rebuild with `tools/logos/render.cjs` and `tools/logos/build.mjs`.                                                                                                                                                                                                                               |
| Raised token                   | `VariableID:250:5` is `surface-raised`, `#272729` (collection "ITE / CURRENT Website Gold"). Added as `--surface-raised`; the other seven variables are unchanged. The homepage does not use it.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Right arrow                    | Buttons use the dedicated component `107:105` (`Icon.astro`, `arrow-right`, 48 px grid, 4.6 stroke). Suitability: the approved buttons show a short, heavy arrow glyph about 12 px wide. The component's recommended sizes are 24, 32 and 48 px; at 24 px it reads too large and too light. At 18 px its width matches the approved glyph, but the 4.6/48 stroke (1.7 px) is lighter than the glyph (about 2.5 px). It is used at 18 px; the design lead may want a heavier stroke variant at button size.                                                                                                                                                                                                                                                                                                                |
| Tablet hero                    | 768 to 1279 px: the art area is now `clamp(400px, 58vw, 660px)` high with the portrait scaled to its height (it was the 1440 banner scaled down, 306 px high at 768). The 1440 composition from 1280 px up is unchanged.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| About at 768                   | Two columns from 768 px (image 42 % of the width, up to 620 px) instead of a full-width 700 px portrait.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Our Work grid                  | At 768 to 1023 px the ninth item takes the full row, so there is no empty cell. Content unchanged.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Contact links                  | The phone and email links in the Services paragraph are 44 px high below 1024 px (about 47 px taller section on mobile).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Button width                   | Block buttons are content-width (minimum 246 px) from 768 px, not stretched across tablet columns.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Withdrawn photographs in Figma | Removed from every layout, component and the production board; see [asset-reconciliation.md](asset-reconciliation.md). The validation guard is unchanged and still passes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |

## Tablet review (768, 1024, 1279 px)

Checked navigation, typography, image cropping and spacing at 768, 1024 and 1279 px, before and after the round 3 changes. Navigation is the mobile header up to 1023 px and the desktop header with dropdowns from 1024 px. Nothing wraps or overlaps. No horizontal overflow at any width.

Remaining tablet notes (not blocking):

1. At 1024 px the Our Work description sits bottom-aligned beside a very large headline; the headline could step down one size.
2. The Events caption in Figma ("Radio setting / image credit and context pending.") still describes the removed photograph.

## Evidence (round 3)

| Check                                             | Result                                                                                                                                                                                        |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run validate`                                | lint, Prettier, `astro check`, inventory, build, internal links, withdrawn-media guard, favicon check and axe (WCAG 2.2, two widths, light and dark): see the CI result in the review message |
| Widths 320, 375, 390, 768, 1024, 1279, 1440, 1920 | No horizontal overflow; images load and are undistorted at every width                                                                                                                        |
| Desktop composition                               | 1440 section heights unchanged and within 8 px of Figma; the 390 Services section is about 47 px taller because of the 44 px links                                                            |
| Favicon at tab size                               | 16 px native icon rendered at actual size on light and dark tab backgrounds, 1x and 2x: see the review screenshots                                                                            |
| Favicon paths                                     | `check-favicons` passes under `BASE_PATH=/itstrue-web` (GitHub Pages project URL)                                                                                                             |
| Keyboard, mobile menu, reduced motion             | The round 2 browser tests were re-run and pass (skip link, tab order, dropdown open/Escape/focus restore, menu focus trap and scroll lock, reduced motion, no JavaScript)                     |
| Icons                                             | All SVG icons on the page are from the shared stroke set, `aria-hidden`, `currentColor`; no text glyphs or emoji                                                                              |
| Withdrawn photographs                             | Not referenced by any site implementation; the guard passes                                                                                                                                   |

Still to test, outside this environment: real iOS and Android devices (menu dialog, safe areas, Apple touch icon on the home screen), Safari and Firefox (dialog, `:focus-visible`, `object-fit`, `100cqw` hero scaling, favicon selection), and a screen-reader pass (VoiceOver, NVDA, TalkBack) of the dropdowns, mobile menu and link text.

## Remaining owner dependencies

Media rights and publication approval are cleared (design lead, 2026-11-27) and are not dependencies. What is left does not block the approved layouts:

| Item                                                                                                                           | Where it appears                     |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------ |
| Event details: TRAP TAP TWINS date, eligibility, location and status, and any event dates, venues, appearances or affiliations | Trap Tap Twins section               |
| Confirmation of the public Baltimore address                                                                                   | Footer                               |
| Booking phone numbers, email and routing (`Itstrueentertaiment@gmail.com`, spelling kept exactly)                              | Services, footer                     |
| Verified social handles and streaming destinations                                                                             | Moneytakers, TwinWay, Follow, footer |

No events, podcast episodes, releases, credits, pricing, inventory or checkout are shown or implied. The quote action opens an email only; no inquiry form is presented as working.

## Outstanding items

- **Design:** final clean logo exports in wide, square, stacked and compact formats from the Figma workstream (the preview uses the approved wide lockup; the Option 2/B family with the lettering refinement is the preferred direction); a heavier arrow stroke at button size if wanted; new copy for the Events caption when a replacement photograph is chosen; replacement photographs for the placeholders (Modeling, Events & Press, Partner jacket).
- **Technical:** none blocking. Real-device and cross-browser testing as listed above.
- **Asset export:** none blocking.
