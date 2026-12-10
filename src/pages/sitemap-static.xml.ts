import type { APIRoute } from 'astro';
import { renderUrlSet } from '../lib/sitemapXml';

export const GET: APIRoute = () => {
  return renderUrlSet([
    { path: '/', changefreq: 'weekly', priority: '1.0' },
    { path: '/problems/', changefreq: 'weekly', priority: '0.9' },
    { path: '/topics/', changefreq: 'weekly', priority: '0.8' },
    { path: '/languages/', changefreq: 'monthly', priority: '0.8' },
    { path: '/about/', changefreq: 'monthly', priority: '0.5' },
    { path: '/contact/', changefreq: 'monthly', priority: '0.4' },
  ]);
};
