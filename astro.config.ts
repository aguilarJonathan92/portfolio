import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { site } from './src/config/site';

export default defineConfig({
  site: site.url,
  integrations: [sitemap({ filter: (page) => !page.endsWith('/gracias/') })],
  vite: { plugins: [tailwindcss()] },
});
