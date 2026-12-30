import { defineConfig } from 'astro/config';

// SITE_URL dan BASE_PATH diisi saat deploy, misalnya BASE_PATH=/campaign untuk GitHub Pages.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  devToolbar: { enabled: false },
});
