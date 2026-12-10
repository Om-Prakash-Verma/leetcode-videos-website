import type { APIRoute } from 'astro';
import { renderSitemapIndex } from '../lib/sitemapXml';

export const GET: APIRoute = () => {
  return renderSitemapIndex([
    { path: '/sitemap-static.xml' },
    { path: '/sitemap-problems.xml' },
    { path: '/sitemap-topics.xml' },
    { path: '/sitemap-languages.xml' },
    { path: '/sitemap-guides.xml' },
  ]);
};
