# Export board reconciliation (2026-11-27)

The Figma export board (`580:2299`) holds **87 configured exports**: 50 numbered board originals, 14 crop variants and 23 identity exports. The 50 board originals were downloaded as the original uploaded bytes (not re-rendered), checked against the sizes printed on the board, and compared with the repository. Full per-file record: [asset-reconciliation.csv](asset-reconciliation.csv) (hash, size, alpha, repository match, homepage use, optimized files, notes).

## Results

| Check                                                        | Result                                                                                                                                                             |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Board originals downloaded and size-checked                  | 50 of 50. 47 match the size printed on the board; 3 board labels have width and height swapped (board 27, 45, 46: labelled 1080 × 1616, the files are 1616 × 1080) |
| Byte-identical to a file already in the repository           | 14 (board 3, 11, 13, 15, 17, 27, 28, 39, 45, 46, 47, 48, 49, 50)                                                                                                   |
| Visual match only (re-encoded or resized copy in repository) | 11 (for example board 7 is a higher-resolution, transparent version of the Moneytakers logo already used)                                                          |
| No repository counterpart                                    | 25 (new to the repository)                                                                                                                                         |
| With real transparency                                       | 4 (board 1, 7, 26, 40). None of the 107 repository images has alpha                                                                                                |
| Flagged                                                      | board 47 (withdrawn), see below                                                                                                                                    |

The three mismatching labels (board 27, 45, 46) are marked `DIMENSION MISMATCH` in the CSV. The files are correct; the board text needs fixing.

### Flag: board 47 is a withdrawn photograph

Board original 47 (`03781314`, 1536 × 1024) is byte-identical to `public/photos/113567A6-D519-4172-B6FD-682AD4781B0C.jpeg`, the image withdrawn by the design lead. It is not used on the homepage and is not in any website export.

On 2026-11-27 it was removed from the active Modeling design in Figma, and the same day from every other layout, component and the production board (below): node `533:1564` (mobile, "Modeling / Beyond the frame") and the nested fill `I362:580;361:673;341:9` (desktop, "Modeling service / swap with selected streetwear or formalwear") now show a solid placeholder labelled "PLACEHOLDER, Modeling photograph to be selected" (label nodes `585:1644` and `585:1645`). The tablet Modeling frame has no copy of it. **Events & Press, source components, clothing crops, review boards and the production board** were swept on every page by image hash (SHA-1 of the file, which is Figma's image hash) and by layer name. The photograph and its filename are gone from: the source component `341:8` (fill `341:9`, which feeds the instances), the Events section component (`511:1442`), Events & Press desktop (`I511:1624;511:1442`) and mobile (`533:1844`), the "Partner jacket" clothing crops (`341:11`, `341:13`), the archive layout (`507:1050`), the photo review board (`463:91` to `463:94`), and production board entry 47 (`580:2497`, export setting removed). The `IMG_9399` review thumbnail (`463:381`, a 360 × 480 copy with its own hash) is replaced too. A final sweep of all 15 pages finds no remaining reference. Each now shows a labelled placeholder (or, on the board, "WITHDRAWN, not for export"). The Events caption "Radio setting / image credit and context pending." still describes the removed photograph and needs new copy when a replacement is chosen.

### Identity exports (23)

| Group              | Files                                                                                                                       | Source nodes                                                                                                                                            | Status                                                                                  |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Parent logo vector | `parent-logo-wide`, `-square`, `-stacked` (`.svg`)                                                                          | `321:4`, `321:40`, `321:76`                                                                                                                             | Not used: 2–3 MB traces with a baked white background                                   |
| Parent logo raster | `parent-logo-wide-raster.png` (used), `-square`, `-stacked`                                                                 | `302:73`, `302:75`, `302:77`                                                                                                                            | Review artwork, black ground, blended with `screen`; master and rights pending          |
| Fashion emblem     | `fashion-bread-emblem.png` (plus raw bread layers)                                                                          | `344:77`                                                                                                                                                | Not on the homepage                                                                     |
| Brush strokes      | `brush-ivory.svg`, `brush-gold.svg`                                                                                         | `329:529`, `329:532`                                                                                                                                    | Not on the homepage                                                                     |
| Icons (SVG)        | arrow, Instagram, TikTok, YouTube, menu, close, play, pause, external arrow, plus, check, tap shoe, film clapper, handshake | `508:3389`, `508:3668`, `508:3672`, `508:3676`, `107:126`, `107:119`, `107:91`, `107:98`, `107:112`, `107:133`, `107:140`, `186:10`, `186:22`, `186:34` | Arrow, Instagram, TikTok, chevron and close are drawn in `currentColor` in `Icon.astro` |

The 14 crop variants (nodes `526:433`, `533:1229`–`533:1260`, `574:1642`) are interior-page crops of board originals and are exported when those pages are built.

## Homepage images as shipped

Optimized with `tools/images/build.mjs` (sharp, WebP, widths never larger than the source, quality noted in the script). All are in `public/images/site/`, 1.1 MB in total, 0 failed requests.

| Use                       | Source                                           | Files                                                                 | Largest | Alpha             |
| ------------------------- | ------------------------------------------------ | --------------------------------------------------------------------- | ------- | ----------------- |
| Hero portrait (ALP05149)  | board 1 (`bb490f04`), 1264 × 848                 | `hero-portrait-640/960/1264.webp`                                     | 73 KB   | yes               |
| Hero smoke                | baked from the Figma shader (`tools/hero-smoke`) | `hero-smoke-desktop-1440/2880.webp`, `hero-smoke-mobile-390/780.webp` | 22 KB   | no                |
| About portrait (ALP05122) | board 15 (`0248dd00`), 1616 × 1080               | `about-portrait-640/960/1280.webp`                                    | 47 KB   | no                |
| TwinWay artwork           | board 9 (`a1a31d59`), 1500 × 761                 | `podcast-artwork-640/960/1280.webp`                                   | 82 KB   | no                |
| Fashion styling           | `public/images/home/pk_sdb-9538.jpg`, 1400 × 933 | `fashion-styling-640/960/1280.webp`                                   | 93 KB   | no                |
| Fashion jogger edit       | `public/images/home/pk_sdb-9550.jpg`, 1400 × 933 | `fashion-joggers-640/960/1280.webp`                                   | 67 KB   | no                |
| Closing CTA texture       | board 2 (`1f3b72de`), 1254 × 1254                | `cta-texture-640/960/1254.webp`                                       | 15 KB   | no                |
| Moneytakers mark          | board 7 (`8982ee63`), 1122 × 1402                | `moneytakers-mark-480/960.webp`                                       | 141 KB  | yes               |
| Parent logo (wide)        | `302:73` raster export, 1250 × 398               | `logo-wide-640.webp`                                                  | 28 KB   | no (black ground) |

The two fashion images were not on the export board; they are the same pixels as the existing `pk_sdb-9538.jpg` and `pk_sdb-9550.jpg` (verified identical). The earlier handoff noted that the provenance of `9538` is unconfirmed.

### Rights and publication approval

On 2026-11-27 the design lead confirmed that all selected website media have their usage rights verified and cleared, and confirmed the selected imagery, fashion concepts and owner publication approval. This covers the TwinWay Podcast illustration and imagery, the Moneytakers logo and selected artwork, the closing CTA texture, the selected homepage and interior photography, the fashion photography, garment concepts and editorial graphics, and the selected icons, graphic elements and other website visuals. The confirmation is the design lead's; it was not independently verified by Claude Code. The artwork's original appearance and any established attribution requirements are preserved.

There are **no outstanding media-rights or publication-approval dependencies**, and neither is a blocker for implementing the approved page layouts. The earlier 2026-10-31 confirmation is superseded.

**Exceptions, still excluded:** the two withdrawn photographs, `113567A6-D519-4172-B6FD-682AD4781B0C.jpeg` (board original 47) and `IMG_9399.jpeg`. These approvals do not reinstate them, and their presence in the repository is not authorization to reuse them. `scripts/check-withdrawn.mjs` (part of `npm run validate` and CI) fails the build if either photograph, by hash or by name, is referenced by source, content, styles, scripts or built pages, or appears anywhere but its two legacy paths in `public/photos` (which are never published).

Separate from media rights: facts and operations the owner still has to confirm (event details, public address, booking contacts and routing, social and streaming links), listed in [homepage-implementation.md](homepage-implementation.md) and [../open-items.md](../open-items.md). They do not block the layouts.

## How to rebuild the images

```bash
SOURCE_DIR=/path/to/exports node tools/images/build.mjs
```

`SOURCE_DIR` must hold the originals under the names used in the script. The smoke texture is regenerated with `tools/hero-smoke/bake.cjs` (see [homepage-implementation.md](homepage-implementation.md)).

## Interior images as shipped (batch 01)

Built with `tools/images/build.mjs` (same rules as above). All in `public/images/site/`. The CSV's `homepage_use` and `optimized_files` columns now record these. Hashes are SHA-1 of the Figma-served file.

| Use                                                     | Source (hash8)                                                                                                | Files                                                                                 |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| About hero portrait (ALP05153)                          | board 3 (`448a25d6`), 1616 × 1080                                                                             | `about-hero-640/960/1280/1616.webp`                                                   |
| Twin Chino (AR505079, Color adjust baked)               | Figma-served `fa704913` (1080 × 1616), shader baked with `tools/color-adjust`                                 | `twin-chino-480/640/1080.webp`                                                        |
| Twin Casso (ALP05118)                                   | `3673f473`, EXIF orientation applied                                                                          | `twin-casso-480/640/1080.webp`                                                        |
| About closing CTA photo (ALP05128)                      | `5ad65ac0`                                                                                                    | `cta-photo-duo-640/960/1280.webp`                                                     |
| Film-burn CTA texture                                   | board 4 (`c2c4f0fb`)                                                                                          | `cta-film-640/960/1254.webp`                                                          |
| Our Work collage: dance, red carpet, radio, video still | `8b11b041`, `52e88e04`, `32e74bc2`, `cf0afbf3`                                                                | `ow-dance-455/910`, `ow-redcarpet-540`, `ow-radio-404`, `poster-money-takers-455/910` |
| Our Work anchor portrait and CTA photo                  | `0248dd00` (already shipped as `about-portrait`)                                                              | `about-portrait-640/960/1280.webp`                                                    |
| Moneytakers hero background                             | board 6 (`b108e8b5`), 1672 × 941                                                                              | `mt-hero-960/1672.webp`                                                               |
| Printed texture (page, hero layer, CTA)                 | board 5 (`311175b8`)                                                                                          | `mt-print-960.webp`                                                                   |
| Moneytakers artist portrait (B&W)                       | `4528886d`                                                                                                    | `mt-artists-640/960/1280.webp`                                                        |
| Nine cover artworks                                     | `20a85460` `b58e91a0` `0cbc9e1c` `7d268ee0` `758e824a` `ea7bdf28` `3c55445b` `38543bb9` `3fe3cb77`, 632 × 632 | `cover-*-340/632.webp`                                                                |
| Video poster S.H.I.T.                                   | board 49 (`a6845943`), 568 × 320                                                                              | `poster-shit-568.webp`                                                                |
| Moneytakers mark                                        | board 7, already shipped                                                                                      | `moneytakers-mark-480/960.webp`                                                       |

The covers are the artwork exactly as shown in Figma; ownership classifications (owned, licensed, third-party) are not recorded here and were not invented. Cover `ea7bdf28` (Patwah) and the Chino portrait are not on the 50-item board; they were downloaded from the Figma frames. The two withdrawn photographs are not used (the guard passes).

## Interior images, batch 02

Same pipeline (`tools/images/build.mjs`), all in `public/images/site/`.

| Use                                        | Source                                                                  | Files                                          |
| ------------------------------------------ | ----------------------------------------------------------------------- | ---------------------------------------------- |
| TwinWay hero illustration                  | board 9 (`a1a31d59`), 1500 x 761, already on the homepage               | `twinway-hero-640/960/1280/1500.webp`          |
| Fashion studio backdrop                    | Figma-served `2fc36b42` (1024 x 683)                                    | `fashion-backdrop-640/1024.webp`               |
| Fashion hero cut-out (IMG_9528)            | `38c905f1` (1536 x 1024, alpha stacked three times as in Figma)         | `fashion-cutout-768/1536.webp`                 |
| Fashion bread mark                         | Figma-served `4243ed85` (153 x 120, alpha)                              | `fashion-bread-153.webp`                       |
| Fashion streaks (2)                        | Figma SVGs `477:678`, `477:679`                                         | `fashion-streak-1.svg`, `fashion-streak-2.svg` |
| Fashion men's concept photo                | `887c066f` (1536 x 1024)                                                | `fashion-men-640/960/1280.webp`                |
| Fashion six looks                          | crops of the lookbook sheet `4cbb5da1` (1024 x 1536, IMG_9559)          | `look-01..06-324.webp`                         |
| Fashion six garment details                | crops of the details sheet `eecb912d` (1024 x 1536, IMG_9558)           | `detail-01..06-324.webp`                       |
| Acting night wall                          | Figma-served `8732542c` (1024 x 576; the original `e4d54f22` is warmer) | `acting-wall-640/1024.webp`                    |
| Acting T.O.N.Y. poster (shown unchanged)   | board 48 (`02045e09`), 767 x 1181                                       | `acting-poster-404.webp`                       |
| Printed texture, Chino and Casso portraits | already shipped (`mt-print-960`, `twin-chino`, `twin-casso`)            | no new files                                   |

The look and detail crops use the Figma crop boxes (percentages on each tile) applied to the sheets at native resolution. Rights are the design lead's 2026-11-27 clearance; the two withdrawn photographs are not used and the guard passes.

## Phase 6 images (2026-11-28)

| Use                                    | Source                                                                                                 | Files                                                                                        |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| Fashion looks and details (re-cut)     | the same two sheets, cropped to the exact image panels (no paper-coloured edge)                        | `look-01..06-324.webp`, `detail-01..06-324.webp`                                             |
| Dance & Tap hero (AI concept image)    | board 12 (`07beeace`), 1672 x 941                                                                      | `dance-hero-640/960/1280/1672.webp`                                                          |
| Modeling portraits ALP05095, ALP05112  | boards 45, 46 (`48fc63b5`, `4df626ae`), 1616 x 1080 (EXIF orientation applied)                         | `model-05095-480/640.webp`, `model-05112-480/640.webp`                                       |
| Events hero mosaic (seven photographs) | repository originals IMG_4174, IMG_9787, IMG_6037, IMG_4990, IMG_5409, B8A19F3E…, IMG_5365 (1152 wide) | `ev-4174`, `ev-9787`, `ev-6037`, `ev-4990`, `ev-5409`, `ev-b8a1`, `ev-5365` (`-350`, `-700`) |
| Events "Upcoming" photograph           | board 48 (`907e1caf`), video poster IMG_0499, 910 x 512                                                | `ev-upcoming-455/910.webp`                                                                   |
| Events past appearance, street still   | board 49 (`26623f8d`), poster Captions_F498B9(1); cropped to 678 x 420 (letterbox bars and frame out)  | `ev-past-street-455/678.webp`                                                                |
| Events past appearance, DJ-booth photo | board 50 (`0301e2c9`), IMG_6805; cropped to 1330 x 823 (white bands out)                               | `ev-past-dj-455/910.webp`                                                                    |
| Events press section background        | Figma-served `ea3f1d79` (314 x 314, near-black vignette)                                               | `ev-press-tex-314.webp`                                                                      |
| Booking hero ("image 6")               | board 19 (`7de33722`), 1672 x 941                                                                      | `book-hero-640/960/1280/1672.webp`                                                           |
| Printed texture and closing CTA        | already shipped (`mt-print-960`, `cta-film`)                                                           | no new files                                                                                 |

The two withdrawn photographs are not used (`check:withdrawn` passes). Rights are the design lead's 2026-11-27 clearance. The CSV's `optimized_files` and `homepage_use` columns are updated for these rows. The Figma layer names on the Events past-appearance and Upcoming slots ("Official flyer", "Red carpet", "Fashion event") do not describe the pictures; see interior-implementation.md, Phase 6.

## Phase 7 images (2026-11-28)

| Use                                                | Source                                                                                                            | Files                          |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| Modeling "Beyond the frame" (IMG_9555 outdoor duo) | board 41 (`887c066f`), 1536 x 1024; the file's SHA-1 equals the hash recorded in Figma 320:36                     | `model-beyond-668/1336.webp`   |
| Events "Media resources" (ALP05153 studio duo)     | board 3 (`448a25d6`), 1616 x 1080, byte-identical to `public/photos/ALP05153.jpeg`; same file as the About hero   | `ev-press-photo-660/1320.webp` |
| Social sharing image (Open Graph / Twitter)        | ALP05153 cropped to 1200 x 630 (top-aligned)                                                                      | `og-default.jpg`               |
| Removed                                            | the Events "Upcoming" photograph (`907e1caf`, video poster IMG_0499) left the page with the Listening Party block | `ev-upcoming-*` deleted        |

Both selected photographs are the design lead's Phase 7 choices; neither withdrawn photograph is used (`check:withdrawn` passes).

## Logo exports, singular wordmark (2026-12-11)

| Use                                       | Source                                                                   | Files                                    |
| ----------------------------------------- | ------------------------------------------------------------------------ | ---------------------------------------- |
| Header and footer (wide)                  | Figma board `580:2705` (master `321:4`), rendered at 640 px, transparent | `public/images/brand/logo-wide-640.webp` |
| Square lockup                             | board `580:2744` (master `321:40`), 512 px                               | `logo-square-512.webp`                   |
| Stacked lockup                            | board `580:2783` (master `321:76`), 512 px                               | `logo-stacked-512.webp`                  |
| Superseded plural exports (not published) | the previous files of the same names                                     | `archive/brand-logo-plural-2026-11/`     |

Pipeline unchanged: `tools/logos/render.cjs` (SVG to transparent PNG, with the board background rectangles removed) then `tools/logos/build.mjs`.

## December 19 event media (2026-12-11)

| Use                                                                                                      | Source (archived, unmodified)                                 | Files                                                                                                                                                                                                                                                       |
| -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Primary event flyer on `/events/`                                                                        | `archive/event-2026-12-19/originals/IMG_0731.webp` (1536x569) | `public/images/site/ev-flyer-640.webp`, `-960.webp`, `-1536.webp`                                                                                                                                                                                           |
| Events social sharing image (1200 x 630) and second flyer (`ev-flyer-secondary.webp`, shown on the page) | `archive/event-2026-12-19/originals/IMG_0730.webp` (1536x768) | `public/images/site/og-events.jpg`                                                                                                                                                                                                                          |
| Guest flyers IMG_0677 / 0678 / 0682                                                                      | `archive/event-2026-12-19/originals/`                         | `public/images/site/ev-guest-dj-duke.webp`, `ev-guest-theo.webp` (generated at build by `scripts/prepare-event-guest-flyers.mjs`, pixel-patched; defects noted 2026-12-13) and `ev-guest-misty.webp` (copied unchanged; prints no company name). Published. |
| Promo video IMG_0683                                                                                     | `archive/event-2026-12-19/promo-videos/IMG_0683.mp4` (7.3 MB) | `public/videos/ev-promo-0683-web.mp4` (544 KB), `ev-promo-0683-poster.jpg`, `ev-promo-0683-captions.vtt`                                                                                                                                                    |
| Promo videos IMG_0679 / 0680 / 0681                                                                      | `archive/event-2026-12-19/promo-videos/`                      | Not published (plural spelling)                                                                                                                                                                                                                             |
