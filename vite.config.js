import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    target: 'es2020',
    // three.js est isolé dans un fichier chargé en différé : sa taille est acceptée
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // Bibliothèques dans des fichiers séparés : elles restent en cache d'une mise à jour à l'autre
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          // React Three Fiber et ses dépendances (react-reconciler…) vont avec three :
          // elles ne servent qu'à la 3D, chargée en différé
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
