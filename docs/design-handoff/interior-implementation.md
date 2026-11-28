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
- **Website-exclusive music:** not part of the page. The pending panel added in batch 01 was removed on 2026-11-28 at the design lead's direction (no placeholder, message or reserved space in any build), and the unused `ExclusiveTracks` component, its styles and the empty data list were deleted with it (see git history, commit before this change, if it is needed again). Exclusive tracks and a player belong to a separate future phase, once approved audio files, titles, artwork, credits and release information exist.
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

| Item                                                                                                                                                  | Needed from |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| Verify release titles, years and the per-release Apple Music links written in Figma                                                                   | Owner       |
| Per-video YouTube links for "Money Takers" and "S.H.I.T." (cards use the channel videos page until then)                                              | Owner       |
| Whether Acting, Modeling, Production & Engineering, Artist Development and Live Events & Hosting get detail pages (cards use "Inquire" until they do) | Design lead |
| Final Our Work route (`/our-work/` recommended) and the launch redirect plan                                                                          | Design lead |
| Retire or redirect `/music/releases/*` placeholder pages                                                                                              | Design lead |
| Alt text review for the collage photographs (the descriptions say only what is visible)                                                               | Design lead |
| Booking destination for "Book the twins" (currently the homepage quote-request section, an email)                                                     | Owner       |

---

# Batch 02 (2026-11-28): TwinWay Podcast, It's True Fashion, Acting

Moneytakers cleanup, then three more interior pages from the current Figma frames. The homepage preview and `/` are unchanged. Every page is `noindex, nofollow`. This is a technical implementation for design review, not final owner publication approval. Dance & Tap, Modeling, Events & Press and Services & Booking are not started.

| Page                | Route        | Staging URL                                       | Figma desktop / mobile |
| ------------------- | ------------ | ------------------------------------------------- | ---------------------- |
| TwinWay Podcast     | `/podcasts/` | <https://no1owns.github.io/itstrue-web/podcasts/> | `346:156` / `533:1303` |
| It's True / Fashion | `/shop/`     | <https://no1owns.github.io/itstrue-web/shop/>     | `350:465` / `533:1198` |
| Acting              | `/acting/`   | <https://no1owns.github.io/itstrue-web/acting/>   | `346:210` / `533:1368` |

## Moneytakers: exclusive-music placeholder removed

The "Website exclusives / Pending" panel is gone from every build (staging, development, production): no message, empty state or reserved space. The `ExclusiveTracks` component, its styles and the empty `exclusiveTracks` data were deleted rather than left unused (they are in git history before the removal commit if wanted). `check:interior` now fails if "exclusive", "pending", "coming soon" or "placeholder" copy appears on any interior page. Exclusive tracks and a player are a future phase, once approved audio, titles, artwork, credits and release information exist.

## Components: reused and new

**Reused unchanged:** `SiteLayout`, header and mobile menu, footer, `Img`, `Icon`, `Button` (with `external`), tokens, `.wrap` / `.eyebrow` / `.display` / `.sec` / `.reveal`, `ProfileCard`, `CtaBand`, `.flow` print-texture background, `tlink` text links, the baked Twin Chino and Twin Casso portraits.

**Extended:** `CtaBand` gains the `center` variant (centred headline on the clouds texture, TwinWay), the `fashion` and `acting` page modifiers and an `action` label. `ProfileCard` gains `tag` and a `casting` variant. `Icon` gains `youtube` (Figma `508:3676`). Hero, collage, About and Moneytakers stages now size with `aspect-ratio` instead of `cqw` heights (the old rule left extra empty space under those heroes on screens wider than 1440 px).

**New, in `src/components/site/interior/`:**

| Component        | Used on                  | Figma source                                                                                                                                                                         |
| ---------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ArtHero`        | TwinWay, Fashion, Acting | Hero `405:547`, Fashion campaign hero `350:473`, Acting hero `346:218`; one copy-and-artwork layout (phone stack, tablet two columns, 1440 stage) with the artwork supplied per page |
| `ChannelCard`    | TwinWay                  | ITE / Web / Media / Official channel card `511:943`                                                                                                                                  |
| `CollectionTabs` | Fashion                  | Collection tabs of the filter toolbar `365:494`, mobile `533:1212`                                                                                                                   |
| `LookFigure`     | Fashion                  | Look `350:493` and garment `350:528` figures                                                                                                                                         |
| `FaqList`        | Acting                   | ITE / Web / FAQ / Editorial answer row `511:896`                                                                                                                                     |

## Page notes

**TwinWay Podcast.** Hero illustration (`a1a31d59`, 1500 px) under the left scrim; "Watch. Follow. Connect." with two official channel cards (YouTube `@twinwaypodcast`, Instagram `twinway.podcast`, the owner-supplied links already on the homepage); centred "Join the conversation." CTA. No episodes, guests, dates, descriptions or players are shown, and no placeholder episode cards exist; a check fails the build if "episode" copy appears.

**It's True / Fashion.** The property is It's True, slogan Spend Dat Bread. Hero cut-out on the studio backdrop with the bread mark and the two light streaks (desktop only), the men's collection photo, six looks and six garment details, then a quote-request CTA. The looks and details are crops of the Figma lookbook sheets (IMG_9559, IMG_9558) at the Figma crop boxes (`tools/images/build.mjs`, source crops in the batch notes), shipped at native size (324 px wide; Figma enlarges them to 420 px as well). The Figma notes say "Clothing concept, not inventory": there are no products, prices, sizes, stock, cart, checkout or purchase actions, and a check fails the build on commerce copy. The lookbook is a plain list of figures (`LookFigure`) so real products can replace it later without rebuilding the page.

**Acting.** Presented as one of the twins' disciplines. Copy is exactly the Figma text: individual and duo casting inquiries, film, other screen projects and stage performance; the booking inquiry is the pathway. No credits, representation, awards or affiliations are claimed, and a check fails the build if such words appear. Casting profiles reuse `ProfileCard` and the baked Chino and Casso portraits (the Figma shader parameters on `330:19` are the same as About's). "Casting inquiries" and the CTA go to the booking pathway (the homepage quote-request section, an email) until the booking page exists.

## Routes and navigation

`src/data/site.ts` now switches `/podcasts/`, `/shop/` and `/acting/` on (links "live"); `FINAL_ROUTES` stays `false`. Live: About, Our Work (`/entertainment/`), Acting, Moneytakers, TwinWay Podcast, It's True. Still interim (homepage-preview sections, absolute paths): Dance & Tap (`#musical`), Modeling (`#work`), Events & Press (`#follow`), Book / Services & Contact (`#services`). Our Work cards now lead to the live pages for Music, Acting, Fashion and Podcast & Radio ("Explore"); Dance & Tap goes to the homepage `#musical` section; Modeling, Production & Engineering, Artist Development and Live Events & Hosting remain "Inquire". `check:interior` covers all six pages: every page links to every other live page from the header and footer, the Our Work dropdown opens by keyboard on an interior page, and the mobile menu routes About, Our Work, Moneytakers, TwinWay Podcast, It's True and Acting correctly. `/podcasts/[show]/...` and `/music/releases/...` (older placeholder pages) still build but nothing links to them; the check fails if anything does.

### Decisions recorded for later batches (not implemented now)

- **Our Work route:** accepted. `/our-work/` becomes the canonical URL at launch and `/entertainment/` is kept as a redirect to it. The route change, canonical tag and redirect are scheduled for the final integration phase; no competing page is added in this batch.
- **Booking (next batches):** initial launch uses a prefilled `mailto:` inquiry. The visitor completes the form, selects Send Inquiry and their email application opens with the details filled in; they send the message themselves. No form service, backend, database or API. The recipient is the address the design lead supplied in the Phase 5 brief (not repeated here because this repository is public); it will be one central configuration value so it can change later. The form must not show a success message or imply automatic delivery. FormSubmit or another backend is deferred until after launch. Revised Figma designs: desktop `606:1759`, mobile `606:1833`, to be built in the Services & Booking batch. Until then the existing booking destinations are kept.

## Deviations that need art-direction review

1. **Tablet specimens.** The hero tablet frames for these three pages could not be located by node id; the established pattern (copy left, artwork right, same proportions as About, Our Work and Moneytakers) was applied. Sections below the heroes at 768-1279 are not Figma-specified.
2. **TwinWay channel cards on mobile.** The mobile frame shows "Watch / YouTube" and "Follow / Instagram" as plain text; they are bordered link cards (as on desktop) so they read as links and are 44 px+ targets.
3. **Fashion toolbar.** The Category and Style / material dropdowns are not built (the Figma note says they are design-only). The three collection tabs are links to the sections they name ("All collections" and "Men" to the men's section, "Women" to the lookbook); "All collections" keeps the selected look. On phone they are three equal bordered links as in the frame.
4. **Fashion looks.** Look and garment names ("Noir fleece", "Burgundy lounge", ...) and the numbering are Figma's concept labels, not products. The crops are upscaled about 1.3x on desktop (as in Figma) because the source sheets are 1024 x 1536.
5. **Fashion hero streaks** are two blurred SVGs from Figma, shown on desktop only; the cut-out's alpha is stacked three times as in the frame (the Figma frame stacks the layer three times).
6. **Acting T.O.N.Y. poster.** The hero shows the supplied "T.O.N.Y. / Top of New York" poster three times on a night wall, unchanged, as in Figma (the layer is named "mockup concept, approval pending"). The page text says nothing about it. The poster itself carries a series name and credits text; what the project is and the twins' connection to it is not stated anywhere and needs the owner's confirmation before the poster is described or captioned further.
7. **Acting FAQ on phone.** Figma shows the questions and answers as plain paragraphs; they keep the gold rule rows of the desktop design with bold questions.
8. **Page texture.** The printed texture behind the TwinWay follow section and the Acting page appears from 768 px up; the mobile frames have none (as on Moneytakers).
9. **Booking links** on these pages use the existing pathway (homepage quote-request section, which is an email) because the booking page is not built.

## Validation

`npm run validate` passes: lint, Prettier, `astro check`, inventory, build, links, withdrawn media, favicons, interior pages (6 pages at 320, 375, 390, 768, 1024, 1279, 1280, 1440, 1920: no overflow, no console errors, one `h1`, alt text, no embeds or autoplay, rel on new-tab links, no pending or placeholder copy, no commerce copy on Fashion, no episode copy on TwinWay, no unverified-claim words on Acting, navigation and menus) and axe on 18 pages.

## Remaining content dependencies (batch 02)

| Item                                                                                                                                    | Needed from         |
| --------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| Verified TwinWay episodes, guests, dates and media (none shown); confirm the YouTube and Instagram handles                              | Owner               |
| Confirm the TwinWay hero illustration may carry the title text of the show as its only caption                                          | Design lead         |
| Fashion: whether the look and garment labels stay as concept labels; the plan for real products (platform, inventory, pricing)          | Owner / design lead |
| Fashion: what the "Request a quote" and "Explore the lookbook" actions should lead to once a store or lookbook page exists              | Design lead         |
| Acting: what the T.O.N.Y. poster represents and how it may be described; verified acting experience and credits, if any are to be shown | Owner               |
| Acting: casting contact details beyond the booking pathway                                                                              | Owner               |
| Booking recipient and form (decision recorded above), built in the Services & Booking batch                                             | Next batch          |
