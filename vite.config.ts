import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      adapter: adapter(),
      paths: {
        base: '',
        relative: false
      }
    })
  ],
  server: {
    host: '0.0.0.0',
    port: 8080,
    strictPort: true,
    // The v0 preview proxy uses dynamic workspace hostnames during development.
    // This only affects the local dev server, never the production build.
    allowedHosts: true
  }
});
