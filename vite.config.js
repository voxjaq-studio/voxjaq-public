import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH lets the site be served from a subpath, e.g. '/voxjaq-public/'
// for a GitHub Pages project site. Leave unset for a root domain.
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    // Keep emitted asset names stable-but-hashed for long-term caching.
    assetsInlineLimit: 2048,
  },
});
