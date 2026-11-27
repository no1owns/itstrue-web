// Navigation and shared link data for the It's True Entertainments site
// (Figma navigation 320:112 / 324:448 / 558:1571 / 558:1576, footer 508:3681).
//
// Interior pages are not built yet. While FINAL_ROUTES is false every link
// points at the matching section of the homepage so nothing leads to the old
// placeholder pages or a 404. Flip it when the interior pages are approved.
import { url } from '../lib/paths';

export const FINAL_ROUTES = false;

/** Final route (from the Figma page register) or its interim homepage anchor. */
const to = (finalPath: string, interim: string) => (FINAL_ROUTES ? url(finalPath) : interim);

export interface NavLink {
  label: string;
  href: string;
}

export const nav = {
  about: { label: 'About', href: to('/about/', '#about') },
  work: {
    label: 'Our Work',
    items: [
      { label: 'Our Work / Overview', href: to('/entertainment/', '#work') },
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

/** Mobile menu order, Figma 324:448. */
export const mobileMenu: NavLink[] = [
  nav.about,
  { label: 'Our Work', href: to('/entertainment/', '#work') },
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
  { label: 'Our Work', href: to('/entertainment/', '#work') },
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
