import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';

export default defineConfig({
  site: 'https://bytecruncher.com',
  output: 'static',
  integrations: [svelte()],
});
