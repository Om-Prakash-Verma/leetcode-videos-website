import { canonicalUrl } from './seo';

export interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: 'daily' | 'weekly' | 'monthly';
  priority?: string;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function renderUrlSet(entries: SitemapEntry[]): Response {
  const urls = entries
    .map((e) => {
      const loc = escapeXml(canonicalUrl(e.path));
      const lastmod = e.lastmod ? `<lastmod>${escapeXml(e.lastmod)}</lastmod>` : '';
      const changefreq = e.changefreq ? `<changefreq>${e.changefreq}</changefreq>` : '';
      const priority = e.priority ? `<priority>${e.priority}</priority>` : '';
      return `<url><loc>${loc}</loc>${lastmod}${changefreq}${priority}</url>`;
    })
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>\n`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}

export function renderSitemapIndex(sitemaps: Array<{ path: string; lastmod?: string }>): Response {
  const items = sitemaps
    .map((s) => {
      const loc = escapeXml(canonicalUrl(s.path));
      const lastmod = s.lastmod ? `<lastmod>${escapeXml(s.lastmod)}</lastmod>` : '';
      return `<sitemap><loc>${loc}</loc>${lastmod}</sitemap>`;
    })
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${items}</sitemapindex>\n`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
