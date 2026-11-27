# Baseline record (2026-11-27)

Recorded before any implementation work, as step 0 of `02_IMPLEMENTATION_QA.md`.

## Repository

- Baseline commit: `b3149bb` ("Add staging website design and implementation handoff") on `main`, which includes the homepage owner-review preview (PR #2) and the naming fixes (PR #3).
- Baseline build: `npm ci` then `BASE_PATH=/itstrue-web npm run build` succeeds. 16 pages, published output 1.3 MB. The step that leaves unused media out of the build removes 99 files (all of `public/photos` and `public/videos`).
- Stack: Astro 7, TypeScript, self-hosted fonts, base path from `src/lib/paths.ts` (`url()` / `asset()`), GitHub Pages via GitHub Actions. Pages are `noindex` until `SITE_LIVE=true`.

## Figma access: BLOCKED

The Figma connector authenticates (the account is recognised and belongs to two teams), but **every read of the design file is refused** with "you don't have edit access to this file":

| Call                                         | Result  |
| -------------------------------------------- | ------- |
| `create_session` (file)                      | refused |
| `get_metadata` (page list)                   | refused |
| `get_screenshot` (home desktop, `508:3734`)  | refused |
| `get_variable_defs` (`508:3734`)             | refused |
| `download_assets` (export board, `580:2299`) | refused |

The connector needs the connected account to have an editor seat on the file. The account holds a view-only seat on one team and a full seat on another, and the file is evidently not available to it with edit rights. Figma's own REST API (`api.figma.com`) is also not reachable from the build environment, so there is no second route.

**Consequences.** Without the file nothing below can be done without guessing, which the handoff forbids:

- inspecting the desktop, tablet and mobile layouts
- reading the current variables (`VariableID:250:3` to `:10`)
- exporting the 87 configured assets
- implementing the homepage to match

Nothing has been substituted. No design values, assets or layouts were taken from the archive frame, candidate artwork or the earlier homepage reference.

**Needed from the design lead, either one:**

1. Give the account connected to Figma **edit access** to the file (or move or duplicate the file into the team where that account has a full seat). Then the work resumes through the connector.
2. Provide manual exports instead:
   - the 87 export-board assets, PNG originals and SVG vectors, named as on the board
   - a screenshot of each page frame at 1440 / 768 / 390
   - the variables as JSON or a screenshot of the variables panel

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
- Rights and credits for third-party media remain a separate gate.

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
