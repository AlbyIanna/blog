import mdx from '@astrojs/mdx';
import { defineConfig } from 'astro/config';

export default defineConfig({
  // The domain isn't bought yet: set SITE once it is. The feed and the canonical links use it.
  site: process.env.SITE ?? 'https://example.com',
  integrations: [mdx()],
  build: { inlineStylesheets: 'always' },
  markdown: { shikiConfig: { theme: 'github-light' } },
});
