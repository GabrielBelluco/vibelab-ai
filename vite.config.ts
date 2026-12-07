import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Caminhos relativos para funcionar no GitHub Pages (/vibelab-ai/) e localmente.
  base: './',
  plugins: [react()],
});
