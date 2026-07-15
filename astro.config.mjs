import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.tothambiental.com.br',
  integrations: [sitemap()],
  compressHTML: true,
});
