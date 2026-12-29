import { ALL_CREATORS } from '#lib/creators.js';
import type { RequestHandler } from './$types';

const STATIC_PATHS = ['/', '/players', '/creators', '/events'];

export const GET: RequestHandler = ({ url }) => {
  const paths = [
    ...STATIC_PATHS,
    ...ALL_CREATORS.map((creator) => `/creator/${creator.username}`)
  ];

  const urls = paths
    .map((path) => `  <url><loc>${new URL(path, url.origin).toString()}</loc></url>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600'
    }
  });
};
