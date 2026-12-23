import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { empresa } from './src/datos/empresa.js';

const vistaPrevia = process.env.VISTA_PREVIA === 'si';

export default defineConfig({
  site: vistaPrevia ? 'https://josealfaro7.github.io' : empresa.dominio,
  base: vistaPrevia ? '/ceatri' : '/',
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
  vite: { plugins: [tailwindcss()] },
});
