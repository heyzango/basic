// @ts-check
import { defineConfig } from 'astro/config';

// Static output — deploys to Cloudflare Pages as plain HTML.
export default defineConfig({
  site: 'https://www.basicshapes.co',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
