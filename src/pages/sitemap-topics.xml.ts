import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { slugify } from '../lib/seo';
import { renderUrlSet } from '../lib/sitemapXml';

export const GET: APIRoute = async () => {
  const problems = await getCollection('problems');
  const topicSlugs = Array.from(
    new Set(problems.flatMap((p) => p.data.topics.map((t) => slugify(t)))),
  ).sort();

  return renderUrlSet(
    topicSlugs.map((slug) => ({
      path: `/topics/${slug}/`,
      changefreq: 'weekly',
      priority: '0.7',
    })),
  );
};
