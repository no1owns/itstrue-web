# Homepage owner-review preview

The homepage (`src/pages/index.astro`) implements "Homepage Work 1" from the design handoff dated 2026-10-31, for early owner review. **It is not approval to launch.** The page is `noindex, nofollow`, `robots.txt` disallows crawling, and no sitemap, canonical link, analytics, cookies or form backend exist.

Interior pages (`/podcasts/`, `/music/` and the rest) still use the earlier neutral placeholder design. They were not rebuilt.

## Structure

| Part                                          | Location                                                                                                                                                                                                            |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Page                                          | `src/pages/index.astro`                                                                                                                                                                                             |
| Layout (own head, no placeholder site styles) | `src/layouts/ItsTrueLayout.astro`                                                                                                                                                                                   |
| Sections                                      | `src/components/itstrue/`: `Header`, `Hero`, `About`, `WorkIndex`, `MusicSection`, `PodcastSection`, `FashionSection`, `MusicalSection`, `EventsSection`, `BookingSection`, `FollowSection`, `ClosingCta`, `Footer` |
| Shared pieces                                 | `ParentMark` (provisional logo), `SocialIcon`, `ExternalLink`                                                                                                                                                       |
| Kept, not rendered                            | `BookingForm.astro` (reference form design; needs an authorized form service)                                                                                                                                       |
| Copy, links, contact details                  | `src/data/home.ts`                                                                                                                                                                                                  |
| Styles                                        | `src/styles/itstrue/tokens.css`, `fonts.css`, `home.css`                                                                                                                                                            |
| Fonts (self-hosted, SIL OFL)                  | `src/assets/fonts/`                                                                                                                                                                                                 |
| Images                                        | `public/images/home/`                                                                                                                                                                                               |

`home.css` contains only the rules from the handoff's reference stylesheet that match the built homepage (291 of 845), in their original order. It's about 28 KB, down from 234 KB. Anton and both texture images were unused and are not shipped.

## Images and approvals

| File                                         | Use                                                   | Status                                                                               |
| -------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `hero_smoke_1440.jpg`, `hero_smoke_2880.jpg` | Hero composite (srcset), byte-identical to the export | Rights verified and approved by the design lead (2026-10-31, reconfirmed 2026-11-27) |
| `home-duo-smiling-ALP05122.jpg`              | About portrait                                        | Same; the new preview uses the 1616 px original                                      |
| `podcast-duo-conversational-ALP05153.jpg`    | TwinWay portrait                                      | Same                                                                                 |
| `pk_sdb-9538.jpg`, `pk_sdb-9550.jpg`         | Spend DaT Bread concept images                        | Same                                                                                 |
| `pk_sdb-wordmark.jpg`                        | Spend DaT Bread wordmark crop                         | Same                                                                                 |
| `brand-moneytakers-logo-B036E93D.jpg`        | Moneytakers logo, unaltered                           | Same                                                                                 |

The parent mark is the design lead's **provisional** trace. The owner raster that spells "Entertainment" (singular) is not used.

## Raw photos and videos are not published

`public/photos/` and `public/videos/` hold the owner's working media (about 115 MB). Everything in `public/` is normally published, so `scripts/prune-unused-media.mjs` (an Astro integration registered in `astro.config.mjs`) removes from the build any file in those two folders that no built page, stylesheet or script refers to. A file a published page does use is kept. Nothing is deleted from the repository.

Currently nothing uses them, so the published site is about 1.2 MB. The homepage's own images live in `public/images/home/`.

**The repository is public.** Everything in those folders, including the photo marked withdrawn in the handoff (`113567A6-…jpeg`), can still be viewed and downloaded from GitHub, and stays in the git history. Excluding it from the website doesn't change that. To take material off GitHub it has to be removed from the repository and its history, or the repository made private.

## Navigation map as applied (proposal; needs design-lead confirmation)

Interior pages don't exist, so every link goes to a section on this page:

- **Header and drawer:** About → `#about`, Our Work → `#work`, Music → `#music`, Podcast & Media → `#twinway`, Acting → `#work`, Fashion → `#fashion`.
- **Work index:**
  - Acting, Modeling, Production & Engineering, Hosting and Brand Partnerships → `#book`
  - Dance & Tap → `#musical`
  - Music, Podcast & Radio and Fashion → their own sections
- **Footer:** Dance → `#musical`, Modeling and Acting → `#work`, TRAP TAP TWINS → `#musical`, Events → `#events`.
- **Omitted:** "Read the story" and "See the lookbook" (no such pages yet).
- **Booking:** the reference form is replaced with a contact panel: a "Request a Quote" email button plus `mailto:` and both `tel:` links. Nothing is collected or submitted.

## Copy changes from the reference

Internal review labels were removed or replaced, as listed in the handoff's `content/internal_labels_to_remove.md`:

- removed the review tags on Acting, Dance & Tap and Brand Partnerships
- shortened Fashion's tag to "In development"
- shortened the Moneytakers caption to "Moneytakers"
- removed the TwinWay episode note and the wordmark caption
- shortened the wordmark alt text to "Spend DaT Bread wordmark"
- shortened the Fashion note to "Concept images. Collection in development."

One footer line was added: "Pre-launch preview for owner review. Not the final website."

## Before any full launch

- larger portrait masters
- a corrected plural parent logo master and the final logo decision
- owner confirmation of the musical's date, age cap and description, the Baltimore address, both phone numbers, every social handle, and the "New York roots and a Baltimore foundation" line
- a booking backend or inbox, a privacy page, the domain and email routing
- sign-off on Spend DaT Bread's relationship to the parent identity
- analytics decision, backups, and testing on real iOS and Android devices, Safari, Firefox and screen readers

## Update 2026-11-27

Media rights and publication approval for the selected imagery are cleared by the design lead and are no longer launch blockers (see [design-handoff/asset-reconciliation.md](design-handoff/asset-reconciliation.md)). The approved favicon set is now used site-wide. The rebuilt homepage is at `/home-preview/`: [design-handoff/homepage-implementation.md](design-handoff/homepage-implementation.md).
