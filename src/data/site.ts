// Navigation and shared link data for the It's True Entertainments site
// (Figma navigation 320:112 / 324:448 / 558:1571 / 558:1576, footer 508:3681).
//
// Every interior page is implemented and the complete route map is validated
// (npm run check:interior), so FINAL_ROUTES is on: each link goes to its final route
// (About, Our Work at /our-work/, Moneytakers, TwinWay, It's True fashion, Acting,
// Dance & Tap, Modeling, Events & Press, Services & Booking). Phase 8 promoted the
// approved homepage to "/". If a future page is not ready, set FINAL_ROUTES to false:
// its link then falls back to the matching section of the homepage (an absolute path,
// so it also works from the interior pages). Nothing points at a redirect, a legacy
// page or a 404.
import { url } from '../lib/paths';

export const FINAL_ROUTES = true;

/** A section of the homepage, as an absolute link usable from any page (e.g. homeSection('#follow')). */
export const homeSection = (anchor: string) => `${url('/')}${anchor}`;

/** Link to a page: its final route, or (only while FINAL_ROUTES is false) the matching homepage section. */
const to = (finalPath: string, interimAnchor: string) => (FINAL_ROUTES ? url(finalPath) : homeSection(interimAnchor));

export interface NavLink {
  label: string;
  href: string;
}

export const nav = {
  about: { label: 'About', href: to('/about/', '#about') },
  work: {
    label: 'Our Work',
    items: [
      { label: 'Our Work / Overview', href: to('/our-work/', '#work') },
      { label: 'Acting', href: to('/acting/', '#work') },
      { label: 'Dance & Tap', href: to('/dance/', '#musical') },
      { label: 'Modeling', href: to('/modeling/', '#work') },
    ] satisfies NavLink[],
  },
  brands: {
    label: 'Brands',
    items: [
      { label: 'Moneytakers', href: to('/music/', '#music') },
      { label: 'TwinWay Podcast', href: to('/podcasts/', '#podcast') },
      { label: 'It’s True / Fashion', href: to('/shop/', '#fashion') },
    ] satisfies NavLink[],
  },
  events: { label: 'Events & Press', href: to('/events/', '#follow') },
  book: { label: 'Book the Twins', href: to('/book/', '#services') },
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
  { label: 'Our Work', href: to('/our-work/', '#work') },
  { label: 'Moneytakers', href: to('/music/', '#music') },
  { label: 'TwinWay Podcast', href: to('/podcasts/', '#podcast') },
  { label: 'It’s True', href: to('/shop/', '#fashion') },
  { label: 'Services & Contact', href: to('/book/', '#services') },
  nav.events,
  { label: 'Acting', href: to('/acting/', '#work') },
  { label: 'Dance & Tap', href: to('/dance/', '#musical') },
  { label: 'Modeling', href: to('/modeling/', '#work') },
];

export const footerExplore: NavLink[] = [
  nav.about,
  { label: 'Our Work', href: to('/our-work/', '#work') },
  { label: 'Acting', href: to('/acting/', '#work') },
  { label: 'Dance & Tap', href: to('/dance/', '#musical') },
  { label: 'Modeling', href: to('/modeling/', '#work') },
  nav.events,
];

export const footerBrands: NavLink[] = [
  { label: 'Moneytakers', href: to('/music/', '#music') },
  { label: 'TwinWay Podcast', href: to('/podcasts/', '#podcast') },
  { label: 'It’s True / Spend Dat Bread', href: to('/shop/', '#fashion') },
  { label: 'Trap Tap Twins', href: to('/dance/', '#musical') },
];
