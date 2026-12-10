# Search Engine Integration & Monitoring Guide

LeetCodeLearn ships with dynamic sitemaps, `robots.txt`, canonical tags, Open Graph/Twitter metadata, and JSON-LD structured data driven by environment variables.

## 1. Environment Variables

Copy `.env.example` to `.env` (or configure in your hosting dashboard):

```env
PUBLIC_SITE_URL=https://your-production-domain.com
PUBLIC_GSC_VERIFICATION=
PUBLIC_BING_VERIFICATION=
PUBLIC_GA4_ID=
```

- `PUBLIC_SITE_URL` controls `site` in `astro.config.mjs`, all `<link rel="canonical">` tags, Open Graph URLs, JSON-LD URLs, `robots.txt` `Sitemap:` directive, and all XML sitemap `<loc>` entries.
- Never commit `.env` or real tokens to Git.

## 2. Google Search Console (GSC)

1. Add a **Domain** or **URL prefix** property for `PUBLIC_SITE_URL`.
2. Either verify via DNS TXT record or paste the verification token into `PUBLIC_GSC_VERIFICATION` (automatically rendered as `<meta name="google-site-verification">` by `src/components/SeoHead.astro`).
3. Submit the sitemap index:
   - `https://your-production-domain.com/sitemap-index.xml`
4. Monitor weekly in GSC:
   - **Pages (Indexing)**: Indexed vs. submitted URLs, duplicate canonical warnings, and any unintended `404` or `noindex` pages.
   - **Performance**: Organic clicks, impressions, average CTR, and average position per problem/topic query.
   - **Core Web Vitals**: LCP, INP, and CLS on mobile and desktop.

## 3. Bing Webmaster Tools

1. Import your verified GSC property or add `PUBLIC_SITE_URL` directly.
2. Paste the Bing meta verification token into `PUBLIC_BING_VERIFICATION` (`<meta name="msvalidate.01">`).
3. Submit `https://your-production-domain.com/sitemap-index.xml`.

## 4. Google Analytics 4 (GA4)

1. Create a GA4 Web Data Stream and copy the Measurement ID (`G-...`).
2. Set `PUBLIC_GA4_ID=G-...` in your production environment. `SeoHead.astro` injects the `gtag.js` snippet only when `PUBLIC_GA4_ID` is defined.
3. Track organic landing page performance under **Reports → Acquisition → Traffic acquisition** filtered by `Organic Search`.
