# Baseline record (2026-11-27)

Recorded before any implementation work, as step 0 of `02_IMPLEMENTATION_QA.md`.

## Repository

- Baseline commit: `b3149bb` ("Add staging website design and implementation handoff") on `main`, which includes the homepage owner-review preview (PR #2) and the naming fixes (PR #3).
- Baseline build: `npm ci` then `BASE_PATH=/itstrue-web npm run build` succeeds. 16 pages, published output 1.3 MB. The step that leaves unused media out of the build removes 99 files (all of `public/photos` and `public/videos`).
- Stack: Astro 7, TypeScript, self-hosted fonts, base path from `src/lib/paths.ts` (`url()` / `asset()`), GitHub Pages via GitHub Actions. Pages are `noindex` until `SITE_LIVE=true`.

## Figma access: resolved (2026-11-27)

The blocker recorded on 2026-11-27 (every read refused with "you don't have edit access to this file") is resolved: the design lead granted edit access and the file is now read through the connector. Nothing was substituted while it was blocked.

What was verified or confirmed after access was granted is recorded in:

- [figma-verification.md](figma-verification.md): page register, design tokens, typography, shared components, interaction and motion specification, and the open design decisions.
- [asset-reconciliation.md](asset-reconciliation.md) and [asset-reconciliation.csv](asset-reconciliation.csv): the 87 configured exports against the repository.
- [homepage-implementation.md](homepage-implementation.md): the rebuilt homepage (reviewed at `/home-preview/`, promoted to `/` in Phase 8), its measurements against Figma and its test evidence. The existing homepage at `/` is unchanged.
- [withdrawn-images-removal.md](withdrawn-images-removal.md): the safest way to remove the two withdrawn images from the public repository and its history (not executed).

The original record of the consequences follows.

**Consequences while blocked.** Without the file nothing below could be done without guessing, which the handoff forbids:

- inspecting the desktop, tablet and mobile layouts
- reading the current variables (`VariableID:250:3` to `:10`)
- exporting the 87 configured assets
- implementing the homepage to match

## Route map (existing → handoff register)

| Handoff page                  | Existing route                    | State                                                                                            |
| ----------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| Home                          | `/`                               | built from the earlier reference ("Homepage Work 1"); to be rebuilt from the current Figma frame |
| About                         | `/about/`                         | neutral placeholder page                                                                         |
| Moneytakers                   | `/music/`                         | neutral placeholder page (plus placeholder release page)                                         |
| Fashion (lookbook only)       | `/shop/`                          | neutral placeholder page                                                                         |
| TwinWay Podcast               | `/podcasts/`                      | neutral placeholder pages (show, two episodes)                                                   |
| Our Work                      | `/entertainment/`                 | neutral placeholder page; handoff allows `/our-work/` with a redirect                            |
| Services & Booking            | `/book/`                          | placeholder page, form disabled (no backend)                                                     |
| Events & Press                | `/events/`                        | neutral placeholder page (plus placeholder event page)                                           |
| Acting, Dance & Tap, Modeling | none                              | proposed `/acting/`, `/dance/`, `/modeling/`                                                     |
| not in the register           | `/epk/`, `/contact/`, `/404.html` | keep; decide with the design lead                                                                |

Existing paths and redirects are to be preserved.

## Placeholders to replace (all labelled "Temporary content" on preview builds)

- Show `placeholder-show`, episodes `placeholder-episode-1` and `-2`, release `placeholder-release`, event `placeholder-event` (dated 2027-06-01), products `placeholder-product-1` and `-2`, talent `placeholder-member`.
- Homepage items that are owner-supplied and **unverified**: the musical's date, age cap and description, the Baltimore address, both phone numbers, every social handle and streaming link, "New York roots and a Baltimore foundation". The Nov 28 event in the handoff is unverified and must not be shown as confirmed.
- Media rights and publication approval were cleared by the design lead on 2026-11-27 and are no longer gates (see [asset-reconciliation.md](asset-reconciliation.md)). Facts and operations the owner has to confirm remain separate.

## Existing assets (`repo-asset-baseline.csv`)

107 files, 114 MB, catalogued with hash, size, dimensions, alpha and video duration:

- `public/images/home`: 8 files used by the current homepage (hero composite, two portraits, two fashion concept images, the Moneytakers logo, the Spend DaT Bread wordmark).
- `public/photos`: 80 JPEG or PNG files, no duplicates. Mostly 1616×1080 (36) and 1152×1536 (18), so web-size, not masters. Not published today.
- `public/videos`: 9 MP4 and poster pairs plus one `.mov` source (19 files). Not published today.
- **None of the 107 images has transparency.** The layered cutouts and collage layers the spec calls for (fashion cutouts, bread emblem, individual collage layers) are therefore not in the repository and must come from Figma.
- The two photos the handoff earlier marked withdrawn (`113567A6-….jpeg` and `IMG_9399.jpeg`) are still in `public/photos`. They are not published (the build leaves them out), but the repository is public.

## Known asset gaps before reconciliation

- Anton Regular WOFF2 and its license are not in the repository (the current fonts are Abril Fatface, Space Grotesk and Space Mono).
- The current Figma variables (ground, surface, raised, ivory, gold, on-gold, muted, border) have not been read. The tokens in `src/styles/itstrue/tokens.css` come from the earlier reference and are not confirmed to match.
- Matching the 87 exports to repo files needs the board's names and source node IDs.
