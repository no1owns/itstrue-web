# Shared decisions and implementation status

**Updated:** 2026-12-12  
**Purpose:** Working handoff between the design lead, ChatGPT and Claude Code. **Read this file before changing the website, Figma sources, or launch configuration.** Update it in the same commit as any new owner/design decision or change to its implementation status.

This is a status register, not a substitute for the owner source materials. For details, use [owner update](owner-update-2026-12-10.md), [launch readiness](launch-readiness.md), [open items](open-items.md), and [interior implementation](design-handoff/interior-implementation.md). Preserve original owner emails, archive files, filenames and historical briefs. When records conflict, a later explicit, attributable owner correction outranks older owner decisions; implementation never proves approval.

## Current approved decisions

| Area | Decision | Authority / status |
| --- | --- | --- |
| Parent company | **It's True Entertainment**, singular (no final S). Supersedes October 28 plural name. | **Owner-confirmed** by Julian, December 10, 2026. Active public copy, metadata and logos must use singular spelling; historical sources remain unchanged. |
| Founders | Julian and Julius Dorsey, publicly Twin Chino and Twin Casso. | **Design-lead verified** for current website content. |
| Properties | Moneytakers music, TwinWay Podcast media, It's True fashion with **Spend Dat Bread**. Multiple disciplines beyond music and podcast. | **Design-lead verified / selected**. |
| Branding | Current brush-script microphone logo, favicon, gold/ivory/ink direction, static hero smoke and button arrows are approved working visuals. Header/footer wide logo files have been replaced with singular-name exports. | **Design-lead approved / Implemented**. Older plural raster/logo files are archived, not public assets. |
| Visuals | Homepage and interior page compositions approved as working staging designs; preserve shared Figma components, export-board nodes and asset IDs. | **Design-lead approved**; final public launch still separate. |
| Website routes | Approved homepage at staging root `/`; ten interior pages and final navigation enabled; `/our-work/` canonical, `/entertainment/` redirect. | **Implemented**. |
| Booking | "Book the Twins" / "Request a Quote". Initial launch uses validated, prefilled `mailto:` to **juliandorsey155@gmail.com**; visitor must press Send in their mail app; no fake success notice. Recipient centrally configurable. | **Design-lead selected / Implemented**. Backend service and form account intentionally deferred until after launch. |
| Content and rights | Selected visual assets are cleared for website use. Previously withdrawn photographs remain excluded. Release data, Trap Tap Twins details, names, public address, contact info and social/streaming links have been verified by design lead. | **Design-lead confirmed**; do not reopen generic approvals. |
| Publication | `SITE_LIVE=false` and no custom-domain/DNS cutover until separate explicit launch authorization. | **Needs final launch decision**. |

## December 19, 2026 Moneytakers birthday event

- **Owner-confirmed event:** Scorpio Twins Birthday Bash, Saturday December 19, 2026, GLA Soundstage, 6233 Kenwood Ave., Rosedale, MD 21237.
- **Official listing:** https://www.eventbrite.com/e/moneytakers-birthday-bash-album-listening-party-tickets-2006005696037. Stated event time 9 PM–1 AM, doors 8:40 PM, age 18+, advertised $25 advance / $30 at the door.
- Featured: DJ Duke Live, Theo Bossed Up and Misty Blanco. Keep HTML event facts, official ticket CTA and contact options accessible.
- **Published:** primary flyer `IMG_0731`, secondary flyer `IMG_0730`, guest gallery based on `IMG_0677` (DJ Duke), `IMG_0678` (Theo Bossed Up), `IMG_0682` (Misty Blanco), plus 18-second promo `IMG_0683` in a controlled native video player with no autoplay.
- **Guest flyers:** The first two source graphics contain the old plural spelling. `scripts/prepare-event-guest-flyers.mjs` creates corrected web copies during build; Misty Blanco flyer needed no name correction. Original files remain archived under `archive/event-2026-12-19/`. Only publish the corrected assets. Do not use newly generated composites in place of the approved original compositions.
- **Other videos:** `IMG_0679`, `IMG_0680`, `IMG_0681` remain archived, not published due to embedded plural branding.
- **Caption choice:** User verified removal of the unnecessary **"Alternate event flyer."** caption (commit `3a5950d`). Keep the image and full-size link but **do not restore that caption**.
- **Past Appearances:** Removed from active Events page after Julian's message. "Take the pasta out" was interpreted as removing that section. Historical assets are retained.
- **Video accessibility:** `IMG_0683` captions currently contain only `[Music]`; update if intelligible singing/speech is verified. Do not invent lyrics.
- **Figma handoff:** Events frames and raster source materials may still need the actual event flyer/video-poster placements. Do not claim Figma art synchronization without checking the file.

## Other implementation decisions

- **Fashion:** Lookbook crops corrected to full bleed, no unintended paper-colour strips. No checkout, prices, inventory or unsupported ecommerce promises.
- **Music:** No website-exclusive audio or "Pending" placeholder. Build a player only when approved audio, metadata and artwork arrive. The two Moneytakers video cards point to a clearly identified YouTube channel page until their **direct video URLs** are verified; never invent IDs.
- **Events:** Earlier unconfirmed November proposed date/listening-party block was removed. The December 19 event replaces it; never restore old copy.
- **Modeling / press:** Selected replacement photos `IMG_9555` (Modeling) and `ALP05153` (Events media) are implemented. Withdrawn `113567A6-D519-4172-B6FD-682AD4781B0C.jpeg` and `IMG_9399.jpeg` remain excluded.
- **Legacy press kit:** `/epk/` is retired/redirected to Events; do not restore old branding.
- **Figma preservation:** Never delete or detach site-linked component masters, original owner material, production export boards or currently referenced Figma node IDs as part of tidying.

## Current implementation and verification

- Staging: https://no1owns.github.io/itstrue-web/
- Events: https://no1owns.github.io/itstrue-web/events/
- Latest known caption removal: `3a5950d`, user visually verified.
- **GitHub Pages deployment succeeded** for `3a5950d`, but **CI failed** on that head. Previous CI at `52564541` failed at Prettier formatting (not content checks). Do not claim full validation is green. Run `npm run format`, `npm run validate`, review any subsequent failures, then confirm a successful CI run on the new head.
- Safari, Firefox, physical iOS/Android and screen-reader testing were not completed in Chromium-only CI. Keep these as QA gaps.

## Working agreement

1. Read this file, the latest owner correction and relevant Figma source before starting.
2. Check current GitHub state and preserve recent work; do not overwrite newer commits.
3. Record decisions with **owner-confirmed**, **design-lead selected/verified**, **proposal**, **implemented**, or **approved for publication**. Do not treat design/implementation as blanket publication approval.
4. Update this file **in the same commit as a material change**, citing the source date and relevant commit SHA or Figma node. Update the launch/open-items docs when the status changes.
5. Before claiming completion, verify the deployed page, CI result and actual media/link behavior. Archive superseded decisions instead of silently reversing them.
