/*
  ABOUT - Section À propos avec animations Framer Motion
*/

import { motion } from 'framer-motion'
import photoMoiWebP from '../../assets/photo-moi-optimized.webp'
import photoMoiJpg from '../../assets/photo-moi-optimized.jpg'
import AnimatedBlob from '../ui/AnimatedBlob'
import FadeIn from '../ui/FadeIn'

function About() {
  return (
    <section id="about" className="relative">
      <div className="divider" />

      {/* Blob décoratif avec mouvement fluide */}
      <AnimatedBlob
        color="cyan"
        size={256}
        position={{ top: 160, right: 40 }}
        delay={1}
      />

      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Image avec animation */}
          <FadeIn direction="left" className="order-2 lg:order-1 flex justify-center">
            <motion.div
              className="photo-container"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <picture>
                <source srcSet={photoMoiWebP} type="image/webp" />
                <motion.img
                  src={photoMoiJpg}
                  alt="Said Kraimbah"
                  className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover"
                  loading="lazy"
                />
              </picture>
            </motion.div>
          </FadeIn>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <FadeIn>
              <p className="section-title">À propos</p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="section-heading">
                Passionné par le code propre et les solutions efficaces.
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="space-y-6 opacity-70">
                <p>
                  Développeur logiciel spécialisé en <strong className="opacity-100">C# .NET</strong> et <strong className="opacity-100">React</strong>,
                  je m'efforce de créer des applications robustes et maintenables.
                </p>
                <p>
                  Mon parcours m'a appris la rigueur, l'organisation et l'importance
                  de la communication claire dans les projets techniques.
                </p>
                <p>
                  Je consacre du temps chaque jour à la veille technologique
                  pour rester à la pointe des bonnes pratiques.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
