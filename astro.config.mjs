import mdx from '@astrojs/mdx';
import { defineConfig } from 'astro/config';
import { bundledThemes } from 'shiki';

// The theme's purple becomes the site's teal, as in Grow.astro.
const light = (await bundledThemes['github-light']()).default;
const theme = { ...light, name: 'blog-light', colorReplacements: { '#6f42c1': '#0b6b70' } };

export default defineConfig({
  // The feed and the canonical links use it.
  site: 'https://blog.albyianna.dev',
  integrations: [mdx()],
  build: { inlineStylesheets: 'always' },
  markdown: { shikiConfig: { theme } },
});
