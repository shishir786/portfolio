import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';

const isVercel = Boolean(process.env.VERCEL);

export default defineConfig({
  output: isVercel ? 'static' : 'server',
  adapter: isVercel ? vercel() : node({ mode: 'standalone' }),
  server: { host: '0.0.0.0', port: 3000 },
  vite: {
    plugins: [tailwindcss()],
    server: { allowedHosts: true },
  },
});
