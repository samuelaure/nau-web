import { defineConfig } from 'astro/config';

// Salida 100% estática: Astro pre-genera las 12 combinaciones nicho+objetivo
// como HTML completo. Express (server.js) sirve dist/ y expone /api/*.
export default defineConfig({
  site: 'https://9nau.com',
  output: 'static',
  build: { format: 'directory' },
  compressHTML: true,
  devToolbar: { enabled: false },
});
