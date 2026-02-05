/*
  THEME CONTEXT - Gestion du mode clair/sombre
  =============================================

  Ce contexte permet de :
  - Stocker le thème actuel (light/dark)
  - Le sauvegarder dans localStorage
  - Le partager à toute l'application
*/

import { createContext, useContext, useEffect } from 'react'

// Création du contexte
const ThemeContext = createContext()

// Hook personnalisé pour utiliser le thème
export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme doit être utilisé dans un ThemeProvider')
  }
  return context
}

// Provider qui enveloppe l'application
export function ThemeProvider({ children }) {
  // Mode clair uniquement
  const theme = 'light'

  // Effet pour appliquer le thème au document
  useEffect(() => {
    const root = document.documentElement
    root.classList.add('light')
    root.classList.remove('dark')
  }, [])

  const value = {
    theme,
    toggleTheme: () => {}, // Fonction vide pour compatibilité
    isDark: false
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}
