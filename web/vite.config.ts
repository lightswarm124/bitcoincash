import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      ignored: ['**/html/**', '**/public/**'],
    },
  },
  build: {
    outDir: 'html',
    emptyOutDir: false,
    manifest: true,
    rollupOptions: {
      input: 'src/entry-client.tsx',
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    css: true,
  },
});
