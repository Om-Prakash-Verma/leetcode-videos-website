import type { APIRoute } from 'astro';
import { GUIDES_META } from '../lib/dsaTaxonomy';
import { renderUrlSet } from '../lib/sitemapXml';

export const GET: APIRoute = () => {
  return renderUrlSet(
    GUIDES_META.map((g) => ({
      path: g.path,
      changefreq: 'monthly',
      priority: '0.7',
    })),
  );
};
