// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The Anchor Index — Public Information Digest
// Static-first by design: no server, no database. See README.md.
export default defineConfig({
  site: 'https://publicinfo.dpdns.org',
  integrations: [sitemap()],
  build: {
    format: 'directory',
  },
});
