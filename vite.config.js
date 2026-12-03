import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // GitHub Pages project site: https://rama1581.github.io/Portfolio/
  base: '/Portfolio/',
  plugins: [react()],
});
