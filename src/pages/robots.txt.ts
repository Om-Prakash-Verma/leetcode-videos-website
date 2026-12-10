import type { APIRoute } from 'astro';
import { canonicalUrl } from '../lib/seo';

export const GET: APIRoute = () => {
  const sitemapUrl = canonicalUrl('/sitemap-index.xml');
  const body = [
    'User-agent: *',
    'Allow: /',
    'Allow: /problems/',
    'Allow: /topics/',
    'Allow: /languages/',
    'Allow: /guides/',
    'Allow: /images/',
    'Disallow: /*?q=*',
    'Disallow: /api/',
    'Disallow: /admin/',
    '',
    `Sitemap: ${sitemapUrl}`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
