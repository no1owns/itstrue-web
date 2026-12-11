# Figma verification and confirmed specification (2026-11-27)

Source of truth: Figma file `bvX57yxJtz0jk28wVliaT5`. Read through the Figma connector after edit access was granted on 2026-11-27 (the earlier blocker recorded in [BASELINE.md](BASELINE.md) is resolved). Everything below was read from the file, not taken from the handoff text or the earlier homepage reference.

## 1. Page register

Every node ID in the handoff register resolves, with the sizes below (width × height in px). "Tablet hero" is the 768 px hero specimen for the page.

| Page               | Route (handoff)                   | Desktop 1440      | Mobile 390        | Tablet hero 768  |
| ------------------ | --------------------------------- | ----------------- | ----------------- | ---------------- |
| Home               | `/`                               | `508:3734` × 7506 | `526:429` × 9601  | none (adapted)   |
| About              | `/about/`                         | `344:98` × 3351   | `533:1005` × 4291 | `566:1903` × 481 |
| Moneytakers        | `/music/`                         | `350:382` × 4887  | `533:1080` × 5444 | `566:1918` × 438 |
| Fashion            | `/shop/` (lookbook only)          | `350:465` × 5279  | `533:1198` × 5257 | `566:1934` × 532 |
| TwinWay Podcast    | `/podcasts/`                      | `346:156` × 2171  | `533:1303` × 2890 | `566:1950` × 448 |
| Acting             | proposed `/acting/`               | `346:210` × 3476  | `533:1368` × 4864 | `566:1965` × 503 |
| Dance & Tap        | proposed `/dance/`                | `346:265` × 3022  | `533:1446` × 3847 | `566:1987` × 457 |
| Modeling           | proposed `/modeling/`             | `350:565` × 3553  | `533:1531` × 3815 | `566:2002` × 451 |
| Our Work           | `/entertainment/` or `/our-work/` | `347:281` × 2779  | `533:1604` × 4474 | `566:2022` × 484 |
| Services & Booking | `/book/`                          | `347:362` × 2614  | `533:1702` × 3808 | `566:2044` × 433 |
| Events & Press     | `/events/`                        | `350:623` × 4797  | `533:1785` × 5385 | `566:2059` × 569 |

Shared nodes read in full: navigation `320:112` (desktop) and `320:119` (mobile, as used in `526:430`), expanded mobile menu `324:448`, dropdowns `558:1571` and `558:1576`, footer `508:3681` (read through its instance `508:4010`) and `513:1489`, buttons `251:133` and `251:135`, booking CTA `361:562`, interaction states `575:110` and `575:190`, motion `575:318`. Not yet read, because they belong to interior pages: tablet specimens `566:2096`–`566:2310`, CTA masters `361:569`–`365:590` and `508:3659`.

Homepage section order and heights (px), desktop / mobile:

| Section                        | Desktop node | Height | Mobile node | Height |
| ------------------------------ | ------------ | ------ | ----------- | ------ |
| 01 Hero (with navigation)      | `508:3735`   | 860    | `526:430`   | 790    |
| 02 About                       | `508:3750`   | 728    | `526:442`   | 843    |
| 03 Our Work (nine disciplines) | `508:3761`   | 836    | `526:452`   | 1424   |
| 04 Moneytakers                 | `508:3833`   | 763    | `526:575`   | 860    |
| 05 TwinWay Podcast             | `508:3873`   | 596    | `526:617`   | 700    |
| 06 Fashion                     | `508:3890`   | 834    | `526:624`   | 842    |
| 07 Trap Tap Twins              | `508:3902`   | 790    | `526:633`   | 840    |
| 08 Services & Booking          | `508:3926`   | 609    | `526:654`   | 1012   |
| 09 Follow the Twins            | `508:3950`   | 602    | `526:685`   | 688    |
| 10 Closing CTA                 | `508:4003`   | 492    | `526:731`   | 358    |
| 11 Footer                      | `508:4010`   | 396    | `526:739`   | 1244   |

## 2. Design tokens

Variables read from the navigation, mobile menu and section nodes:

| Figma variable           | Value     | Use                                          | CSS custom property        |
| ------------------------ | --------- | -------------------------------------------- | -------------------------- |
| `ground`                 | `#101011` | page background, hero, alternate sections    | `--ground`                 |
| `surface`                | `#1c1c1e` | alternate sections, dropdowns, feature panel | `--surface`                |
| `ink-ivory`              | `#f4eee3` | text, headlines, secondary button border     | `--ink-ivory`              |
| `gold-primary`           | `#e2bb72` | primary button, eyebrows, numbers, icons     | `--gold-primary`           |
| `on-gold`                | `#101011` | text on gold                                 | `--on-gold`                |
| `support-muted-proposal` | `#bdb8ae` | secondary text                               | `--support-muted-proposal` |
| `border-proposal`        | `#5b554b` | rules, tile and panel borders                | `--border-proposal`        |

Control states (interaction specification `575:110`), not variables: primary hover `#ebc47d`, primary pressed `#b08038`, focus ring `#f5ede3` (3 px), error `#ff736e`.

**Open:** the handoff lists a `raised` variable (`VariableID:250:5`). No node used by the homepage returns it, so it is not defined yet. Add it when the first interior page that uses it is built.

The old lime palette and the earlier reference tokens are not used by the new homepage. `src/styles/itstrue/tokens.css` still serves the existing homepage at `/`.

## 3. Typography

| Role                          | Family / weight           | Sizes (desktop → mobile), line height                                                                                                           |
| ----------------------------- | ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Navigation, buttons           | Anton Regular, uppercase  | nav links 16; button labels 20 (line 1.08); mobile header 16; mobile menu 24                                                                    |
| Hero headline                 | Abril Fatface Regular     | 83 / 0.94 → 58 / 0.91                                                                                                                           |
| Section headlines             | Abril Fatface Regular     | About 64, Our Work 104, Moneytakers 84, TwinWay 54, Fashion 104, Trap Tap 82, Services 62, Follow 76, CTA 112 (line 106.4) → 42 / 1.0 on mobile |
| Row, pathway, platform titles | Abril Fatface Regular     | 27 / 1.05 (platform rows 34 / 1.05)                                                                                                             |
| Body and lede                 | Space Grotesk Regular     | lede 22 → 17 (1.4 on mobile); second paragraph 20 → 17; hero lede 21 / 1.35 → 16 / 1.25; rows 17; pathways 18; footer 16; legal 14              |
| Eyebrows, numbers, metadata   | Space Mono Bold / Regular | eyebrow 14 → 12 (bold); numbers 15; links 15; tile name 20 (bold); fact labels 13 → 12; caption 13                                              |

Anton was not in the repository. Added: Anton Regular, Latin subset, WOFF2, from `@fontsource/anton` 5.3.0 (SIL Open Font License; licence text in `src/assets/fonts/anton-OFL-LICENSE.txt`). Abril Fatface, Space Grotesk and Space Mono were already self-hosted.

Layout: content width 1312 px inside 64 px gutters at 1440; 20 px gutters on mobile; section padding 88 px desktop and 48 px mobile.

## 4. Shared component specification (as built)

- **Header, desktop** (`320:112`): 90 px high, 64 px side padding, logo box 161.28 × 73.8, links 28 px apart, dropdown triggers with a 12 px chevron, gold button 200 × 48.
- **Dropdowns** (`558:1571`, `558:1576`): 270 px wide, `surface` fill, 1 px `border-proposal`, 16 / 20 px padding, 16 px between items. Open by click or Enter/Space, Escape closes and returns focus to the trigger, `aria-expanded` is kept in step, a click outside or focus leaving the group closes it. Hover is not required. Closed panels are `visibility: hidden`, so nothing in them is focusable.
- **Header, mobile** (`320:119`): 72 px high, 18 px padding, `BOOK` (gold) and `MENU` (ivory), 48 px touch targets.
- **Mobile menu** (`324:448`): native modal `<dialog>` filling the viewport: own scroll, background scroll locked, focus kept inside, Escape and the close button close it, links close it, focus returns to `MENU`, safe-area padding. Ten links in the Figma order and the gold action.
- **Buttons** (`251:133`, `251:135`): 56 px high; primary gold, secondary ivory 1.5 px outline; hover, pressed and focus follow `575:110`. Full width on mobile, 246 px minimum on desktop.
- **Footer** (`508:3681`, `513:1489`): brand column 340 px with logo, description and Instagram/TikTok; Explore, Brands and Book columns; rule; legal line. Mobile stacks with 44 px link rows.
- **Cards and rows:** discipline row, platform row, social channel tile, services pathway, feature panel and project fact, all built to the measurements in the homepage nodes.
- **Motion** (`575:318`): 120 / 180 / 240 / 420 / 600 ms and `cubic-bezier(0.22, 1, 0.36, 1)` are tokens. Hero entrance 600 ms (opacity .65 → 1, 12 px), section reveal 420 ms (opacity .7 → 1, 12 px, 60 ms stagger capped at 180 ms), menus 240 ms (6 px). Reduced motion removes entrances and the reveal. Content is visible without script.

## 5. Decisions and open items (updated 2026-11-27, round 3)

Decided by the design lead on 2026-11-27:

1. **Hero smoke: static texture.** Baked from the Figma "Clouds" shader; no live WebGPU shader. The shader module (`tools/hero-smoke/clouds.mjs`) and baking script stay in the repository. The texture matches Figma's own render (mean difference 1.3 of 255 over the smoke-only area at 1440).
2. **Fashion photography: natural proportions.** The ~11.7 % vertical stretch on the desktop frame is removed (undistorted cover crop in the same container).
3. **Tablet: the adapted layout is the working version** for 768 to 1279 px; round 3 improved the hero and About proportions and the Our Work grid.
4. **Withdrawn photographs: removed from the design.** Board original 47 (`03781314`) and its source `113567A6-….jpeg`, plus `IMG_9399.jpeg`, are removed from every Figma layout, component, review board and the production board, and replaced by labelled placeholders. See [asset-reconciliation.md](asset-reconciliation.md).
5. **Media rights and publication approval are cleared** by the design lead (2026-11-27) for all selected media. This was not independently verified by Claude Code. The withdrawn photographs are not reinstated.
6. **Favicon: approved set implemented** from the favicon board (`591:230`), including the dedicated native 16 px optimized PNG.
7. **Parent logo: approved lockups from the production asset board** (`580:2705`, `580:2744`, `580:2783`) are used; the preview uses the wide lockup, rendered to a transparent WebP because the SVGs are about 3 MB. The board has no compact lockup. The Option 2/B family with the lettering refinement remains the preferred direction, and final clean exports will come from the Figma workstream.
8. **Raised token:** `VariableID:250:5` is `surface-raised`, `#272729`.
9. **Right arrow:** the dedicated component `107:105` is used at 18 px in buttons (see [homepage-implementation.md](homepage-implementation.md) for the suitability findings).

Still open:

- **Facts and operations** the owner has to confirm (event details, public address, booking contacts and routing, social and streaming links). They do not block the layouts.
- **Navigation targets:** `FINAL_ROUTES` stays disabled until the interior pages are built and reviewed; links go to homepage sections.
- **Booking:** the quote action opens an email. No inquiry form is presented as working until submissions are tested against a working backend or approved service.
- **Replacement photographs** for the placeholders (Modeling, Events & Press, Partner jacket) and new copy for the Events caption.

## Interior pages, batch 01 (2026-11-27)

Figma access confirmed. Frames inspected in full (design context, screenshots, metadata, nested components): About `344:98` / `533:1005` / tablet hero `566:1903`; Our Work `347:281` / `533:1604` / `566:2022`; Moneytakers `350:382` / `533:1080` / `566:1918`; closing CTA variants `521:1499`, `521:1528`, `521:1545`, `533:1032`, `533:1157`, `533:1660`. Component masters and production asset sources were not moved, renamed, detached or deleted. All asset hashes (SHA-1 of the served file) match the export board except the Twin Chino portrait, which Figma serves re-rendered (see [interior-implementation.md](interior-implementation.md)). Side-by-side comparisons were taken at 1440 and 390 against the Figma screenshots; deviations are listed in that file.

## Interior pages, batch 02 (2026-11-28)

Figma access confirmed. Frames inspected in full (design context, export, nested components): TwinWay `346:156` / `533:1303`; Fashion `350:465` / `533:1198`; Acting `346:210` / `533:1368`. Component masters and production asset sources were not moved, renamed, detached or deleted. The Figma notes on the Fashion toolbar ("controls are design-only") and on the clothing crops ("clothing concept, not inventory") were followed. Revised booking frames `606:1759` and `606:1833` were noted for the Services & Booking batch and not read yet.

## Phase 6 (2026-11-28)

Figma file `bvX57yxJtz0jk28wVliaT5`. Verified against: Fashion `350:465` / `533:1198`; Dance & Tap `346:265` / `533:1446`; Modeling `350:565` / `533:1531`; Events & Press `350:623` / `533:1785`; Services & Booking `347:362` / `533:1702` with the refined form frames `606:1759` / `606:1833`.

- **Events & Press:** page height 4,782 px against 4,797 px in Figma at 1440 (mosaic positions, copy, section order match; the upcoming notice sits about 7 px lower); 5,362 px against 5,385 px at 390. Mosaic uses the design's perspective (3,305 px) and per-photo depth and tilt.
- **Services & Booking:** hero and service pathways match 347:362; the form follows the refined frames. Page 2,700 px against 2,614 px (the refined form is taller than the original) at 1440.
- **Not built, by instruction:** the Success / Sent and Error / Not sent specimens in 606:1759 / 606:1833 (no success message; the form opens the visitor's email app and says nothing has been sent).
- **Dance & Tap, Modeling:** compared at 1440 and 390 in the previous Phase 6 steps; Modeling's "Beyond the frame" photograph is a labelled placeholder (withdrawn photograph, no replacement selected).
- **Tablet:** 768 and 1024 renders reviewed for all four pages; Figma has no tablet frames for them.

## Phase 7 (2026-11-28)

Verified against the design lead's updated Figma: Modeling "Beyond the frame" desktop section `356:497` (image slot `362:580`, master `320:36`, layer `320:37`) and mobile image `533:1564`; Events media resources desktop component `511:1436` (image `511:1442`, master `320:28`, layer `320:29`) and mobile image `533:1844`. Both images are used at the frame sizes (668 x 420 and 660 x 440 desktop; 350 wide on phone), with the 1 px `#5b554b` border and cover crop; the Events caption is "Twin Chino and Twin Casso / Studio portrait".

Intentional differences from the Figma Events frame: it still carries "PRESS KIT / REVIEW PENDING" and "will be available after review"; these are internal review messages and are replaced on the site (see interior-implementation.md, Phase 7). Figma still shows the removed Listening Party block ("28 NOV 2026 / PROPOSED DATE") and the planned section order; the site omits the block until a verified date, venue and status exist. The design file should be updated to match (remove the block, replace the review-pending copy and the "Actual stage footage" caption on Dance & Tap).

## Phase 8 (2026-11-28): synchronized state

The design lead updated the working file; the site was re-checked against it.

- **Events** desktop `350:623` (3,990 px; site 4,004 px at 1440) and mobile `533:1785`: the unconfirmed Listening Party section is hidden in the active layout and absent from the site. Press component `511:1436`: eyebrow "PRESS & MEDIA", heading "Media & press inquiries.", text "For press materials, interviews and media requests, please get in touch." and the "PRESS INQUIRIES" action; implemented as designed. Media image `511:1442` / `533:1844` (ALP05153) with the caption "Twin Chino and Twin Casso / Studio portrait".
- **Dance & Tap** `346:265` / `533:1446`: caption "TAP PERFORMANCE" (site: "Tap performance", set in the page's caption style).
- **Modeling** `356:497` / `533:1564`: IMG_9555 implemented (Phase 7).
- **Homepage** `508:3734` / `526:429`: promoted to `/`; the root is pixel-identical to the approved preview at all nine tested widths.
- The earlier Phase 7 differences (Events "review pending" copy, the Listening Party block, the Dance caption) are closed: Figma and the site now agree. Shared components and photo masters are unchanged.

## Phase 9 (2026-12-11): singular company name and December 19 announcement

- **Logo masters** `321:4` / `321:40` / `321:76` (vector, "Logo Lockups / SVG") now read ENTERTAINMENT; the board instances `580:2705`, `580:2744`, `580:2783` follow. The raster family `302:73` / `302:75` / `302:77` keeps its original raster layers (`302:74`, `302:76`, `302:78`, opacity 0) and shows the corrected vector artwork as an absolutely positioned layer named "ART / singular wordmark (vector, replaces raster 2026-12)"; replacing the raster itself needs an image upload, which the build network does not allow (host `mcp.figma.com` is blocked), so a clean raster re-export is a design-lead follow-up if a raster-only master is wanted. No component was deleted, renamed or detached.
- **Archive:** section `659:3070` on `ARCHIVE · Historical Directions + Layouts` holds detached copies of the three original plural vector lockups and the three original raster layers.
- **Events** `350:623` (desktop) and `533:1785` (mobile): new section "Events / December 19 announcement" (eyebrow, "SCORPIO TWINS BIRTHDAY BASH.", subtitle, intro, date and time, venue, guests, admission, doors note, "VIEW TICKETS ON EVENTBRITE" button, organizer contacts) built from the file's own text and button layers (variable-bound colors); "Events / Past appearances gallery" archived in place (hidden and renamed, not deleted); the earlier hidden Listening Party archive is unchanged. The flyer art has no slot yet because the files were not supplied.
- **Text sweep:** "It’s True Entertainments" corrected on pages 00, 01, 03, 04, 05, 07, 08 and 12 (and three component descriptions); archive and source pages were left as historical.
