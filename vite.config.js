import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    // three.js est isolé dans un chunk chargé en différé (Scene) : on accepte sa taille
    chunkSizeWarningLimit: 1000,
  },
})
