import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    target: 'es2020',
    // three.js is isolated in a lazy-loaded chunk: its size is accepted
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // Libraries in separate chunks: they stay cached across site updates
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          // React Three Fiber and its dependencies (react-reconciler…) go with three:
          // they are only needed for the 3D, which is lazy-loaded
          if (/\/(three|@react-three|react-reconciler|its-fine|zustand|suspend-react|react-use-measure)\//.test(id)) {
            return 'three'
          }
          if (id.includes('gsap') || id.includes('lenis')) return 'motion'
          if (id.includes('react')) return 'react'
        },
      },
    },
  },
})
