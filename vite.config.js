import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Serve assets from the GitHub Pages repo subpath
  base: '/Resume_Generator/',
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
});
