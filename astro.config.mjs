import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

const siteUrl = process.env.PUBLIC_SITE_URL || 'https://leetcodelearn.example';

export default defineConfig({
  site: siteUrl,
  trailingSlash: 'always',
  integrations: [react()],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
});
