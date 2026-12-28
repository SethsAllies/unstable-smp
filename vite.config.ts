import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

// The anniversary edition is reviewed under /test on the existing domains while
// the legacy site keeps serving the root. Switch PUBLIC_BASE_PATH to "" (or "/")
// only after the migration is approved and the legacy app is retired.
const basePath = process.env.PUBLIC_BASE_PATH ?? '/test';

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      adapter: adapter(),
      paths: {
        base: basePath === '' ? '' : (basePath as `/${string}`),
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
