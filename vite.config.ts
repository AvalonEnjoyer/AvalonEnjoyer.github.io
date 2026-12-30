import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { siteConfig } from './scripts/site-config.mjs';
const { base } = siteConfig();
export default defineConfig({ plugins: [react(), tailwindcss()], base });
