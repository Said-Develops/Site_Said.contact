/*
  MODAL - Composant de fenêtre modale
  ====================================

  Affiche une fenêtre par-dessus le contenu principal.
  Utilisé pour montrer les détails des projets.

  PROPS :
  - isOpen : boolean, si true la modal est visible
  - onClose : fonction appelée pour fermer la modal
  - children : le contenu à afficher dans la modal
  - title : titre optionnel de la modal

  COMPORTEMENT :
  - Se ferme en cliquant sur le X
  - Se ferme en cliquant en dehors (sur l'overlay)
  - Se ferme avec la touche Escape
*/

import { useEffect } from 'react'

function Modal({ isOpen, onClose, children, title }) {
  // Effet pour fermer avec la touche Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    // On ajoute l'écouteur seulement si la modal est ouverte
    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      // Empêche le scroll du body quand la modal est ouverte
      document.body.style.overflow = 'hidden'
    }

    // Cleanup : on retire l'écouteur quand le composant se démonte
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  // Si la modal n'est pas ouverte, on ne rend rien
  if (!isOpen) return null

  return (
    // Overlay (fond sombre semi-transparent)
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose} // Ferme si on clique sur l'overlay
    >
      {/* Contenu de la modal */}
      <div
        className="glass-card w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-slide-up"
        onClick={(e) => e.stopPropagation()} // Empêche la fermeture si on clique dans la modal
      >
        {/* Header avec titre et bouton fermer */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          {title && (
            <h2 className="text-2xl font-bold">{title}</h2>
          )}
          <button
            onClick={onClose}
            className="ml-auto w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Fermer"
          >
            {/* Icône X */}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Corps de la modal */}
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  )
}

export default Modal
