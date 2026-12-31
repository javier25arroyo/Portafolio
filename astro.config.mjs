// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.javier25cr.dev',
  trailingSlash: 'always',
  i18n: { locales: ['es', 'en'], defaultLocale: 'es' },
  // El CSS pesa unos 9 KB: dentro del HTML evita una petición que retrasa el primer pintado.
  build: { inlineStylesheets: 'always' },
  // Conserva los espacios entre elementos; el valor por defecto de Astro 7 los quita.
  compressHTML: true,
  // Sin esto, Vite 8 escribe las media queries como «width<=799px», que Safari anterior a 16.4 no entiende.
  vite: { build: { cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16', 'ios16'] } },
  devToolbar: { enabled: false },
  integrations: [sitemap()],
});
