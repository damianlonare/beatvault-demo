// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Static site: `astro build` writes ./dist, which the Worker in ./worker serves
// as static assets. Everything dynamic lives under /api/* in the Worker.
export default defineConfig({
  site: 'https://beats.damianlonare.com',
  output: 'static',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
});
