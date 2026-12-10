import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

const siteUrl = process.env.PUBLIC_SITE_URL || 'https://leetcodelearn.example';

export default defineConfig({
  site: siteUrl,
  trailingSlash: 'always',
  server: {
    headers: {
      'X-Robots-Tag': 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    },
  },
  integrations: [react()],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
});
