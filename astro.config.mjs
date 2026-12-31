// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.javier25cr.dev',
  trailingSlash: 'always',
  i18n: { locales: ['es', 'en'], defaultLocale: 'es' },
  // El CSS pesa unos 9 KB: dentro del HTML evita una petición que retrasa el primer pintado.
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
  integrations: [sitemap()],
});
