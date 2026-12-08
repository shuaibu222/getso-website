import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/data/site.ts';

export default defineConfig({
  site: site.url,
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404/'),
      i18n: { defaultLocale: 'ha', locales: { ha: 'ha', en: 'en', ar: 'ar' } },
    }),
  ],
  build: { inlineStylesheets: 'auto' },
});
