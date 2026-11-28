// Navigation and shared link data for the It's True Entertainments site
// (Figma navigation 320:112 / 324:448 / 558:1571 / 558:1576, footer 508:3681).
//
// Routes are switched on one page at a time. A link is "live" once its page
// is implemented. As of Phase 6 every interior page is live: About, Our Work
// (/our-work/), Moneytakers, TwinWay, It's True fashion, Acting, Dance & Tap,
// Modeling, Events & Press and Services & Booking. The interim mechanism (a link
// to the matching section of the homepage preview, written as an absolute path)
// remains for anything added later. Nothing points at the old placeholder pages
// or a 404. Set FINAL_ROUTES to true only when the complete route map has been
// validated (npm run check:interior) and approved.
import { url } from '../lib/paths';

export const FINAL_ROUTES = false;

const PREVIEW = '/home-preview/';

/** A section of the homepage preview, as an absolute link usable from any page. */
export const previewSection = (anchor: string) => `${url(PREVIEW)}${anchor}`;

/** Link to a page: its final route once live (or when FINAL_ROUTES), else the interim homepage section. */
const to = (finalPath: string, interimAnchor: string, live = false) =>
  FINAL_ROUTES || live ? url(finalPath) : previewSection(interimAnchor);

export interface NavLink {
  label: string;
  href: string;
}

export const nav = {
  about: { label: 'About', href: to('/about/', '#about', true) },
  work: {
    label: 'Our Work',
    items: [
      { label: 'Our Work / Overview', href: to('/our-work/', '#work', true) },
      { label: 'Acting', href: to('/acting/', '#work', true) },
      { label: 'Dance & Tap', href: to('/dance/', '#musical', true) },
      { label: 'Modeling', href: to('/modeling/', '#work', true) },
    ] satisfies NavLink[],
  },
  brands: {
    label: 'Brands',
    items: [
      { label: 'Moneytakers', href: to('/music/', '#music', true) },
      { label: 'TwinWay Podcast', href: to('/podcasts/', '#podcast', true) },
      { label: 'It’s True / Fashion', href: to('/shop/', '#fashion', true) },
    ] satisfies NavLink[],
  },
  events: { label: 'Events & Press', href: to('/events/', '#follow', true) },
  book: { label: 'Book the Twins', href: to('/book/', '#services', true) },
};

/**
 * The booking page, optionally preselecting an inquiry type (?type=press). The
 * query goes before any #fragment, so it also works while the link is still the
 * interim homepage section.
 */
export const bookingHref = (type?: string) => {
  if (!type) return nav.book.href;
  const [path, hash] = nav.book.href.split('#');
  return `${path}?type=${encodeURIComponent(type)}${hash ? `#${hash}` : ''}`;
};

/** Mobile menu order, Figma 324:448. */
export const mobileMenu: NavLink[] = [
  nav.about,
  { label: 'Our Work', href: to('/our-work/', '#work', true) },
  { label: 'Moneytakers', href: to('/music/', '#music', true) },
  { label: 'TwinWay Podcast', href: to('/podcasts/', '#podcast', true) },
  { label: 'It’s True', href: to('/shop/', '#fashion', true) },
  { label: 'Services & Contact', href: to('/book/', '#services', true) },
  nav.events,
  { label: 'Acting', href: to('/acting/', '#work', true) },
  { label: 'Dance & Tap', href: to('/dance/', '#musical', true) },
  { label: 'Modeling', href: to('/modeling/', '#work', true) },
];

export const footerExplore: NavLink[] = [
  nav.about,
  { label: 'Our Work', href: to('/our-work/', '#work', true) },
  { label: 'Acting', href: to('/acting/', '#work', true) },
  { label: 'Dance & Tap', href: to('/dance/', '#musical', true) },
  { label: 'Modeling', href: to('/modeling/', '#work', true) },
  nav.events,
];

export const footerBrands: NavLink[] = [
  { label: 'Moneytakers', href: to('/music/', '#music', true) },
  { label: 'TwinWay Podcast', href: to('/podcasts/', '#podcast', true) },
  { label: 'It’s True / Spend Dat Bread', href: to('/shop/', '#fashion', true) },
  { label: 'Trap Tap Twins', href: to('/dance/', '#musical', true) },
];
