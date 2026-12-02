import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('vite/preload-helper') ||
            id.includes('commonjsHelpers') ||
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/scheduler/')
          ) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/react-router')) {
            return 'vendor-router';
          }
          if (id.includes('node_modules/framer-motion')) {
            return 'vendor-motion';
          }
          if (
            id.includes('node_modules/three/') ||
            id.includes('node_modules/@react-three/') ||
            id.includes('node_modules/three-stdlib/') ||
            id.includes('node_modules/camera-controls/') ||
            id.includes('node_modules/troika-') ||
            id.includes('node_modules/react-reconciler/') ||
            id.includes('node_modules/suspend-react/') ||
            id.includes('node_modules/its-fine/') ||
            id.includes('node_modules/zustand/') ||
            id.includes('node_modules/maath/') ||
            id.includes('node_modules/meshline/')
          ) {
            return 'vendor-three';
          }
        },
      },
    },
  },
});
