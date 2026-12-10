# SEO Maintenance & Growth Instructions (Agent Reference)

Read this file alongside `PROBLEM_SETUP.md` before adding new problems, topic hubs, language pages, guides, or routes.

## 1. Core SEO Architecture (Already Built)

- **Central SEO Helpers**: `src/lib/seo.ts`
  - `SITE`, `slugify()`, `normalizePath()`, `canonicalUrl()`, `absoluteUrl()`
  - JSON-LD builders: `organizationSchema()`, `websiteSchema()`, `breadcrumbSchema()`, `collectionPageSchema()`, `techArticleSchema()`, `videoObjectSchema()`
- **Head Component**: `src/components/SeoHead.astro` (wired into `src/layouts/BaseLayout.astro`)
  - Renders `<title>`, `<meta name="description">`, `<meta name="keywords">`, `<meta name="author">`, `<meta name="publisher">`, `<link rel="canonical">`, `robots` directives, Open Graph, Twitter/X Cards, optional verification meta tags (`PUBLIC_GSC_VERIFICATION`, `PUBLIC_BING_VERIFICATION`), optional GA4 (`PUBLIC_GA4_ID`), and JSON-LD `<script type="application/ld+json">`.
- **HTTP `X-Robots-Tag` Headers**: Configured in `astro.config.mjs` (`server.headers` for dev/preview), `public/_headers` (Cloudflare Pages / Netlify), and `vercel.json` (Vercel) — emitting `index, follow...` globally and `noindex, follow` on `/404.html`.
- **URL & Trailing-Slash Policy**: `astro.config.mjs` enforces `trailingSlash: 'always'`. Always use trailing slashes on internal links (e.g. `/problems/two-sum/`, `/topics/array/`, `/guides/time-complexity/`).
- **Dynamic Sitemaps & Robots**:
  - `src/pages/sitemap-index.xml.ts` → indexes `sitemap-static.xml`, `sitemap-problems.xml`, `sitemap-topics.xml`, `sitemap-languages.xml`, `sitemap-guides.xml`.
  - `src/pages/robots.txt.ts` → disallows `/*?q=*`, `/api/`, `/admin/`; references `/sitemap-index.xml`.

---

## 2. Checklist When Adding a New Problem

1. **Populate SEO fields in `src/content/problems/<slug>.json`** (validated by `src/content.config.ts`):
   - `seoTitle`: Unique search-focused title (e.g., `"Two Sum LeetCode Solution — Brute Force, Better & Optimal Explained"`).
   - `seoDescription`: Compelling 140–160 char description in **the simplest plain English** (no Big-O math jargon) explaining what the user gets (starter idea → fastest solution, dry-runs, video, 4-language code).
   - Pass targeted `keywords` to `BaseLayout` on every new route (automatically derived from `title`, `topics`, and languages on `/problems/[slug]/`).
   - `publishedAt` / `updatedAt`: ISO dates (`"YYYY-MM-DD"`) — drives `TechArticle` schema and `<lastmod>` in `sitemap-problems.xml`.
   - `videoTitle`: Descriptive title for `VideoObject` schema (only emitted when `youtubeId` is non-empty).
   - `relatedSlugs`: 1–3 genuinely related problem slugs for contextual internal links.
   - `faqs`: 2–3 real beginner questions & plain-English answers (displayed visibly on the page).
2. **Register new topics in `src/lib/dsaTaxonomy.ts` (`TOPICS_META`)**:
   - If a problem introduces a topic not yet in `TOPICS_META` (using `slugify(topic)`), add its `summary`, `whenToUse`, `keyPatterns`, and `relatedGuides` so `/topics/<slug>/` has substantial educational content, not just a bare list.
3. **Keep Static HTML Crawlable**:
   - Never rely only on React islands for text that search engines must index. `src/pages/problems/[slug].astro` renders all approaches, complexity pills, FAQs, and internal links in static HTML below the Bento Board.

---

## 3. Checklist When Adding New Routes or Guides

- Always wrap pages in `BaseLayout` and pass `title`, `description`, `canonicalPath`, and `schemas` (`breadcrumbSchema` + page-appropriate schema).
- Pass `noindex={true}` for utility/error pages (like `src/pages/404.astro`) and exclude them from all sitemaps.
- Add new static routes or guides to `src/lib/dsaTaxonomy.ts` (`GUIDES_META`) or `src/pages/sitemap-static.xml.ts` AND link them from the footer or a hub page so no page is orphaned.
- Never create empty topic/tag pages, fabricated authors/ratings/reviews, or duplicate URLs targeting identical search intent.

---

## 4. Environment & Verification

- Keep `.env.example` updated if new `PUBLIC_*` SEO/analytics variables are introduced.
- Never hardcode verification tokens, API keys, or analytics IDs in source files.
- See `SEO_INTEGRATION.md` for Google Search Console, Bing Webmaster Tools, and GA4 setup.
