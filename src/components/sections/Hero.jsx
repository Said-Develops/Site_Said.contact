/*
  HERO - Section d'accueil avec animations d'entrée Framer Motion

  Animation séquencée : les éléments apparaissent les uns après les autres
  pour créer un effet de "révélation" élégant au chargement de la page.
*/

import { motion } from 'framer-motion'
import AnimatedBlob from '../ui/AnimatedBlob'

function Hero() {
  // Configuration des animations d'entrée
  // Chaque élément a un délai différent pour créer une séquence
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        // Les enfants s'animent les uns après les autres
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 30
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1] // Courbe fluide
      }
    }
  }

  // Animation spéciale pour le titre principal (plus spectaculaire)
  const titleVariants = {
    hidden: {
      opacity: 0,
      y: 50
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1]
      }
    }
  }

  return (
    <section className="min-h-[90vh] flex items-center relative overflow-hidden">
      {/* Blobs décoratifs avec mouvement fluide */}
      <AnimatedBlob
        color="blue"
        size={288}
        position={{ top: 80, right: -80 }}
        delay={0}
      />
      <AnimatedBlob
        color="purple"
        size={384}
        position={{ bottom: -80, left: -80 }}
        delay={2}
      />

      <div className="section-container relative z-10">
        <motion.div
          className="max-w-3xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Intro text */}
          <motion.p
            className="text-sm mb-6 opacity-60"
            variants={itemVariants}
          >
            Développeur Logiciel
          </motion.p>

          {/* Main heading - Animation spéciale */}
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[0.9] mb-8"
            variants={titleVariants}
          >
            Créer des solutions
            <motion.span
              className="opacity-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              {' '}élégantes{' '}
            </motion.span>
            et performantes.
          </motion.h1>

          {/* Description */}
          <motion.p
            className="text-lg md:text-xl max-w-xl mb-12 opacity-70"
            variants={itemVariants}
          >
            Spécialisé en C#, .NET et React. Je conçois des applications
            robustes avec une attention particulière à la qualité du code.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-wrap gap-4"
            variants={itemVariants}
          >
            <motion.a
              href="#projects"
              className="btn-primary"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Voir mes projets
            </motion.a>
            <motion.a
              href="#contact"
              className="btn-secondary"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Me contacter
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator avec animation de rebond */}
        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2 hidden md:block"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.5 }}
        >
          <motion.a
            href="#about"
            className="opacity-40 hover:opacity-70 transition-opacity block"
            animate={{ y: [0, 6, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
