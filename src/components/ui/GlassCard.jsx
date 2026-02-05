/*
  GLASSCARD - Composant de carte Glassmorphism
  =============================================

  Ce composant crée une "carte en verre" réutilisable.

  PROPS (paramètres) :
  - children : le contenu à afficher dans la carte
  - className : classes CSS supplémentaires (optionnel)
  - hover : si true, ajoute un effet au survol (défaut: true)
  - onClick : fonction à exécuter au clic (optionnel)
*/

function GlassCard({ children, className = '', hover = true, onClick }) {
  // On construit les classes CSS dynamiquement
  const baseClasses = 'glass-card p-6'
  const hoverClasses = hover ? 'hover:bg-white/15 hover:scale-[1.02] hover:shadow-2xl cursor-pointer' : ''

  return (
    <div
      className={`${baseClasses} ${hoverClasses} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

export default GlassCard
