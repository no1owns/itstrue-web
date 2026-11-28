# Routes and redirects (Phase 8, 2026-11-28)

All addresses are relative to the site root: on staging that is `https://no1owns.github.io/itstrue-web/` (base path `/itstrue-web`); on a custom domain the base path is empty. Every internal link is built with `url()` (`src/lib/paths.ts`) so both work. Route switches live in `src/data/site.ts` (`FINAL_ROUTES = true`).

## Live pages

| Route        | Page                       | Source                  |
| ------------ | -------------------------- | ----------------------- |
| `/`          | Homepage (approved design) | `src/pages/index.astro` |
| `/about/`    | About                      | `about.astro`           |
| `/our-work/` | Our Work (canonical)       | `our-work.astro`        |
| `/music/`    | Moneytakers                | `music/index.astro`     |
| `/podcasts/` | TwinWay Podcast            | `podcasts/index.astro`  |
| `/shop/`     | It's True / Fashion        | `shop.astro`            |
| `/acting/`   | Acting                     | `acting.astro`          |
| `/dance/`    | Dance & Tap                | `dance.astro`           |
| `/modeling/` | Modeling                   | `modeling.astro`        |
| `/events/`   | Events & Press             | `events/index.astro`    |
| `/book/`     | Services & Booking         | `book.astro`            |
| `404.html`   | Page not found (noindex)   | `404.astro`             |

Homepage section anchors that other pages link to: `#follow` (footer "All channels", "Follow for updates"). Section ids on the homepage: `#work`, `#about`, `#music`, `#podcast`, `#fashion`, `#musical`, `#services`, `#follow`.

## Redirects (static pages: meta refresh, canonical to the destination, `noindex`, not in the sitemap)

| Old address                                        | Goes to      | Why                                                                               |
| -------------------------------------------------- | ------------ | --------------------------------------------------------------------------------- |
| `/home-preview/`                                   | `/`          | the approved homepage was reviewed here before promotion                          |
| `/entertainment/`                                  | `/our-work/` | first staging address of Our Work; `/our-work/` is canonical                      |
| `/contact/`                                        | `/book/`     | Services & Booking carries contact details and the form                           |
| `/epk/`                                            | `/events/`   | earlier press-kit page (old design) retired; press requests are on Events & Press |
| `/events/<slug>/`                                  | `/events/`   | older placeholder event pages (built in preview builds only)                      |
| `/music/releases/<slug>/`                          | `/music/`    | older placeholder release pages (preview builds only)                             |
| `/podcasts/<show>/`, `/podcasts/<show>/<episode>/` | `/podcasts/` | older placeholder show and episode pages (preview builds only)                    |

No redirect leads to another redirect. `npm run check:interior` fails on a missing stub, a wrong destination, a chain or a loop, and on any link in the site that points at a redirect or a legacy address.

## Booking links

`/book/` accepts `?type=` to preselect the inquiry type: `performance`, `hosting`, `acting`, `modeling`, `partnership`, `production`, `podcast`, `press`, `other` (unknown values are ignored). Links are built with `bookingHref(type)` in `src/data/site.ts`.

## Search indexing

Until `SITE_LIVE=true`, every page is `noindex` and `robots.txt` disallows all. When live, the sitemap lists the eleven pages above; redirect stubs and the 404 page stay `noindex`. See [launch-readiness.md](launch-readiness.md), section 4.

## Adding or changing a route

Add the page under `src/pages`, add a link in `src/data/site.ts`, add the route to `live` in `scripts/check-interior.mjs` and to `pages` in `scripts/check-seo.mjs`. For a retired address add a stub (copy `src/pages/contact.astro`) and an entry in the `redirects` table of `check-interior.mjs`. Old homepage source: commit `949a0fc` (the last commit before the promotion).
