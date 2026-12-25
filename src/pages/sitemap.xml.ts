import type { APIRoute } from 'astro';
import { getAllPosts } from '../lib/sanity';

const SITE_URL = 'https://wellnessthesis.com';

const STATIC_PATHS = [
  '/',
  '/about/',
  '/contact/',
  '/privacy-policy/',
  '/affiliate-disclosure/',
];

const escapeXml = (value: string): string =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');

export const GET: APIRoute = async () => {
  const posts = await getAllPosts();

  const staticEntries = STATIC_PATHS.map((path) => ({
    loc: new URL(path, SITE_URL).href,
    lastmod: null as string | null,
  }));

  const postEntries = posts.map((post) => ({
    loc: new URL(`/post/${post.slug}/`, SITE_URL).href,
    lastmod: post.publishedAt
      ? new Date(post.publishedAt).toISOString().split('T')[0]
      : null,
  }));

  const urls = [...staticEntries, ...postEntries]
    .map(
      ({ loc, lastmod }) =>
        `  <url>\n    <loc>${escapeXml(loc)}</loc>${
          lastmod ? `\n    <lastmod>${escapeXml(lastmod)}</lastmod>` : ''
        }\n  </url>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
