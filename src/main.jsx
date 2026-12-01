import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '@fontsource-variable/inter'
import 'lenis/dist/lenis.css'
import './index.css'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)

// Compteur de fluidité : ajouter ?debug à l'adresse
if (new URLSearchParams(location.search).has('debug')) {
  import('./lib/debugFps').then((m) => m.startFpsMeter())
}
