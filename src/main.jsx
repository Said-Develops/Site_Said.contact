import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '@fontsource-variable/syne'
import '@fontsource-variable/inter-tight'
import '@fontsource/jetbrains-mono/400.css'
import 'lenis/dist/lenis.css'
import './index.css'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
