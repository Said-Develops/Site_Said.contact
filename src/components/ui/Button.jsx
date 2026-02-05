/*
  BUTTON - Composant de bouton stylisé
  =====================================

  Trois variantes disponibles :
  - "glass" : effet verre transparent (par défaut)
  - "gradient" : bouton coloré avec gradient violet/bleu
  - "outline" : bordure blanche, fond transparent

  PROPS :
  - children : le texte du bouton
  - variant : 'glass' | 'gradient' | 'outline'
  - className : classes supplémentaires
  - onClick : fonction au clic
  - type : 'button' | 'submit' (pour les formulaires)
  - href : si défini, le bouton devient un lien
*/

function Button({
  children,
  variant = 'glass',
  className = '',
  onClick,
  type = 'button',
  href
}) {
  // Classes de base communes à tous les boutons
  const baseClasses = 'px-6 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 cursor-pointer inline-block text-center'

  // Classes spécifiques selon la variante
  const variantClasses = {
    glass: 'bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-white/30',
    gradient: 'text-white bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/30',
    outline: 'border-2 border-white text-white hover:bg-white/10'
  }

  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`

  // Si href est défini, on retourne un lien <a>
  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }

  // Sinon, on retourne un bouton <button>
  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

export default Button
