# Open items

Updated 2026-11-28 (Phase 8). The authoritative launch list and checklist are in [launch-readiness.md](launch-readiness.md); routes and redirects are in [routes-and-redirects.md](routes-and-redirects.md). This file keeps only what is genuinely outstanding, plus what has been decided so it is not reopened.

## Outstanding for launch

| #   | Item                                                                                                       | Owner               |
| --- | ---------------------------------------------------------------------------------------------------------- | ------------------- |
| 1   | Final launch decision: `SITE_LIVE=true` (public indexing) and, separately, the custom-domain / DNS cutover | Design lead / owner |
| 2   | Production URL inventory of the existing site, to map redirects at cutover                                 | Owner               |
| 3   | Domain registrar / DNS access and a cutover time                                                           | Owner               |
| 4   | Safari, Firefox, real-device and screen-reader QA (not possible in the build environment)                  | QA                  |

## Post-launch content (not blockers)

- **Direct video URLs** for "Money Takers" and "S.H.I.T." (Sugar Honey Ice Tea). The cards open the Moneytakers channel's videos page, labelled accurately. A public promotional reference associates the S.H.I.T. premiere with KSAL Empire Channel 2, but no exact video URL has been established. Update `href` and `where` in `src/data/interior.ts`.
- **Verified upcoming events**: none is shown. Supply date, venue and status together before adding one to Events & Press.
- **Press kit**: `/epk/` redirects to Events & Press. A dedicated EPK page (bios, press photos, logo files) can be designed later; source assets stay in the repository (`src/content/media`, `public/`).

## Deferred decisions (after launch)

- A managed booking-form service and a confirmation message (launch uses the prefilled `mailto:` workflow, recipient in `src/data/booking.ts`).
- A commerce platform for real products (Fashion is a concept lookbook with no store).
- Analytics and a cookie notice; a CMS and who edits content; individual talent pages; podcast episode workflow.

## Decided and verified (do not reopen)

- **Design-lead confirmed / Verified for current website content:** Moneytakers release titles and years, Trap Tap Twins details, the twins' legal and public names, the public business address and contact details (footer email spelling `Itstrueentertaiment@gmail.com` as supplied), and the official social and streaming destinations.
- **Booking recipient** and the `mailto:` delivery approach (2026-11-28).
- **Media:** usage rights and publication approval for all selected website media (cleared by the design lead, 2026-11-27); the two withdrawn photographs stay excluded ([design-handoff/withdrawn-images-removal.md](design-handoff/withdrawn-images-removal.md)). The Modeling and Events replacement photographs (IMG_9555, ALP05153) are selected and implemented.
- **Brand and visual direction:** logo, favicon, typography, colors, static smoke texture and the approved homepage and interior designs.
- **Navigation and routes:** ten interior pages plus the homepage, `FINAL_ROUTES = true`, `/our-work/` canonical, retired addresses redirect.

## Phase 9 (2026-12-11)

- **December 19 media (status 2026-12-13):** published: primary flyer `IMG_0731`, second flyer `IMG_0730`, guest flyers (`IMG_0677`, `0678` web-corrected; `0682` unchanged, it prints no company name) and promo video `IMG_0683`; originals archived in `archive/event-2026-12-19/`. **Open: (1) the web-corrected guest flyers `IMG_0677` and `IMG_0678` have visible patch defects** (clipped final T on both, an S fragment on the Theo flyer, and a smudged "801" in Twin Casso's phone number), so either tighten the patch in `scripts/prepare-event-guest-flyers.mjs` or have the source artwork re-exported with the singular name; decision on the method belongs to the design lead. **(2)** Promo videos `IMG_0679`, `0680`, `0681` print the plural spelling and stay unpublished until corrected exports arrive. **(3)** `IMG_0683` captions hold only `[Music]`; supply lyrics if it has sung words. **(4)** Figma Events frames have no flyer or video-poster image (image upload to Figma is blocked from the build environment); place `ev-flyer-1536.webp` and `ev-promo-0683-poster.jpg` by hand.
- **Figma raster logo masters** show the corrected artwork as a vector layer above the preserved raster. If a raster-only master is wanted, upload corrected PNGs to `302:74`, `302:76`, `302:78` (needs access to `mcp.figma.com` from the build session, or a manual upload).
