// Web app manifest. Generated so icon and start URLs carry the deployment base
// path (the GitHub Pages project URL has one, a custom domain does not).
import type { APIRoute } from 'astro';
import { url } from '../lib/paths';

export const GET: APIRoute = () => {
  const manifest = {
    name: 'It’s True Entertainments',
    short_name: 'It’s True',
    description:
      'Acting, modeling, dance, music, hosting, production, podcast and fashion from Twin Chino and Twin Casso.',
    start_url: url('/'),
    scope: url('/'),
    display: 'browser',
    background_color: '#101011',
    theme_color: '#101011',
    icons: [
      { src: url('/icon-192.png'), sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: url('/icon-512.png'), sizes: '512x512', type: 'image/png', purpose: 'any' },
    ],
  };
  return new Response(JSON.stringify(manifest, null, 2) + '\n', {
    headers: { 'Content-Type': 'application/manifest+json' },
  });
};
