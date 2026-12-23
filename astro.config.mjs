import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// [SHREYA: domain] The real address is not chosen yet (DESIGN.md section 15, item 3).
// A host sets SITE_URL at build time, for example https://shreya-setty.github.io.
const site = process.env.SITE_URL || 'https://example.invalid';

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: {
    // Stylesheets and scripts stay in files, so the Content Security Policy
    // can refuse inline scripts (docs/QUALITY.md section 1).
    inlineStylesheets: 'never',
  },
  vite: {
    build: { assetsInlineLimit: 0 },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/dev/') && !page.includes('/404'),
    }),
  ],
  devToolbar: { enabled: false },
});
