import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    port: 5173,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'lucide-react'],
          curriculum: [
            './src/data/mathBasic.js',
            './src/data/math.js',
            './src/data/bioBasic.js',
            './src/data/physics.js',
            './src/data/chemistry.js',
            './src/data/biology.js',
            './src/data/english.js',
            './src/data/thai.js',
            './src/data/thaiComm.js',
            './src/data/social.js',
            './src/data/extraTopics.js',
          ],
        },
      },
    },
  },
});
