import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  base: './', // Use relative paths so assets load cleanly from file:// in WebView or relative paths on Web
  build: {
    outDir: 'app/src/main/assets/web',
    emptyOutDir: true,
  },
});
