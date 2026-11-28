# Open items: dependencies and decisions

Updated 2026-10-25; launch dependencies updated 2026-11-27 (see the last section). What's needed before each part of the site can move from placeholder to real content. Items move to the decisions table in [architecture-proposal.md](architecture-proposal.md) once settled.

## Decisions

| #   | Decision                                                                                | Blocks                                              | Owner                                        |
| --- | --------------------------------------------------------------------------------------- | --------------------------------------------------- | -------------------------------------------- |
| 1   | Creative direction: type, color, motion, photo/video treatment                          | Replacing the neutral placeholder tokens and layout | Creative director                            |
| 2   | Final navigation labels ("Entertainment" vs "Live" vs "Bookings", Shop vs Merch)        | Nav, URLs                                           | Creative director                            |
| 3   | Form service for booking inquiries (Formspree, Basin, Getform…) and the receiving inbox | Booking form going live                             | Creative director / It's True Entertainments |
| 4   | Commerce platform (Shopify, Fourthwall, a print-on-demand service, or link-out only)    | Real products on `/shop`                            | It's True Entertainments                     |
| 5   | Who edits content after launch, and whether a CMS is needed (Decap, Sanity)             | Editor setup                                        | Creative director                            |
| 6   | Press kit: public, or unlisted and shared by link                                       | EPK visibility                                      | It's True Entertainments                     |
| 7   | Domain, its DNS provider (possibly Squarespace), and cutover timing                     | Custom domain                                       | It's True Entertainments                     |
| 8   | Analytics (privacy-friendly vs GA4) and whether a cookie notice is needed               | Analytics                                           | Creative director                            |
| 9   | Whether the site will feature individual members/talent pages                           | About, EPK                                          | It's True Entertainments                     |
| 10  | Podcast workflow (manual metadata now; automation later?) once accounts are confirmed   | Episode upkeep                                      | Creative director                            |

## Content and assets needed

| Area         | Needed                                                                                                        | Status                              |
| ------------ | ------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| Brand        | Logo files (SVG), wordmark, colors, fonts and licenses, guidelines                                            | Not received                        |
| Positioning  | Approved homepage statement and company description                                                           | Placeholder shown                   |
| About        | Approved short and long bios, years active, milestones, notable venues                                        | Placeholder shown                   |
| Live         | Approval to feature "Different (Live) at Warehouse Live, Houston" (YouTube)                                   | Received; rights cleared 2026-11-27 |
| Live         | Additional live clips, performance photos with photographer credits                                           | Not received                        |
| Social       | Instagram reel from the proposal: confirm what it shows and whether to use it                                 | Received; rights cleared 2026-11-27 |
| Social       | Official social profile URLs                                                                                  | Not received                        |
| Podcasts     | Show list with names, descriptions, hosts, artwork; Spotify/Apple/YouTube links per show; episode metadata    | Placeholder shown                   |
| Music        | Artists/projects, releases with artwork and streaming links, credits; whether production services are offered | Placeholder shown                   |
| Events       | Upcoming and past dates with venues and ticket links                                                          | Placeholder shown                   |
| Booking      | Booking inbox, expected response time, target booking focus (festivals, private, corporate…)                  | Not received                        |
| EPK          | Short bio, long bio, press photos, official logo, stage plot, tech rider                                      | Not received                        |
| Testimonials | Quotes from promoters, clients or venues, with the speaker's permission                                       | Not received; none will be written  |
| Shop         | Product list, images, store URLs                                                                              | Placeholder shown                   |

## Access (later, through secure channels, never in chat or the repository)

- Form service account
- Commerce platform account
- Domain registrar / DNS (only at cutover)
- Analytics account

## Launch dependencies (updated 2026-11-27)

**Cleared by the design lead on 2026-11-27, no longer blockers:**

- Usage rights for all selected website media (imagery, fashion concepts, TwinWay and Moneytakers artwork, textures, icons and graphics)
- Publication approval for the selected imagery and fashion concepts

The two withdrawn photographs stay excluded; see [design-handoff/withdrawn-images-removal.md](design-handoff/withdrawn-images-removal.md). In the media records under `src/content/media/` the `rights` field still reads `pending` until the design lead says whether each item is owned, licensed or third-party-credit. That is a data-entry step, not a dependency.

**Still owed by the owner (does not block the approved layouts):**

| Item                                                                                                                                | Where it shows                       |
| ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| Event details: the TRAP TAP TWINS date, eligibility, location and status, plus any event dates, venues, appearances or affiliations | Trap Tap Twins section               |
| Confirmation of the public Baltimore address and whether to show it                                                                 | Footer                               |
| Booking phone numbers, email and routing (spelling `Itstrueentertaiment@gmail.com` kept as supplied)                                | Services, footer                     |
| Verified social handles and streaming destinations                                                                                  | Moneytakers, TwinWay, Follow, footer |

Unchanged elsewhere in this file: form service, commerce platform, domain and DNS, analytics, CMS and press-kit decisions.

## Interior pages, batch 01 (2026-11-27)

About, Our Work and Moneytakers are built and awaiting design review (see [design-handoff/interior-implementation.md](design-handoff/interior-implementation.md) for the full list). Open: verify the nine release titles, years and Apple Music links; per-video YouTube links; detail pages or "Inquire" for Acting, Modeling, Production & Engineering, Artist Development and Live Events & Hosting; final Our Work route (`/our-work/` recommended) and redirect plan; retire `/music/releases/*`. Not started: TwinWay, Fashion, Acting, Dance, Modeling, Events & Press, Services & Booking.

## Interior pages, batch 02 (2026-11-28)

TwinWay Podcast, It's True / Fashion and Acting are built and awaiting design review; the Moneytakers exclusive-music placeholder is removed (see [design-handoff/interior-implementation.md](design-handoff/interior-implementation.md), batch 02). Open: verified TwinWay episodes, guests and dates; Fashion product plan (labels are concepts, no commerce); what the T.O.N.Y. poster on Acting represents and any verified acting credits. Decisions recorded: `/our-work/` canonical at launch with `/entertainment/` redirect (scheduled for the final integration phase); booking by prefilled `mailto:` with one central recipient value, built in the Services & Booking batch, no form service until after launch. Not started: Dance & Tap, Modeling, Events & Press, Services & Booking.

## Phase 6: corrections and the final four pages (2026-11-28)

Fashion lookbook strips fixed; Dance & Tap, Modeling, Events & Press and Services & Booking built; all ten routes live; `/our-work/` canonical (see [design-handoff/interior-implementation.md](design-handoff/interior-implementation.md), Phase 6). Awaiting full-site review. Open:

1. **Moneytakers video URLs.** The "Money Takers" and "S.H.I.T." cards open the channel's videos page because no direct URL could be verified. Owner to send both URLs (and whether either is on KSAL Empire Channel 2); set `href` and `where` in `src/data/interior.ts`.
2. **Moneytakers Listening Party.** The design's "28 Nov 2026 / Proposed date" is today's date; confirm or replace it. Venue, flyer and ticket details are still pending.
3. **Photographs.** Modeling "Beyond the frame" and the Events press panel are labelled placeholders; the design lead selects replacements. Confirm what the Events photographs and the booking hero image are, if captions or credits are wanted.
4. **Press kit.** Approved bios, photography and press materials; press contact if different from booking.
5. **Booking.** The recipient is one value in `src/data/booking.ts`; confirm it is final. A managed form backend is a post-launch decision.
6. **Follow.** "Follow for updates" still goes to the homepage preview's Follow section until a channels page exists.
7. **Legacy pages.** `/epk/` (older press kit) is untouched and not linked; the older placeholder event, release, show and episode pages now redirect. Decide whether `/epk/` is retired or redesigned.

## Phase 7: photography updates and launch readiness (2026-11-28)

Modeling and Events now use the selected photographs; the unconfirmed Events date and the remaining internal notes are removed; indexing, metadata and checks are launch-ready. Full plan and blockers: [launch-readiness.md](launch-readiness.md). Still open:

1. **Direct video URLs** for "Money Takers" and "S.H.I.T." (searched again; unverified). Set `href` and `where` in `src/data/interior.ts`.
2. **Homepage promotion** from `/home-preview/` to `/`, then the `SITE_LIVE` switch (launch-readiness sections 2 and 4). Do not set `SITE_LIVE=true` first: it would index the earlier homepage and `/epk/`.
3. **Redirect map** from the current production site's URLs (not documented in the repository).
4. **`/epk/`** (earlier press-kit page): retire, redirect or redesign.
5. **Factual confirmations**: see launch-readiness section 7 (release details and the S.H.I.T. spelling, Trap Tap Twins, legal names on About, address, handles, image provenance, press kit).
6. **Verified upcoming events**: none is shown. Supply date, venue and status together before adding one.
7. **Browser and device QA**: Safari/iOS, Firefox, real devices and screen readers (not testable in the build environment).
8. **Design file**: update Figma to match the site (Events: remove the Listening Party block and the review-pending copy; Dance & Tap: caption).
