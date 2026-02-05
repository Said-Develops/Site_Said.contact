/*
  SKILLS - Section Compétences avec animations Framer Motion
*/

import { motion } from 'framer-motion'
import FadeIn, { StaggerContainer, StaggerItem } from '../ui/FadeIn'
import AnimatedBlob from '../ui/AnimatedBlob'

// Import des logos
import csharpLogo from '../../assets/c--4.svg'
import dotnetLogo from '../../assets/dotnet-tile.svg'
import reactLogo from '../../assets/react.svg'
import jsLogo from '../../assets/javascript-logo.svg'
import mysqlLogo from '../../assets/mysql-logo.svg'

function Skills() {
  const softSkills = [
    { name: 'Pédagogie', desc: 'Expliquer simplement les concepts complexes' },
    { name: 'Travail d\'équipe', desc: 'Collaboration et communication efficace' },
    { name: 'Autonomie', desc: 'Initiative et gestion de projet indépendante' },
    { name: 'Organisation', desc: 'Rigueur dans la gestion des priorités' },
    { name: 'Curiosité', desc: 'Veille technologique et apprentissage continu' },
  ]

  const technologies = [
    { name: 'C#', logo: csharpLogo },
    { name: '.NET', logo: dotnetLogo },
    { name: 'JavaScript', logo: jsLogo },
    { name: 'React', logo: reactLogo },
    { name: 'SQL', logo: mysqlLogo },
  ]

  return (
    <section id="skills" className="relative">
      <div className="divider" />

      {/* Blob décoratif avec mouvement fluide */}
      <AnimatedBlob
        color="purple"
        size={320}
        position={{ top: -80, left: -160 }}
        delay={0.5}
      />

      <div className="section-container">
        <FadeIn>
          <p className="section-title">Compétences</p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2 className="section-heading max-w-2xl">
            Les outils et qualités que j'apporte à chaque projet.
          </h2>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-16 relative">

          {/* Soft Skills avec animation en cascade */}
          <FadeIn direction="left" delay={0.2}>
            {/* Arrière-plan flou pour effet verre */}
            <div className="absolute -z-10 top-20 left-0 w-72 h-72 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full opacity-20 blur-3xl" />
            <div className="absolute -z-10 bottom-20 left-10 w-56 h-56 bg-gradient-to-br from-cyan-400 to-blue-400 rounded-full opacity-15 blur-3xl" />
            <h3 className="section-subtitle">
              Soft Skills
            </h3>
            <StaggerContainer staggerDelay={0.08} className="space-y-4">
              {softSkills.map((skill, index) => (
                <StaggerItem key={index}>
                  <motion.div
                    className="glass-skill-card"
                    whileHover={{
                      y: -4,
                      transition: { duration: 0.3 }
                    }}
                  >
                    <h4 className="skill-title font-medium">{skill.name}</h4>
                    <p className="skill-desc">{skill.desc}</p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </FadeIn>

          {/* Technologies en grille avec logos */}
          <FadeIn direction="right" delay={0.2}>
            {/* Arrière-plan flou pour effet verre */}
            <div className="absolute -z-10 top-32 right-0 w-80 h-80 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full opacity-20 blur-3xl" />
            <div className="absolute -z-10 bottom-32 right-10 w-64 h-64 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-full opacity-15 blur-3xl" />
            <h3 className="section-subtitle">
              Technologies
            </h3>
            <StaggerContainer staggerDelay={0.05} className="grid grid-cols-3 gap-4">
              {technologies.map((tech, index) => (
                <StaggerItem key={index}>
                  <motion.div
                    className="tech-card group"
                    whileHover={{
                      y: -8,
                      transition: { duration: 0.3, ease: "easeOut" }
                    }}
                  >
                    <div className="tech-card-glow" />
                    <img
                      src={tech.logo}
                      alt={tech.name}
                      className="w-16 h-16 object-contain mb-4 relative z-10 transition-transform duration-300 group-hover:scale-110"
                    />
                    <h4 className="skill-title text-center font-semibold relative z-10">{tech.name}</h4>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

export default Skills
