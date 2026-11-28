import node from '@astrojs/node';
import vercel from '@astrojs/vercel';
import { defineConfig } from 'astro/config';

export default defineConfig({
  adapter: process.env.VERCEL === '1' ? vercel() : node({ mode: 'standalone' }),
  build: { inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
});
