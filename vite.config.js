import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves the repo root, so the root index.html loads the
// committed build from /dist/bundle.js and /dist/bundle.css (fixed names).
// `npm run dev` serves src/index.html with hot reload instead.
export default defineConfig(({ command }) => ({
  root: 'src',
  base: command === 'build' ? '/dist/' : '/',
  plugins: [react()],
  build: {
    outDir: resolve(import.meta.dirname, 'dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: resolve(import.meta.dirname, 'src/index.jsx'),
      output: {
        entryFileNames: 'bundle.js',
        assetFileNames: (asset) =>
          (asset.names || []).some((n) => n.endsWith('.css')) ? 'bundle.css' : 'assets/[name][extname]',
      },
    },
  },
}));
