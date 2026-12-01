/*
  useMediaQuery — suit une media query et re-rend le composant quand le résultat change
  (redimensionnement de la fenêtre, rotation d'une tablette…).
*/
import { useSyncExternalStore } from 'react'

export function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query)
      mq.addEventListener('change', onChange)
      return () => mq.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches
  )
}
