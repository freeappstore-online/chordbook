import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';
import { pwaOptions } from '@freeappstore/sdk/pwa-config';

// Song data rarely changes: in its own file, an app update does not download it again.
const songs = ['charts', 'contributed', 'traditional-extra', 'catalog-data', 'chord-starters'].map((name) => `./src/${name}.ts`);
export default defineConfig({
  plugins: [react(), tailwindcss(), VitePWA(pwaOptions())],
  build: { rollupOptions: { output: { manualChunks: { songs } } } },
});