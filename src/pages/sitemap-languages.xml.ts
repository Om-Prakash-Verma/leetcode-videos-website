import type { APIRoute } from 'astro';
import { LANGUAGES_META } from '../lib/dsaTaxonomy';
import { renderUrlSet } from '../lib/sitemapXml';

export const GET: APIRoute = () => {
  return renderUrlSet(
    Object.keys(LANGUAGES_META).map((slug) => ({
      path: `/languages/${slug}/`,
      changefreq: 'monthly',
      priority: '0.7',
    })),
  );
};
