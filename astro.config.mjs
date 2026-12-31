import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import svelte from '@astrojs/svelte';

// Opens absolute http(s) links in Markdown content in a new tab
const externalLinks = {
  name: 'external-links',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      const href = node.properties?.href;
      if (typeof href !== 'string' || !/^https?:\/\//i.test(href)) return;
      ctx.setProperty(node, 'target', '_blank');
      ctx.setProperty(node, 'rel', ['nofollow', 'noopener', 'noreferrer']);
    },
  },
};

export default defineConfig({
  site: 'https://bytecruncher.com',
  output: 'static',
  integrations: [svelte()],
  markdown: {
    processor: satteri({ hastPlugins: [externalLinks] }),
  },
});
