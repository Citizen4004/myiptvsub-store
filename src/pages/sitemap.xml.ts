import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { BLOG_CATEGORIES } from '../data/blogCategories';
import { ALL_BLOG_POSTS } from '../data/blogPosts';

const CORE_PATHS = [
  '/',
  '/usa-iptv-channels-list/',
  '/usa-iptv-player-setup-guide/',
  '/iptv-usa-faqs/',
  '/about-us/',
  '/contact-us/',
  '/refund-policy/',
  '/terms-of-service/',
  '/privacy-policy/',
  '/blog/',
];

export const GET: APIRoute = () => {
  const urls: { loc: string; lastmod: string }[] = [];

  for (const p of CORE_PATHS) {
    urls.push({
      loc: `${SITE.url}${p}`,
      lastmod: SITE.dateModified,
    });
  }

  for (const cat of BLOG_CATEGORIES) {
    urls.push({
      loc: `${SITE.url}/blog/category/${cat.slug}/`,
      lastmod: SITE.dateModified,
    });
  }

  for (const post of ALL_BLOG_POSTS) {
    urls.push({
      loc: `${SITE.url}/blog/${post.slug}/`,
      lastmod: post.dateModified,
    });
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
