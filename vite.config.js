import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Use relative asset paths so the build works under GitHub Pages repo subpaths
  base: './',
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
});
