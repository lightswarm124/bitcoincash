import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

const usePolling =
  process.env.CHOKIDAR_USEPOLLING === '1' ||
  process.env.CHOKIDAR_USEPOLLING === 'true' ||
  process.env.VITE_USE_POLLING === '1' ||
  process.env.VITE_USE_POLLING === 'true';

export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      ignored: ['**/html/**', '**/public/**'],
      ...(usePolling
        ? {
            usePolling: true,
            interval: Number(process.env.CHOKIDAR_INTERVAL ?? 1000),
          }
        : {}),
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
