import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from "@tailwindcss/vite";

function manualChunks(id) {
  if (!id.includes('node_modules')) return undefined;
  const path = id.replace(/\\/g, '/');
  if (/\/node_modules\/(three|@react-three|three-stdlib|@use-gesture|zustand|maath|meshline|react-reconciler|suspend-react|its-fine|@types\/three)\//.test(path)) {
    return 'three-vendor';
  }
  if (path.includes('/node_modules/gsap/') || path.includes('/node_modules/@gsap/')) {
    return 'motion-vendor';
  }
  if (/\/node_modules\/(react|react-dom|scheduler|react-router|react-router-dom)\//.test(path)) {
    return 'react-vendor';
  }
  return 'vendor';
}

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: { manualChunks },
    },
  },
});
