// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  
  vite: {
    server: {
      host: true,
      port: 4321,
      hmr: {
        overlay: true
      }
    },
    optimizeDeps: {
      include: ['react', 'react-dom']
    }
  },
  
  devToolbar: {
    enabled: true
  }
});
