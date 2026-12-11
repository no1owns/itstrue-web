# Owner correction and December 19 event intake (2026-12-10)

**Source:** Julian's most recent direct message and five new promotional graphics / four promotional video clips, supplied by the design lead. This is newer than the October 28 plural-name decision.

## Binding owner correction

- Correct parent company is **It's True Entertainment** (singular). The earlier **It's True Entertainments** with a final S is superseded for all *active/public-facing* website copy, page titles, metadata, structured data, navigation, Figma working designs, current logo/favicons and newly exported media.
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
- `IMG_0677.webp`, `IMG_0678.webp`, `IMG_0682.webp`: DJ Duke Live, Theo Bossed Up and Misty Blanco portrait flyer variants. These graphics include the old plural company spelling and need re-export before publication.
- `IMG_0679.mp4`, `IMG_0680.mp4`, `IMG_0681.mp4`, `IMG_0683.mp4`: 18-second animated promotional flyers. They are not performance footage and also need corrected name artwork before publication.

The uploaded media files are in the designer's conversation handoff, not yet committed to this repo. The event has a verified official Eventbrite ticket URL and the site now links to it. **Do not mark media import complete.** The Events page currently publishes the owner-confirmed facts as accessible text. Next media commit should upload the primary flyer and any corrected variants, then add responsive HTML imagery without replacing text with images.

## Launch safeguards

- Keep current `SITE_LIVE` setting and domain/DNS unchanged until separate launch authorization.
- Keep withdrawn photo safeguards active.
- Re-check `npm run validate`, `check:seo`, `check:interior` and routing after new artwork is integrated.
- Do not claim CI green or visual logo correction until checked independently.
