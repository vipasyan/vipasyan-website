import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.SITE_URL || 'https://vipasyan.pages.dev';

export default defineConfig({
  site,
  base: '/',
  integrations: [sitemap()],
});
