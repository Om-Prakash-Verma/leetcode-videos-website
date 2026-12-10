export const SITE = {
  name: 'LeetCodeLearn',
  tagline: 'Understand Coding Problems Step by Step',
  url: (import.meta.env.PUBLIC_SITE_URL || 'https://leetcodelearn.example').replace(/\/+$/, ''),
  description:
    'Understand LeetCode problems in simple English—step from a basic starter idea to the fastest solution with interactive dry-runs, videos, and 4-language code.',
  defaultKeywords: [
    'LeetCodeLearn',
    'LeetCode solutions explained',
    'DSA step by step',
    'brute force to optimal',
    'coding interview prep',
  ],
  logo: '/images/logo-mark.png',
  defaultImage: '/images/hero-coder.jpg',
  locale: 'en_US',
  language: 'en',
} as const;

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function normalizePath(pathname: string): string {
  const clean = pathname.split('?')[0].split('#')[0] || '/';
  if (clean === '/') return '/';
  if (/\.[a-z0-9]+$/i.test(clean)) return clean;
  return `${clean.replace(/\/+$/, '')}/`;
}

export function canonicalUrl(pathname: string): string {
  return `${SITE.url}${normalizePath(pathname)}`;
}

export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE.url}${normalized}`;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    url: SITE.url,
    logo: absoluteUrl(SITE.logo),
    description: SITE.description,
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: SITE.url,
    inLanguage: SITE.language,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE.url}/problems/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function collectionPageSchema(opts: {
  name: string;
  description: string;
  path: string;
  items: Array<{ name: string; path: string }>;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: opts.name,
    description: opts.description,
    url: canonicalUrl(opts.path),
    inLanguage: SITE.language,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: opts.items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        url: canonicalUrl(item.path),
      })),
    },
  };
}

export function techArticleSchema(opts: {
  headline: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
  proficiencyLevel?: string;
  keywords?: string[];
  aboutTopics?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: opts.headline,
    description: opts.description,
    url: canonicalUrl(opts.path),
    mainEntityOfPage: canonicalUrl(opts.path),
    inLanguage: SITE.language,
    image: absoluteUrl(SITE.defaultImage),
    proficiencyLevel: opts.proficiencyLevel || 'Beginner',
    ...(opts.datePublished ? { datePublished: opts.datePublished } : {}),
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
    ...(opts.keywords?.length ? { keywords: opts.keywords.join(', ') } : {}),
    ...(opts.aboutTopics?.length
      ? {
          about: opts.aboutTopics.map((topic) => ({
            '@type': 'DefinedTerm',
            name: topic,
          })),
        }
      : {}),
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.url,
    },
    author: {
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.url,
    },
  };
}

export function videoObjectSchema(opts: {
  name: string;
  description: string;
  youtubeId: string;
  uploadDate?: string;
  durationIso?: string;
  embedPath: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: opts.name,
    description: opts.description,
    thumbnailUrl: [`https://i.ytimg.com/vi/${opts.youtubeId}/hqdefault.jpg`],
    embedUrl: `https://www.youtube.com/embed/${opts.youtubeId}`,
    contentUrl: `https://www.youtube.com/watch?v=${opts.youtubeId}`,
    ...(opts.uploadDate ? { uploadDate: opts.uploadDate } : {}),
    ...(opts.durationIso ? { duration: opts.durationIso } : {}),
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.url,
    },
    mainEntityOfPage: canonicalUrl(opts.embedPath),
  };
}
