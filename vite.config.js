import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Keep emitted asset names stable-but-hashed for long-term caching.
    assetsInlineLimit: 2048,
  },
});
