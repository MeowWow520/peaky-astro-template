
// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Production URL.
  site: 'https://app.efl.meowwow520.moe',

  output: 'static',

  // Astro integrations.
  integrations: [
    react(),
    sitemap({
      filter: (page) =>
        !/\/404(?:\.html)?\/?$/.test(
          new URL(page).pathname
        ),
    }),
  ],

  trailingSlash: 'ignore',

  // Markdown syntax highlighting.
  markdown: {
    shikiConfig: {
      theme: 'material-theme-palenight',
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
