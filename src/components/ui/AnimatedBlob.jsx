/*
  ANIMATED BLOB - Forme décorative avec mouvement fluide

  Utilise Framer Motion pour créer un mouvement organique
  qui met en valeur l'effet glassmorphism du site.

  Props:
  - color: 'blue' | 'purple' | 'cyan' (couleur du gradient)
  - size: taille en pixels (ex: 288 pour w-72)
  - position: { top, right, bottom, left } (position CSS)
  - delay: délai avant le début de l'animation (en secondes)
*/

import { motion } from 'framer-motion'

function AnimatedBlob({
  color = 'blue',
  size = 288,
  position = {},
  delay = 0
}) {
  // Mapping des couleurs vers les classes CSS existantes
  const colorClasses = {
    blue: 'blob-blue',
    purple: 'blob-purple',
    cyan: 'blob-cyan'
  }

  // Taille : 1.2 * 0.8 = 0.96 (quasiment la taille d'origine)
  const actualSize = size * 0.96

  return (
    <motion.div
      className={`gradient-blob ${colorClasses[color]}`}
      style={{
        width: actualSize,
        height: actualSize,
        ...position,
        // Forcer l'arrière-plan
        zIndex: -10,
        opacity: 0.4,
        filter: 'blur(80px)',
        // FIX iOS : forcer le rendu GPU pour éviter les trainées
        WebkitBackfaceVisibility: 'hidden',
        backfaceVisibility: 'hidden',
        WebkitPerspective: 1000,
        perspective: 1000,
        willChange: 'transform',
        transform: 'translateZ(0)',
      }}
      animate={{
        x: [0, 300, -240, 360, -180, 120, 0],
        y: [0, -240, 180, -300, 120, -150, 0],
        scale: [1, 1.15, 0.9, 1.2, 0.85, 1.1, 1],
      }}
      transition={{
        duration: 16, // 13s * 1.2 = 15.6s → 16s (20% plus lent)
        ease: "easeInOut",
        repeat: Infinity,
        delay: delay,
      }}
    />
  )
}

export default AnimatedBlob
