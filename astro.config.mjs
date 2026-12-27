import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://deresys.com.tr',
  // Taslak sayfalar sitemap dışında
  integrations: [sitemap({ filter: (page) => !/\/(urunler|en\/products)\/$/.test(page) })],
  build: {
    format: 'directory',
    // Satır içi CSS üretme — CSP'de style-src 'unsafe-inline' gerekmesin
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      // Satır içi <script> üretme — CSP'de script-src 'unsafe-inline' gerekmesin
      assetsInlineLimit: 0,
    },
  },
});
