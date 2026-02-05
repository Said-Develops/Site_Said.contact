/*
  THEME CONTEXT - Gestion du mode clair/sombre
  =============================================

  Ce contexte permet de :
  - Stocker le thème actuel (light/dark)
  - Le sauvegarder dans localStorage
  - Le partager à toute l'application
*/

import { createContext, useContext, useState, useEffect } from 'react'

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
  // Initialisation : vérifie localStorage, sinon mode clair par défaut
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme')
      return saved || 'light' // Mode clair par défaut
    }
    return 'light'
  })

  // Effet pour appliquer le thème au document
  useEffect(() => {
    const root = document.documentElement

    if (theme === 'dark') {
      root.classList.add('dark')
      root.classList.remove('light')
    } else {
      root.classList.add('light')
      root.classList.remove('dark')
    }

    // Sauvegarder dans localStorage
    localStorage.setItem('theme', theme)
  }, [theme])

  // Fonction pour basculer le thème
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  const value = {
    theme,
    toggleTheme,
    isDark: theme === 'dark'
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}
