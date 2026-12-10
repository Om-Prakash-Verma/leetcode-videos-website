import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { renderUrlSet } from '../lib/sitemapXml';

export const GET: APIRoute = async () => {
  const problems = await getCollection('problems');
  return renderUrlSet(
    problems.map((p) => ({
      path: `/problems/${p.id}/`,
      lastmod: p.data.updatedAt ?? p.data.publishedAt,
      changefreq: 'monthly',
      priority: '0.9',
    })),
  );
};
