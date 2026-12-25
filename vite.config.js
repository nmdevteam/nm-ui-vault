import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use relative base path so GitHub Pages subpath hosting works seamlessly
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom']
        }
      }
    }
  }
});
