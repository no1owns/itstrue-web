# Owner correction and December 19 event intake (2026-12-10)

**Source:** Julian's most recent direct message and five new promotional graphics / four promotional video clips, supplied by the design lead. This is newer than the October 28 plural-name decision.

## Binding owner correction

- Correct parent company is **It's True Entertainment** (singular). The earlier **It's True Entertainments** with a final S is superseded for all _active/public-facing_ website copy, page titles, metadata, structured data, navigation, Figma working designs, current logo/favicons and newly exported media.
- Preserve historical briefs, owner correspondence, source filenames, original file archives, URLs and email addresses. This is NOT an authorization to mass-rename historical media files.
- **Logo graphic still requires re-export.** The approved wide logo raster in `public/images/brand/logo-wide-640.webp` was produced when the plural name was active. Correct the actual artwork in Figma, retain current graphic character and produce optimized transparent singular-name wide/square/stacked versions. Do not claim alt-text updates fix the visible logo.
- The site-wide text copy and manifest were corrected through GitHub in this intake phase; make a final visual sweep after updating the logo asset.

## "Take the pasta out"

Working interpretation: Julian asked to remove **Past Appearances** from Events & Press. The active `/events/` page no longer renders that section. Assets remain available in the repository. Ask Julian only if this interpretation proves incorrect.

## Owner-supplied event, for publication

- **Moneytakers / Scorpio Twins Birthday Bash**, Saturday **December 19, 2026**.
- GLA Soundstage, 6233 Kenwood Ave., Rosedale, MD 21237.
- Late-night holiday party and album listening party; live guest artist, raffle drawing and dance contest.
- Theo Bossed Up, guest comedian; Misty Blanco, special guest; DJ Duke Live, music.
- Flyers advertise **$25 advance on Eventbrite / $30 at the door**. Independent confirmation from the official organizer's Eventbrite listing: **9 PM–1 AM**, doors **8:40 PM**, ages **18+**, official ticket URL: https://www.eventbrite.com/e/moneytakers-birthday-bash-album-listening-party-tickets-2006005696037 .
- Event information and reservations: Twin Chino **443-977-2750**, Twin Casso **443-801-7422**, It's True Entertainment **410-759-1385**; Instagram DM **@moneytakers_**.

### Owner media filenames

- `IMG_0731.webp`: primary landscape event flyer/ticket art with venue and prices; no incorrect plural company spelling.
- `IMG_0730.webp`: landscape headline promo; no incorrect plural company spelling.
- `IMG_0677.webp`, `IMG_0678.webp`, `IMG_0682.webp` _(correction 2026-12-13: only 0677 and 0678 print the plural; 0682 prints no company name, see the end of this file)_: DJ Duke Live, Theo Bossed Up and Misty Blanco portrait flyer variants. These graphics include the old plural company spelling and need re-export before publication.
- `IMG_0679.mp4`, `IMG_0680.mp4`, `IMG_0681.mp4`, `IMG_0683.mp4`: 18-second animated promotional flyers. They are not performance footage and also need corrected name artwork before publication.

The uploaded media files are in the designer's conversation handoff, not yet committed to this repo. The event has a verified official Eventbrite ticket URL and the site now links to it. **Do not mark media import complete.** The Events page currently publishes the owner-confirmed facts as accessible text. Next media commit should upload the primary flyer and any corrected variants, then add responsive HTML imagery without replacing text with images.

## Launch safeguards

- Keep current `SITE_LIVE` setting and domain/DNS unchanged until separate launch authorization.
- Keep withdrawn photo safeguards active.
- Re-check `npm run validate`, `check:seo`, `check:interior` and routing after new artwork is integrated.
- Do not claim CI green or visual logo correction until checked independently.

## Status, 2026-12-11 (Phase 9)

| Item                                                                         | Status                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Active text, manifest, titles, alt text, email body                          | Singular **It’s True Entertainment** everywhere in the build. Three places the earlier sweep missed were fixed (About hero sentence, Our Work hero eyebrow, the line at the end of the booking email body). `check:interior` and `check:booking` now fail if the plural spelling appears in page text, titles, descriptions, alt text, ARIA labels or the email body.                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Logo artwork                                                                 | **Corrected.** The traced vector masters in Figma (`321:4` wide, `321:40` square, `321:76` stacked) now read ENTERTAINMENT: the final S of the wordmark's tagline was removed and the remaining 13 letters were re-spaced to the original line length, using the original glyph shapes (no redrawing, no new typeface). The approved brush-script "It'sTrue", microphone, swoosh and proportions are unchanged. The raster logo family (`302:73`, `302:75`, `302:77`) used by the Figma page designs now shows the corrected vector artwork over its original raster layer (kept, at 0 opacity). The original plural artwork is archived in Figma (section `659:3070` on the archive page) and, for the website exports, in `archive/brand-logo-plural-2026-11/`.                                                  |
| Website logo assets                                                          | `public/images/brand/logo-wide-640.webp`, `logo-square-512.webp`, `logo-stacked-512.webp` re-exported from the corrected Figma boards (`580:2705`, `580:2744`, `580:2783`) as transparent WebP; header and footer use the wide file. Favicon, Apple touch icon and manifest icons are the microphone mark only: unchanged.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Figma Events page                                                            | Synchronized: December 19 announcement section (Scorpio Twins Birthday Bash, date and time, venue, guests, admission, doors, Eventbrite ticket CTA, organizer contacts) on desktop `350:623` and mobile `533:1785`; the Past Appearances gallery is archived in place (hidden, renamed, not deleted); company-name text corrected on all working pages.                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Flyers IMG_0731 / IMG_0730                                                   | **Imported (2026-12-11).** IMG_0731 is the primary flyer on `/events/` (responsive `ev-flyer-640/960/1536.webp`, full-size link opens in a new tab); IMG_0730 is cropped to 1200 x 630 as the Events social sharing image (`og-events.jpg`). The date, time, venue, guests, prices and ticket link stay in HTML; the flyer image has a text description for screen readers. Originals and the as-supplied web exports are archived unmodified in `archive/event-2026-12-19/`.                                                                                                                                                                                                                                                                                                                                      |
| Guest flyers IMG_0677 / 0678 / 0682 and videos IMG_0679 / 0680 / 0681 / 0683 | **Guest flyers: unpublished** _(superseded 2026-12-12: published as web-corrected copies, see the December 12 section)_ (plural spelling; archived unmodified). **Videos (supplied 2026-12-12 in `itstrue_dec19_owner_media_handoff.zip`):** `IMG_0683` is **published** on `/events/` (it prints no company name; audio cleared for the website by the design lead on 2026-12-12): re-encoded to `public/videos/ev-promo-0683-web.mp4` (544 KB, H.264/AAC, 512x640, 18 s) with a poster, native controls, `preload="none"`, no autoplay or loop, and a text description. `IMG_0679`, `0680`, `0681` print the plural spelling and stay **unpublished** until corrected exports are supplied. All four originals, the supplied previews and the zip README are archived unmodified in `archive/event-2026-12-19/`. |

### Import plan (flyers done; guest flyers and videos pending corrected artwork)

1. Put the originals in a folder outside `public/` (for example `archive/event-2026-12-19/originals/`, committed unmodified).
2. Add jobs to `tools/images/build.mjs` for `IMG_0731.webp` (primary flyer) and `IMG_0730.webp` (supporting), with widths up to the source size; keep the date, venue, price and ticket facts in HTML (already on the page), so the flyer is supporting artwork with a descriptive `alt`, not the only source of the information.
3. Render the flyer in `/events/` beside or under the facts, before the Eventbrite button, and use it as the page's social sharing image if its legibility at 1200 x 630 is good; otherwise keep the studio portrait.
4. For each guest flyer or video, correct the company name in the source artwork first, export, then publish the corrected variant only. Videos are poster-plus-link or a plain `<video controls preload="none">`; no autoplay.

## December 12: guest flyer source corrections and publication

Three approved guest flyers are displayed as a Featured Guests gallery on `/events/`:

- `IMG_0677.webp` DJ Duke Live -> `ev-guest-dj-duke.webp`
- `IMG_0678.webp` Theo Bossed Up -> `ev-guest-theo.webp`
- `IMG_0682.webp` Misty Blanco -> `ev-guest-misty.webp`

The first two originals print the superseded plural company name. The third does not contain the company-name line and is published unchanged. `scripts/prepare-event-guest-flyers.mjs` reproduces the narrowly corrected web exports on every Astro build. The original assets remain unchanged under `archive/event-2026-12-19/originals/` and are not served by the website. Generated web assets are served from `public/images/site/`. Do not reintroduce the plural name by publishing original flyer files. The video archive and the published video remain unchanged.

## Verification corrections (2026-12-13)

Checked by viewing the archived originals and the generated web files (`npm run build` output), not by reading the supplied README.

- **`IMG_0682` (Misty Blanco) prints no company name**, only phone numbers. The supplied handoff README and the 2026-12-11/12 records in this repository said all three guest flyers print the plural spelling; that was wrong for `IMG_0682` (the December 12 section above already states this correctly). The three **video previews** `IMG_0679`, `0680`, `0681` do print "ITS TRUE ENTERTAINMENTS"; `IMG_0683` does not.
- **The corrected `ev-guest-dj-duke.webp` and `ev-guest-theo.webp` have visible defects.** The pixel patch that removes the final S also (a) clips the right edge of the last T of ENTERTAINMENT on both flyers, (b) leaves a fragment of the S curve on the Theo flyer, and (c) blurs the bottom of the "801" in Twin Casso's number (443-801-7422) on both, because the patch rectangle extends upward into the line above. The originals are untouched in `archive/event-2026-12-19/originals/`. Open item: see `docs/open-items.md`.
