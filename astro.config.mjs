import node from '@astrojs/node';
import { defineConfig } from 'astro/config';

export default defineConfig({
  adapter: node({ mode: 'standalone' }),
  build: { inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
});
