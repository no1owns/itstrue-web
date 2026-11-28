// Content for the interior pages (Phase 4, batch 01). Everything here is copied
// from the current Figma frames (file bvX57yxJtz0jk28wVliaT5): About 344:98,
// Our Work 347:281, Moneytakers 350:382, or from the verified owner links in
// ./home.ts. Release titles, years and Apple Music links are as written in
// Figma; they are not independently verified (see docs/open-items.md).
import { channels } from './home';
import { bookingHref } from './site';
import { url } from '../lib/paths';

/** Our Work, desktop 511:1390 / mobile 537:1511. Nine disciplines. */
export interface Discipline {
  title: string;
  text: string;
  /** Where the card leads. Only implemented pages or real homepage sections; otherwise the booking pathway. */
  href: string;
  /** "Explore" when the card leads to content, "Inquire" when it leads to booking. */
  action: 'Explore' | 'Inquire';
}

export const disciplines: Discipline[] = [
  {
    title: 'Music',
    text: 'Recording, live music and the Moneytakers catalog.',
    href: url('/music/'),
    action: 'Explore',
  },
  {
    title: 'Acting',
    text: 'Screen and stage work, casting and performance.',
    href: url('/acting/'),
    action: 'Explore',
  },
  {
    title: 'Dance & Tap',
    text: 'Tap, hip-hop and live performance.',
    href: url('/dance/'),
    action: 'Explore',
  },
  { title: 'Modeling', text: 'Individual and duo fashion portfolios.', href: url('/modeling/'), action: 'Explore' },
  {
    title: 'Fashion',
    text: 'It’s True / Spend Dat Bread lookbook.',
    href: url('/shop/'),
    action: 'Explore',
  },
  {
    title: 'Podcast & Radio',
    text: 'TwinWay conversations and media appearances.',
    href: url('/podcasts/'),
    action: 'Explore',
  },
  {
    title: 'Production & Engineering',
    text: 'Music production and engineering inquiries.',
    href: bookingHref('production'),
    action: 'Inquire',
  },
  {
    title: 'Artist Development',
    text: 'Development and management inquiries.',
    href: bookingHref('production'),
    action: 'Inquire',
  },
  {
    title: 'Live Events & Hosting',
    text: 'Performances, hosting and appearances.',
    href: bookingHref('hosting'),
    action: 'Inquire',
  },
];

/** Moneytakers catalog, Figma 358:3708 (nine featured singles, newest first). */
export interface Release {
  title: string;
  year: string;
  /** Apple Music page for this release, from the Figma link. */
  appleMusic: string;
  /** public/images/site/<cover>-{340,632}.webp */
  cover: string;
}

export const releases: Release[] = [
  {
    title: 'Sugar Honey Ice Tea (S.H.I.T)',
    year: '2026',
    appleMusic: 'https://music.apple.com/us/album/sugar-honey-ice-tea-s-h-i-t-single/1894847161',
    cover: 'cover-sugar-honey-ice-tea',
  },
  {
    title: 'MEGATRON',
    year: '2025',
    appleMusic: 'https://music.apple.com/us/album/megatron-single/1848491218',
    cover: 'cover-megatron',
  },
  {
    title: 'Julio',
    year: '2025',
    appleMusic: 'https://music.apple.com/us/album/julio-single/1841899487',
    cover: 'cover-julio',
  },
  {
    title: 'Different',
    year: '2025',
    appleMusic: 'https://music.apple.com/us/album/different-single/1839319963',
    cover: 'cover-different',
  },
  {
    title: 'BAG ON IT',
    year: '2025',
    appleMusic: 'https://music.apple.com/us/album/bag-on-it-single/1835457166',
    cover: 'cover-bag-on-it',
  },
  {
    title: 'Patwah',
    year: '2024',
    appleMusic: 'https://music.apple.com/us/album/patwah-single/1784110768',
    cover: 'cover-patwah',
  },
  {
    title: 'Bosses Are Made B.A.M',
    year: '2024',
    appleMusic: 'https://music.apple.com/us/album/bosses-are-made-b-a-m-single/1744945538',
    cover: 'cover-bosses-are-made',
  },
  {
    title: 'New New',
    year: '2020',
    appleMusic: 'https://music.apple.com/us/album/new-new-single/1535234883',
    cover: 'cover-new-new',
  },
  {
    title: 'Bring It',
    year: '2018',
    appleMusic: 'https://music.apple.com/us/album/bring-it-single/1390704817',
    cover: 'cover-bring-it',
  },
];

/** Official artist channels, owner-supplied (channels.moneytakers). */
export const listenOn = [
  { label: 'Spotify', href: channels.moneytakers.spotify },
  { label: 'Apple Music', href: channels.moneytakers.appleMusic },
  { label: 'YouTube', href: channels.moneytakers.youtube },
] as const;

/**
 * Music videos, Figma 511:1425. `href` is the verified direct URL of the video
 * on the platform where it is published. Neither URL could be verified
 * (2026-11-28): the YouTube channel is not reachable from the build
 * environment, public web search finds nothing for either title, and no URL
 * is recorded in Figma, the repository or the owner brief. Until the owner
 * supplies them, `href` stays unset and the card opens the channel's videos
 * page, labelled as such. Set `href` (and `where`) when a URL is verified.
 * Open question: whether "S.H.I.T." appeared on KSAL Empire Channel 2 rather
 * than the Moneytakers channel; that is unverified and not stated on the site.
 */
export const videosPage = `${channels.moneytakers.youtube}/videos`;
export const videos = [
  {
    key: 'money-takers',
    poster: { name: 'poster-money-takers', widths: [455, 910], width: 910, height: 512 },
    title: ['Money', 'Takers'],
    label: 'Money Takers',
    href: undefined as string | undefined,
    where: undefined as string | undefined,
    alt: 'Two men standing in a parking lot, a still from the Money Takers music video',
  },
  {
    key: 'shit',
    poster: { name: 'poster-shit', widths: [568], width: 568, height: 320 },
    title: ['S.H.I.T.'],
    label: 'S.H.I.T.',
    href: undefined as string | undefined,
    where: undefined as string | undefined,
    alt: 'An aerial still of a street, from the S.H.I.T. music video',
  },
];
