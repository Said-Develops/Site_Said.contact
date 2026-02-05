/*
  FADE IN - Composant d'animation au scroll

  Anime les éléments quand ils entrent dans le viewport (la partie visible de l'écran).
  Utilise Framer Motion avec whileInView pour détecter automatiquement quand
  l'élément est visible.

  Props:
  - children: le contenu à animer
  - direction: 'up' | 'down' | 'left' | 'right' (direction de l'entrée)
  - delay: délai avant l'animation (en secondes)
  - duration: durée de l'animation (en secondes)
  - className: classes CSS additionnelles
*/

import { motion } from 'framer-motion'

function FadeIn({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.5,
  className = ''
}) {
  // Définit le point de départ selon la direction
  const getInitialPosition = () => {
    switch (direction) {
      case 'up':
        return { y: 40, x: 0 }
      case 'down':
        return { y: -40, x: 0 }
      case 'left':
        return { y: 0, x: 40 }
      case 'right':
        return { y: 0, x: -40 }
      default:
        return { y: 40, x: 0 }
    }
  }

  const initialPosition = getInitialPosition()

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        ...initialPosition
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0
      }}
      viewport={{
        once: true,      // Animation une seule fois (pas à chaque scroll)
        margin: '-50px'  // Déclenche un peu avant que l'élément soit visible
      }}
      transition={{
        duration: duration,
        delay: delay,
        ease: [0.25, 0.1, 0.25, 1] // Courbe d'animation fluide (cubic-bezier)
      }}
    >
      {children}
    </motion.div>
  )
}

/*
  STAGGER CONTAINER - Pour animer les enfants en cascade

  Permet d'animer plusieurs éléments les uns après les autres
  avec un délai entre chaque (effet "stagger" ou "cascade").

  Props:
  - children: les éléments à animer
  - staggerDelay: délai entre chaque enfant (en secondes)
  - className: classes CSS additionnelles
*/
export function StaggerContainer({
  children,
  staggerDelay = 0.1,
  className = ''
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay
          }
        }
      }}
    >
      {children}
    </motion.div>
  )
}

/*
  STAGGER ITEM - Élément enfant pour StaggerContainer

  Doit être utilisé à l'intérieur d'un StaggerContainer.
  Chaque item s'animera avec un délai par rapport au précédent.
*/
export function StaggerItem({
  children,
  className = ''
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: {
          opacity: 0,
          y: 30
        },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.5,
            ease: [0.25, 0.1, 0.25, 1]
          }
        }
      }}
    >
      {children}
    </motion.div>
  )
}

export default FadeIn
