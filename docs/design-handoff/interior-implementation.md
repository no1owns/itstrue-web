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

## Phase 6: Fashion corrections, Moneytakers video links and the final four pages (2026-11-28)

### 1. Fashion lookbook image strips (fixed)

**Cause.** Image preprocessing, not CSS. The crop boxes taken from Figma were larger than the image cells on the two source sheets, so the exported tiles carried a strip of the sheet's paper background on one or more edges (looks 02, 03, 05, 06 were the visible cases). Nothing in the CSS added colour: the images render edge to edge in their frames.

**Fix.** The tiles are re-cut at the source (`tools/images/build.mjs`, inputs `look-0N` and `detail-0N`, 324 px wide) to the exact image panel, found from column and row uniformity profiles and confirmed on overlays, not by a colour threshold (the pavement in several looks is the same colour as the paper). Display aspect ratios are fixed in CSS to the new crops (look 324 / 583, tops 324 / 462, bottoms 324 / 650) so nothing stretches. No garment, face, hand or shoe is cropped. Result: 0 of 20 images have a paper-coloured edge. Before/after crops of looks 02, 03, 05 and 06 are in the review pack.

### 2. Moneytakers video cards

Both cards ("Money Takers" and "S.H.I.T." / Sugar Honey Iced Tea) are built to open a direct video URL in a new tab (`rel="noopener noreferrer"`, no embed, no autoplay, poster, play badge and hover unchanged). `src/data/interior.ts` has `href` and `where` per video. **No direct URL could be verified**: YouTube is unreachable from the build environment, web search returned no result for either title, and no video URL exists in the Figma file, the repository or the brief. Nothing was invented. Until the owner supplies the two URLs, each card opens the Moneytakers channel's videos page and its accessible name says so ("Browse … and more on the Moneytakers YouTube channel"); when a URL is set the name becomes "Watch … on YouTube". The KSAL Empire Channel 2 question (whether either video lives on that channel) is also open. **Owner action:** send the two URLs and the platform for each, then set `href` and `where` in `src/data/interior.ts` (two lines each).

### 3. New pages

| Page               | Route        | Figma (desktop / mobile)                     | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------------------ | ------------ | -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dance & Tap        | `/dance/`    | 346:265 / 533:1446                           | Hero is the design lead's AI-generated concept image (alt text says so); the tap still is the supplied stage footage, captioned as such; the planned Trap Tap Twins production reuses the homepage Musical component (owner-supplied, unverified details).                                                                                                                                                                                                                                                  |
| Modeling           | `/modeling/` | 350:565 / 533:1531                           | Individual portraits, duo fashion photograph and the gold signature band. The photograph beside "Beyond the frame" has no selected replacement: one labelled placeholder stands in. Neither withdrawn photograph (`113567A6…`, `IMG_9399`) is used; the withdrawn-media guard passes. Casting and modeling inquiries go to `/book/?type=modeling`.                                                                                                                                                          |
| Events & Press     | `/events/`   | 350:623 / 533:1785                           | Tilted photo-mosaic hero; one **proposed, unconfirmed** date (Moneytakers Listening Party, 28 Nov 2026) labelled as such; the planned Trap Tap Twins production; **past appearances** (photographs only, kept separate from upcoming events); a press inquiry pathway. No ticket link, venue, flyer, press coverage or event description was invented. The outdated caption "Radio setting / image credit and context pending." is removed with the withdrawn photograph; a labelled placeholder stands in. |
| Services & Booking | `/book/`     | 347:362 / 533:1702, form 606:1759 / 606:1833 | Hero, three service pathways and the refined inquiry form. See section 4.                                                                                                                                                                                                                                                                                                                                                                                                                                   |

The hero photograph on Events & Press and the two past-appearance photographs are the design's own selections; the layer names in Figma ("Official flyer", "Red carpet", "Fashion event") do not match what the pictures show (a video still, a street still and a DJ-booth photograph), so the page describes what is visible and calls none of them a flyer or an event. The two past-appearance sources carry borders that are not part of the photograph (letterbox bars and a dark frame; white bands); they are cropped out in the image build, not hidden in CSS.

### 4. Booking inquiry workflow

- **No backend, database, CRM or form account.** "Send inquiry" validates, then opens the visitor's email app with a prefilled message. `scripts/check-booking.mjs` fails if the page makes any network submission.
- **Recipient.** One configuration value, `bookingRecipient` in `src/data/booking.ts` (set from the Phase 6 brief; not repeated in these docs because the repository is public). The public business contact in `src/data/home.ts` (phones, `Itstrueentertaiment@gmail.com`, spelled as supplied) is separate and is what the page lists under "Direct contact" and in the footer.
- **Required:** Name, Email (format checked), Inquiry type, Project details, and the contact-consent checkbox from the Figma design. **Optional:** Organization, Phone, Event / project date, Location, Estimated budget.
- **On a valid submit** the subject (`Booking inquiry: <type> (<name>)`) and body (labelled fields, project details, the consent line, "This is an inquiry, not a confirmed booking") are percent-encoded with CRLF line breaks and handed to the email app. The panel under the form says the email app should open and that **nothing has been sent until the visitor presses Send there**. There is **no success message** (the "Success / Sent" and "Error" specimens in the Figma review frame are intentionally not built).
- **Fallbacks.** A "reopen the email" link, a copy button and a read-only copy of the full text, and the recipient address as a direct email link. Messages that would exceed a safe link length (1,900 characters) are shortened in the link, flagged on screen, and the full text is available to copy.
- **Accessibility.** Labels on every field, `aria-required`, `aria-invalid` with linked error text, focus moves to the first invalid field, the status region is an alert for errors and a status otherwise, 44 px targets, visible focus. Without JavaScript the page shows the direct email address.
- `?type=` preselects the inquiry type (`performance`, `hosting`, `acting`, `modeling`, `partnership`, `production`, `podcast`, `press`, `other`); unknown values are ignored.
- Removed: the old third-party form component, its inquiry list and the `PUBLIC_FORM_ENDPOINT` variable. A managed backend, if wanted, is a post-launch decision.

### 5. Navigation and redirects (final route map)

`FINAL_ROUTES` stays `false`; instead every one of the ten pages is switched on individually in `src/data/site.ts`, so the global flag is no longer needed for any current link. The complete map passes `check:interior`.

| Route                                                                                                                 | Status                                                                                                                |
| --------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `/about/`, `/our-work/`, `/acting/`, `/dance/`, `/modeling/`, `/music/`, `/podcasts/`, `/shop/`, `/events/`, `/book/` | Live (header, mobile menu, footer, Our Work cards, booking CTAs)                                                      |
| `/entertainment/`                                                                                                     | Redirects to `/our-work/` (`/our-work/` is canonical)                                                                 |
| `/contact/`                                                                                                           | Redirects to `/book/`                                                                                                 |
| `/events/<slug>/`, `/music/releases/<slug>/`, `/podcasts/<show>/`, `/podcasts/<show>/<episode>/`                      | Older placeholder pages; redirect to `/events/`, `/music/`, `/podcasts/`, `/podcasts/`                                |
| `/epk/`                                                                                                               | Older press-kit page, untouched and not linked from the new site (press materials are "pending review" on `/events/`) |
| `/`                                                                                                                   | Unchanged (not replaced); the new homepage is still `/home-preview/`                                                  |

Redirects are static meta-refresh pages that carry the base path (`/itstrue-web/…` on staging). Booking links carry `?type=` where the page implies one (Dance → `performance`, Modeling → `modeling`, Acting → `acting`, Events press button → `press`, Our Work "Live Events & Hosting" → `hosting`, "Production & Engineering" and "Artist Development" → `production`). "Follow for updates" and "All channels" still go to the Follow section of the homepage preview, the only place the channels are listed. If real release, show, episode or event pages are added later, replace the matching redirect page with the real template.

### 6. Components

Reused unchanged: `SiteLayout`, `SiteHeader`, `SiteFooter`, `ArtHero` (Events, Booking), `Musical`, `Img`, `Button`, `Icon`, `.tiled` / `.flow` texture wrappers, `.reveal`. Extended: `CtaBand` and `GoldBand` take an optional `href`; `CtaBand` gains the `events` and `booking` page modifiers; `VideoCard` takes `direct` and `where`. Added: `BookingForm` (form, validation, mailto), `src/lib/booking-mailto.ts` (pure encoding and validation helpers), `src/data/booking.ts` (recipient, inquiry types, pathways), the `bookingHref(type)` helper in `site.ts`, the image build's `extract` option, and the CSS blocks for the mosaic (`.mosaic*`), upcoming / past / press sections, the service pathways and the form (`.bsvc*`, `.binq*`, `.bform*`, `.bfield*`, `.bstatus*`).

### 7. Deviations that need art-direction review

1. **Booking page form layout.** The page follows the refined form frames (606:1759 / 606:1833), not the earlier form in 347:362 / 533:1702: Name, Email, Organization, Phone, Inquiry type, Date, Location, Budget, Project details, consent. The review-note text ("Keep public business contact information separate…") and the Success / Error specimens are not page content and are not built. "Direct contact" lists the public phones and email as in the original frame.
2. **Booking hero scrim.** A left-to-right dark gradient sits over the studio photograph at 1280+ so the supporting line stays legible where it crosses the standing figure (Figma shows it unscrimmed).
3. **Booking hero image.** Its provenance (photograph or AI-generated) is not stated in Figma ("image 6"); the alt text describes it neutrally. Confirm before it is captioned.
4. **Press inquiries button** on mobile is plain text in the Figma frame; it is the standard gold button, as on desktop.
5. **Events upcoming notice** is vertically centred beside the photograph (Figma top-aligns it inside a fixed-ratio box); about 7 px difference at 1440.
6. **Tablet (768 to 1279)** for the four new pages is not Figma-specified: the established pattern applies (copy left, artwork right; Events mosaic becomes one large photo over a two-column grid; Booking form fields in two columns from 768).
7. **Reveal wrappers.** Buttons are not placed inside `.reveal` containers (they sat at 0.7 opacity until scrolled into view, which failed contrast scans).
8. **Proposed event date.** "28 Nov 2026 / Proposed date" is the date in the Figma design and is today's date at the time of this build. It is labelled proposed and "pending confirmation"; the owner should confirm or replace it before launch.

### 8. Validation

`npm run validate` passes (exit 0): lint, Prettier, `astro check`, inventory, build, links, withdrawn media, favicons, **interior pages** (10 pages at 320, 375, 390, 768, 1024, 1279, 1280, 1440, 1920: no horizontal overflow, no console errors, one `h1`, alt text, no embeds or autoplay, rel on new-tab links, no pending or placeholder copy other than the labelled photo placeholders and "pending confirmation" notes on Events, no invented ticketing or press claims on Events, no success message on Booking; every page links to every other; booking links carry a valid `?type=`; dropdown and mobile-menu behaviour; seven redirects), **booking** (new `check:booking`: empty and invalid submit, focus, encoded `mailto:` to the configured recipient with subject and body checked, long-message shortening, `?type=` preselection, public contact separate from the recipient, 390 px single column, no network submission, no console errors) and axe on 14 pages × 2 widths × light and dark.

### 9. Remaining content dependencies (Phase 6)

| Item                                                                                                                         | Needed from         |
| ---------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| Direct URLs (and platform) for the "Money Takers" and "S.H.I.T." videos; whether KSAL Empire Channel 2 hosts either          | Owner               |
| Confirm or replace the proposed 28 Nov 2026 Moneytakers Listening Party date; venue, flyer and ticket information when known | Owner               |
| Photograph for the Modeling "Beyond the frame" panel and the Events press panel (both are labelled placeholders)             | Design lead         |
| What the three Events photographs and the booking hero image are, for credit and captions if wanted                          | Owner / design lead |
| Approved bios, photography and press materials for the press kit; press contact if different from booking                    | Owner               |
| Confirm the booking recipient is final; it can be changed in one place (`src/data/booking.ts`)                               | Design lead         |
| Whether a managed form backend is wanted after launch                                                                        | Design lead         |
| Where "Follow for updates" should lead once a dedicated channels page exists                                                 | Design lead         |

## Phase 7: photography updates and launch readiness (2026-11-28)

Supersedes the Phase 6 notes on the Modeling and Events placeholders and on the proposed event date. The launch plan, blockers and rollback are in [../launch-readiness.md](../launch-readiness.md).

### 1. Replacement photographs

| Page     | Section            | Source (Figma)                                                                                                                                          | Result                                                                                                                                                                                                                                                          |
| -------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modeling | "Beyond the frame" | IMG_9555 outdoor duo, master 320:36 / layer 320:37, hash `887c066f33fc…` (verified: SHA-1 of the file used equals the hash), layouts 356:497 / 533:1564 | Original 1536 x 1024 file, `model-beyond-668/1336.webp`, 668 x 420 panel on desktop and 350 x 221 on phone with the design's 1 px `#5b554b` border, cover crop (both twins fully visible). Text, spacing and button unchanged. Placeholder label removed.       |
| Events   | "Media resources"  | ALP05153 studio duo portrait, master 320:28 / layer 320:29, hash `448a25d6953e…` (verified), layouts 511:1436 / 511:1442 / 533:1844                     | Original 1616 x 1080 file, `ev-press-photo-660/1320.webp`, 660 x 440 panel with the same border; caption "Twin Chino and Twin Casso / Studio portrait" in Space Mono 13. The radio-setting caption and placeholder label are gone. Press panel and button kept. |

The other Modeling and Events photographs are unchanged. The withdrawn-media guard passes. `check:interior` now fails if either page shows "placeholder", "to be selected" or the old radio caption, or if the new caption is missing.

### 2. Events: unconfirmed date removed

The "28 Nov 2026 / Proposed date" Moneytakers Listening Party block (and its photograph) is removed from the page, with no substitute date and no invented event. The page now reads: hero, the planned Trap Tap Twins production (marked "Planned", with "to be announced" for venue and auditions), past appearances (photographs only), media resources, closing CTA, with no visual gap. Historical appearances stay separate from the planned production. `check:interior` fails if "28 Nov", a 2026 date or "listening party" reappears. A verified upcoming event can be added later as a new block (date, venue and status all required).

### 3. Placeholder and internal-note sweep

Every page's rendered text, alt text and screen-reader-only text was dumped and read. Changed:

| Was                                                                                  | Now                                                                                                        | Page            |
| ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- | --------------- |
| "Press kit / review pending"; "Approved … materials will be available after review." | "Press requests"; "Send interview, media and press requests through our inquiry form and we'll follow up." | Events          |
| "Tap performance / Actual stage footage" (a design note)                             | "Tap performance"                                                                                          | Dance & Tap     |
| "… final garment details and availability to be confirmed"                           | "… Collection concepts in development." (no availability implied)                                          | Fashion         |
| `<title>` suffix "(new design review)"                                               | removed                                                                                                    | Homepage review |
| alt "still from supplied footage"                                                    | "still from a video"                                                                                       | Events          |

Kept deliberately (real content, labelled honestly): "Planned" status and "to be announced" fields on the Trap Tap Twins production (owner-supplied; confirmation listed in launch-readiness), "Concept imagery. Collection in development." on Fashion, and the AI-generated disclosure in the Dance hero alt text. No page shows inventory, price, cart or availability language (`check:interior` guards Fashion), invented dates or credits, or a link to an unfinished or deprecated page.

### 4. Moneytakers video links

Still unresolved. Two more searches (Phase 7) for "Money Takers" and "S.H.I.T." by Moneytakers returned only unrelated artists (a Princess Nokia track of the same name, among others) and no channel or video page for Twin Chino and Twin Casso; YouTube itself is unreachable from the build environment. Nothing was changed: both cards open the Moneytakers channel's videos page, labelled as a channel link, with no embed and no autoplay. Outstanding launch content: two direct URLs (and the platform) for `src/data/interior.ts`.

### 5. Site-wide visual QA

Method: per-page Figma comparisons were done as each page was built (earlier phases and Phase 6). This phase added whole-site checks:

- **Shared header and footer:** the header of all 11 pages (10 interior plus the homepage review) is pixel-identical at 390, 768, 1024 and 1440; footer content, spacing and links are identical (remaining pixel differences are sub-pixel anti-aliasing of the divider). One logo lockup, one favicon set, one nav component.
- **Images:** every image on every page loads at 390 and 1440 (no broken or empty images, no 4xx/5xx requests). Hero and press photographs are cropped from the originals; the two past-appearance sources had letterbox bars and white bands removed at the source.
- **Layout:** no horizontal overflow on any page at 320, 375, 390, 768, 1024, 1279, 1280, 1440 and 1920; one `h1` per page; no skipped heading levels.
- **Fixed in this phase:** compact desktop link heights (24 px) were below touch size on tablets; touch devices (`pointer: coarse`) now get 44 px targets for footer links, text links and release links at 768 and up (desktop with a mouse is unchanged). The mobile menu's entrance animation ran under reduced motion; it is now gated.
- No other visual defects were found; approved creative choices were not changed.

### 6. Navigation and redirect audit

`check:interior` (10 pages at 9 widths, plus the homepage review route) confirms: every header, mobile-menu and footer link resolves to its final route; every interior page links to every other; Our Work dropdown opens with Enter and closes with Escape on an interior page; the mobile menu opens and Escape closes it and routes About, Our Work, Moneytakers, TwinWay, It's True, Acting, Dance & Tap, Modeling, Events & Press and Services & Contact correctly; booking links carry only valid `?type=` values; no link goes to `/entertainment/`, `/contact/`, `/epk/` or an older placeholder page. `/our-work/` is canonical; `/entertainment/`, `/contact/` and the five older placeholder addresses redirect to their replacements, no destination is itself a redirect (no chains, no loops). `FINAL_ROUTES` is unchanged (`false`).

### 7. Booking form QA

`npm run check:booking` (also in CI): required-field and email validation, inquiry-type selection, consent, encoded subject and body to the configured recipient, `?type=` preselection, long-message handling, direct-email and copy fallbacks, no success message, no network request, and **new in Phase 7** a keyboard-only run (Tab order name, email, organization, phone, type, date, location, budget, details, consent, submit; visible focus ring on every control; arrow keys choose the type; Space ticks consent; Enter submits; focus moves to the status panel, or back to the first invalid field). 390 px layout is a single column with 44 px targets. The recipient remains the single value in `src/data/booking.ts`.

### 8. Accessibility, performance and SEO results

- **Accessibility:** axe (WCAG 2.2 AA plus best practice) on 14 pages at phone and desktop widths in light and dark: no violations. Keyboard, focus, touch-target and reduced-motion checks as above (`check:interior` now fails if anything is animating under `prefers-reduced-motion: reduce`). Alt text on every content image was reviewed in the text dump. Not done: screen-reader testing (see gaps).
- **Performance (Chromium, cold cache, 390 and 1440):** no JavaScript files are requested (the few scripts are small inline blocks); total transfer per page 222 to 776 KB at 390 and 282 KB to 1.03 MB at 1440 (Moneytakers is heaviest because of nine cover images); images are responsive WebP with width and height set; lazy loading below the hero; 8 to 26 requests per page; no failed requests. No page needed changes.
- **SEO and metadata (`npm run check:seo`, new):** pre-launch every page is `noindex, nofollow`, `robots.txt` disallows all, no sitemap. In a live build (`SITE_LIVE=true`): robots allows and names the sitemap; the sitemap lists exactly the ten public pages (plus the earlier homepage and `/epk/`, see blockers); the ten pages are indexable with a self-referencing canonical, unique titles under 70 characters, unique descriptions of 50 to 200 characters, Open Graph (title, description, URL, 1200 x 630 image) and Twitter card tags, `lang="en"`, favicon, Apple touch icon and manifest links; the manifest has the right start URL and icons; redirect stubs and the homepage review route stay `noindex`. Previously the new layout hard-coded `noindex`, which would have survived a launch; it now follows `SITE_LIVE`.
- **Gaps:** only Chromium could be tested (Firefox and WebKit downloads are blocked here). Not tested: Safari and iOS Safari (including the `mailto:` handoff), Firefox, real phones and tablets, VoiceOver, NVDA, TalkBack, throttled-network timing and a Lighthouse run on the live domain.

### 9. Remaining launch blockers

See [../launch-readiness.md](../launch-readiness.md), section 1 (homepage promotion, direct video URLs, factual confirmations, production-site redirect map, `/epk/` decision, browser and device QA, domain and DNS).

## Phase 8: homepage promotion and final integration (2026-11-28)

Supersedes every earlier reference in this file to `/home-preview/`, interim homepage-section links and `FINAL_ROUTES = false`. Launch state: [../launch-readiness.md](../launch-readiness.md); route map: [../routes-and-redirects.md](../routes-and-redirects.md).

### 1. Homepage promoted to `/`

- `src/pages/index.astro` is now the approved homepage (the same components, styles, content and assets that were served at `/home-preview/`; nothing was recreated). The root renders **pixel-identical** to the approved preview at 320, 375, 390, 768, 1024, 1279, 1280, 1440 and 1920 px (full-page screenshots compared before and after the change).
- `/home-preview/` is a redirect stub to `/` (noindex, canonical to the homepage). The earlier homepage, its `src/components/itstrue/` sections, `ItsTrueLayout` and `src/styles/itstrue/` are removed from the active build; they remain in Git history (last commit before the promotion: `949a0fc`). The 404 page now uses the site layout (noindex).
- `SiteLayout`'s default home link is `url('/')`; `src/data/site.ts` builds homepage-section links as `homeSection('#follow')` (formerly `previewSection`), which resolve to the root. No active navigation depends on `/home-preview/`; `check:interior` fails on any link to it.

### 2. Final routing

`FINAL_ROUTES = true`. All ten interior pages are reached by their final routes from the header, dropdowns, mobile menu, footer, Our Work cards and CTAs, and from the new homepage (verified by `check:interior`, which now also requires every page to link to the homepage and the homepage to link to every page). `/our-work/` is canonical and `/entertainment/` redirects. `/epk/` redirects to `/events/` and leaves the sitemap; verified press-kit source assets stay in the repository.

### 3. Figma synchronization

Reference frames re-read: Events desktop `350:623` (3,990 px tall; Listening Party section hidden), Events mobile `533:1785`, press component `511:1436`, Dance & Tap `346:265` / `533:1446`. The site matches: no Listening Party or proposed date, no review-pending copy, the press panel reads eyebrow "PRESS & MEDIA", "Media & press inquiries." and "For press materials, interviews and media requests, please get in touch." (updated from Phase 7's interim wording to the design's), the Dance caption is "Tap performance", and the Modeling and Events replacement photographs are in place. Shared components and photo masters were not touched.

### 4. Validation

`npm run validate` passes: lint, Prettier, `astro check`, inventory, build, links, withdrawn media, favicons, interior (11 pages at nine widths, 9 redirects), booking, SEO (11 pages, both launch states) and axe. See the launch-readiness QA section for gaps (Safari, Firefox, real devices, screen readers).

## Phase 9: singular company name, logo correction and the December 19 event (2026-12-11)

Builds on the owner's confirmation that the parent company is **It’s True Entertainment** (singular) and the direct GitHub edits of 2026-12-10 (active text, manifest, Events section and Eventbrite link). See [../owner-update-2026-12-10.md](../owner-update-2026-12-10.md).

- **Logo:** corrected in Figma (vector masters `321:4`, `321:40`, `321:76`; raster family `302:73/75/77` now shows the corrected vector artwork) and re-exported as `public/images/brand/logo-wide-640.webp`, `logo-square-512.webp`, `logo-stacked-512.webp` (transparent, 28 to 53 KB). Method: the traced wordmark's tagline letters were identified geometrically, the trailing S removed and the 13 remaining letters re-spaced to the original line length from their original shapes. Everything else in the lockup is pixel-identical to the previous export. Header and footer use the wide file; the favicon set is a microphone mark and was not touched. Originals are archived (`archive/brand-logo-plural-2026-11/` and Figma section `659:3070`).
- **Plural spelling in the build:** three public places had been missed (About hero sentence, Our Work hero eyebrow, the footer line of the booking email). Fixed; `check:interior` (page text, titles, descriptions, alt text, ARIA labels) and `check:booking` (email body) now fail on the plural spelling.
- **Events:** the December 19 section (text, facts, Eventbrite link opening in a new tab with `rel="noopener noreferrer"`, organizer contacts) and the removal of Past Appearances stay as committed by the owner update; the source assets for Past Appearances (`ev-past-street`, `ev-past-dj`, their Figma sources) are preserved. **Flyer imported:** IMG_0731 is shown as the primary flyer (`<Img name="ev-flyer">`, 640/960/1536 px WebP, descriptive text for assistive technology, plus a visible 44 px “View the flyer full size” link, because the small print on the flyer is hard to read on phones), and IMG_0730 is cropped to `og-events.jpg` (1200 x 630) as the page's social image. All event facts remain HTML. _(Superseded 2026-12-12 by the owner-side commits `0820497`, `5256454`, `3a5950d`: `IMG_0730` is also shown on the page as a second flyer, and the three guest flyers are published as a Featured guests gallery, two of them web-corrected copies; see owner-update-2026-12-10.md, including the 2026-12-13 verification corrections.)_ **Promo video:** `IMG_0683` (no company name on it; audio cleared by the design lead) is published at the end of the December 19 section as a native `<video controls preload="none">` with poster, a captions track (`ev-promo-0683-captions.vtt`, a single `[Music]` cue: the soundtrack is continuous music and I could not transcribe any sung lyrics, so supply a lyric caption file if it has them), a visible description and a download fallback link; no autoplay or loop. `check:interior` still forbids embeds and autoplay everywhere and now requires exactly this controlled, described video on `/events/` and none elsewhere. The other three clips (`IMG_0679`, `0680`, `0681`) print the plural spelling and stay unpublished. Originals: `archive/event-2026-12-19/`.
- **Figma:** Events desktop `350:623` and mobile `533:1785` carry the December 19 section and ticket CTA; Past Appearances is archived in place; company-name text corrected on all working pages (about 50 text layers, masters first so instances follow) and in component descriptions.
- **Validation:** `npm run format` then `npm run validate` pass (see launch-readiness for the check list).
