import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5000,
    strictPort: true,
  },
  preview: {
    port: 5000,
  },
  build: {
    sourcemap: false,
    reportCompressedSize: false, // Skips gzip size calculation, saving RAM & time
    chunkSizeWarningLimit: 1000,
  },
});
