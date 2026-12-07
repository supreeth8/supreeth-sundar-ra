import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

const repo = 'supreeth-sundar-ra';

export default defineConfig({
  base: process.env.GITHUB_PAGES === 'true' ? `/${repo}/` : '/',
  plugins: [tailwindcss()],
});