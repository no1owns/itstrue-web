# Interior pages, batch 01: implementation notes (2026-11-27)

About the Twins, Our Work and Moneytakers / Music are built from the current Figma frames. The homepage preview (`/home-preview/`) and the existing homepage at `/` are unchanged. Every page is `noindex, nofollow`. **This is a technical implementation for design review, not final owner publication approval.** TwinWay, Fashion, Acting, Dance, Modeling, Events & Press and Services & Booking are not started.

| Page            | Route             | Staging URL                                            | Figma desktop / mobile / tablet hero |
| --------------- | ----------------- | ------------------------------------------------------ | ------------------------------------ |
| About the Twins | `/about/`         | <https://no1owns.github.io/itstrue-web/about/>         | `344:98` / `533:1005` / `566:1903`   |
| Our Work        | `/entertainment/` | <https://no1owns.github.io/itstrue-web/entertainment/> | `347:281` / `533:1604` / `566:2022`  |
| Moneytakers     | `/music/`         | <https://no1owns.github.io/itstrue-web/music/>         | `350:382` / `533:1080` / `566:1918`  |

## Components

**Reused unchanged from the homepage:** `SiteLayout` (head, noindex, favicons, skip link, reveal script), `SiteHeader` (desktop dropdowns, mobile dialog menu), `SiteFooter`, `Img` (responsive WebP), `Icon` (Figma arrow, Instagram, TikTok), `Button` (primary and its states), tokens, fonts, base, the `.wrap`, `.eyebrow`, `.display`, `.sec`, `.reveal` helpers, `isPreview`.

**Extended:** `Button` gets an optional `external` prop (new tab, `rel="noopener noreferrer"`, "opens in a new tab" for assistive technology). `SiteLayout` also loads `styles/site/interior.css`. `src/data/site.ts` gained per-page route switches (below). `tools/images/build.mjs` now applies EXIF orientation.

**New, in `src/components/site/interior/`:**

| Component                | Used on     | Figma source                                                |
| ------------------------ | ----------- | ----------------------------------------------------------- |
| `AboutHero`              | About       | Brotherhood portrait hero `502:952`, `533:1013`             |
| `EditorialIntro`         | About       | ITE / Web / Section / Editorial Intro `319:87`              |
| `ProfileCard`            | About       | Profile / TWIN CHINO, TWIN CASSO `344:122`                  |
| `CollageHero`            | Our Work    | Editorial collage hero `498:729`, `533:1611`                |
| `DisciplineCard`         | Our Work    | ITE / Web / Content / Editorial Card `319:74`, `537:1511`   |
| `CinematicHero`          | Moneytakers | Music / Cinematic hero `350:390`, `533:1087`                |
| `ReleaseCard`            | Moneytakers | Release / `<title>` `358:3710`, gallery item `537:1459`     |
| `VideoCard`, `PlayBadge` | Moneytakers | Video feature `511:1429`, ITE / Media / Play / Gold outline |
| `ExclusiveTracks`        | Moneytakers | none in the selected design (see below)                     |
| `CtaBand`                | all three   | Closing CTA `521:1499`, `521:1528`, `361:569`, `533:1157`   |

`CtaBand` has two variants: **film** (film-burn texture and a photograph, About and Our Work, each with its own heading size and texture strength) and **print** (printed distress texture, text only, Moneytakers). The component styles live in `src/styles/site/interior.css` (about 25 KB formatted source, roughly 4 KB over the wire; it is part of the shared site stylesheet, so the homepage preview carries it too). Hero stages from 1280 px reproduce the 1440 frame in container units (`cqw`) and stop at 1440; below that the tablet layout (768–1279) and the mobile frame (below 768) take over; sections follow the same breakpoints as the homepage (768, 1024).

## Routes and navigation

Routes are now switched on per page in `src/data/site.ts`. `FINAL_ROUTES` stays `false`.

| Link                                 | Target now                                            | Final route (register)                      |
| ------------------------------------ | ----------------------------------------------------- | ------------------------------------------- |
| About                                | `/about/` (live)                                      | `/about/`                                   |
| Our Work, Our Work / Overview        | `/entertainment/` (live)                              | `/entertainment/`, recommended `/our-work/` |
| Moneytakers                          | `/music/` (live)                                      | `/music/`                                   |
| Acting, Modeling                     | homepage preview `#work`                              | `/acting/`, `/modeling/`                    |
| Dance & Tap, Trap Tap Twins          | homepage preview `#musical`                           | `/dance/`                                   |
| TwinWay Podcast                      | homepage preview `#podcast`                           | `/podcasts/`                                |
| It's True / Fashion, Spend Dat Bread | homepage preview `#fashion`                           | `/shop/`                                    |
| Events & Press, All channels         | homepage preview `#follow`                            | `/events/`                                  |
| Book the Twins, Services & Contact   | homepage preview `#services` (quote request by email) | `/book/`                                    |

Unfinished links are now **absolute** (`/itstrue-web/home-preview/#work`) instead of page-relative anchors, so they also work from the interior pages. Nothing links to the old placeholder pages (`/acting/`, `/shop/`, `/book/`, `/events/`, `/podcasts/`, `/music/releases/`). `scripts/check-interior.mjs` verifies this on every build.

**Our Work route recommendation.** The register names the page `Our Work`, the existing route is `/entertainment/`. The page is built at `/entertainment/` so every existing link keeps working. Recommendation: move to `/our-work/` at launch, with `/entertainment/` kept as a redirect page (Astro `redirects`, a meta refresh on static hosting) so no URL breaks, and a canonical on `/our-work/`. No redirect was added now because the production domain, base path and launch timing are not decided and nothing links to a second route; adding one now would only create two competing URLs for the same content.

**Not touched:** `src/pages/music/releases/[release].astro` (the older placeholder release pages from the content collection) still builds but nothing links to them any more. Recommend retiring them or redirecting them to `/music/` at launch; they are not part of the new design.

## Our Work: where each card leads

| Discipline                                                                            | Destination                            | Link label  |
| ------------------------------------------------------------------------------------- | -------------------------------------- | ----------- |
| Music                                                                                 | `/music/`                              | Explore     |
| Dance & Tap                                                                           | homepage `#musical`                    | Explore     |
| Fashion                                                                               | homepage `#fashion`                    | Explore     |
| Podcast & Radio                                                                       | homepage `#podcast`                    | Explore     |
| Acting, Modeling, Production & Engineering, Artist Development, Live Events & Hosting | booking pathway (homepage `#services`) | **Inquire** |

The Figma label is "Explore" on every card. Cards without a detail page or a real destination say "Inquire" so the link does not promise content that does not exist. Each card is a single link (the action is stretched over the card; its accessible name is "Explore Music" or "Inquire about Acting").

## Moneytakers: content rules applied

- Nine releases with title, year, cover and the Apple Music page for that release, **all as written in Figma**. They are not independently verified; each cover is the Figma artwork at its 632 px source size.
- Official channels (from `src/data/home.ts`, owner-supplied): Spotify, Apple Music and YouTube artist pages, Instagram and TikTok. "Explore full discography" opens the Apple Music artist page.
- Older releases link out to the platform; nothing is embedded and nothing plays.
- The two music video posters are the supplied stills. No per-video URL is verified, so both open the channel's videos page (`youtube.com/@moneytakers8618/videos`, the link in Figma). The card text says so for assistive technology ("watch on YouTube, opens in a new tab").
- **Website-exclusive music:** the selected design has no such section. `ExclusiveTracks` and the `exclusiveTracks` list in `src/data/interior.ts` are in place and empty. A track is rendered, and playable (`<audio controls preload="none">`, never autoplay), only when it has an approved audio file and metadata. While the list is empty, pre-launch builds show one small panel labelled "Pending" so the review team can see where it goes; a live build (`SITE_LIVE=true`) renders nothing. Audio files that exist in the repository are not published just because they exist.
- No unreleased music, covers, titles or credits were invented.

## Shader and image decisions

- **Twin Chino portrait** (`344:123`) carries the Figma "Color adjust" shader (temperature 29, tint 7, vibrance 24, definition 51, contrast 8, gamma 7, white point 15). As on the homepage hero smoke, the effect is applied at build time with the exact shader module (`tools/color-adjust/color-adjust.mjs`, run in headless Chromium WebGPU by `bake.cjs`) and shipped as a WebP. Measured against the Figma screenshot: mean error 1.8 of 255. The input is the image as Figma serves it for that node, which already includes the image-fill adjustments (not the raw repository file, whose result is visibly darker). Nothing is approximated with CSS or canvas; the page needs no WebGPU.
- Casso's portrait (`ALP05118`) is stored sideways with EXIF orientation 8; the pipeline now applies it, so the WebP is upright.
- Images are WebP at 2–4 widths, never above the source size. Hero images load eagerly (the cinematic and About hero at high priority); everything else is lazy. Release covers are 340 and 632 px. Total new image weight: about 3 MB in `public/images/site/` (one visit to a page loads a fraction).
- Withdrawn photographs: not used anywhere; `npm run check:withdrawn` passes.

## Deviations that need art-direction review

1. **Editorial Intro alignment (About).** The Figma component has 44 px padding, which puts "OUR STORY" 20 px left of the 64 px page gutter used by the hero and everything else. Implemented on the gutter. Its heading wraps at 812 px as in Figma.
2. **Mobile hero ground (About, Our Work).** The Figma mobile heroes use true black where the rest of the page uses `ground` (`#101011`); the variable fallback appears to have been used. Implemented in `ground`.
3. **Streaming buttons on mobile (Moneytakers).** The mobile frame shows Spotify, Apple Music and YouTube as plain text rows. Implemented as full-width gold buttons (as on desktop) so they read as actions and meet the 44 px touch target.
4. **Moneytakers mobile page texture.** The printed texture tile behind the content flow is applied from 768 px up; the mobile frame has none.
5. **Video cards on mobile.** The mobile frame shows clean posters with the title below and no play control; a small play badge is kept on the poster so the card reads as a link to video. Desktop overlay text sits on the poster as designed.
6. **Our Work card labels:** "Inquire" on cards that lead to booking (above). Arrows beside mono labels use the Figma arrow icon with a heavier stroke so they match the weight in the frames.
7. **Link and touch targets.** Text links on phone and tablet are 44 px high (the Figma rows are 17 px), which makes the Moneytakers mobile page about 600 px taller than the frame; on desktop they keep the Figma spacing. Discipline cards are fully clickable.
8. **Wider than 1440.** The hero stages stop at 1440 px. The About portrait and the Moneytakers cinematic image fade into the page at the right edge above 1440 so they do not end in a hard edge; the Figma frames stop at 1440.
9. **Tablet.** Only the hero tablet frames exist. 768–1279 layouts for the sections below the heroes extend the responsive system (two-column discipline grid with the last card spanning, three-column catalog, two-column video row, two-column portraits) and are not Figma-specified.
10. **Chino portrait source.** See above: baked from the Figma-served image; the repository's raw `AR505079.jpeg` differs from what Figma displays.
11. **Footer email.** The Figma footer text reads `Itstrueentertaiment@gmail.com`, matching the owner spelling the site already uses (the homepage preview shows the same). Spelling kept as supplied.
12. **Figma photo notes** on several source components still say "rights pending". They predate the design lead's 2026-11-27 clearance and were not edited (component masters are untouched).

## Validation

`npm run validate` (lint, Prettier, `astro check`, inventory, build, links, withdrawn media, favicons, **interior pages**, axe on 17 pages × 2 widths × light and dark) passes. New `scripts/check-interior.mjs`, for About, Our Work, Moneytakers and the homepage preview, checks: no horizontal overflow at 320, 375, 390, 768, 1024, 1279, 1280, 1440 and 1920 px; no console errors; every internal link and homepage anchor resolves; no link to an unfinished or legacy page; exactly one `h1`; all images have `alt`; no embeds or autoplay, `preload="none"` on audio, `rel="noopener"` on new-tab links; the Our Work dropdown opens with Enter on an interior page, Escape closes it, its first item is `/entertainment/`; the mobile menu opens, lists About, Our Work and Moneytakers at their routes and closes with Escape. Also checked by hand: image proportions (no distortion, no upscaling beyond the source except the texture layers), focus rings on cards, video cards and release links, and reduced motion.

## Unresolved content and technical dependencies

| Item                                                                                                                                                  | Needed from         |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| Verify release titles, years and the per-release Apple Music links written in Figma                                                                   | Owner               |
| Per-video YouTube links for "Money Takers" and "S.H.I.T." (cards use the channel videos page until then)                                              | Owner               |
| Website-exclusive tracks: approved audio files, titles, credits, release status; confirm whether the section is wanted and its design                 | Design lead / owner |
| Whether Acting, Modeling, Production & Engineering, Artist Development and Live Events & Hosting get detail pages (cards use "Inquire" until they do) | Design lead         |
| Final Our Work route (`/our-work/` recommended) and the launch redirect plan                                                                          | Design lead         |
| Retire or redirect `/music/releases/*` placeholder pages                                                                                              | Design lead         |
| Alt text review for the collage photographs (the descriptions say only what is visible)                                                               | Design lead         |
| Booking destination for "Book the twins" (currently the homepage quote-request section, an email)                                                     | Owner               |
