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
import tsLogo from '../../assets/typescript.svg'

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
    { name: 'TypeScript', logo: tsLogo },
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

          {/* Arrière-plans flous statiques pour soft skills */}
          <div
            className="absolute -z-10 top-10 left-5 w-48 h-48 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full opacity-30"
            style={{ filter: 'blur(50px)' }}
          />
          <div
            className="absolute -z-10 bottom-10 left-20 w-40 h-40 bg-gradient-to-br from-cyan-400 to-blue-400 rounded-full opacity-25"
            style={{ filter: 'blur(50px)' }}
          />

          {/* Soft Skills avec animation en cascade */}
          <FadeIn direction="left" delay={0.2}>
            <h3 className="section-subtitle">
              Soft Skills
            </h3>
            <StaggerContainer staggerDelay={0.08} className="space-y-4">
              {softSkills.map((skill, index) => (
                <StaggerItem key={index}>
                  <div className="glass-skill-card">
                    <h4 className="skill-title font-medium">{skill.name}</h4>
                    <p className="skill-desc">{skill.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </FadeIn>

          {/* Arrière-plans flous statiques pour technologies */}
          <div
            className="absolute -z-10 top-10 right-5 w-52 h-52 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full opacity-30"
            style={{ filter: 'blur(50px)' }}
          />
          <div
            className="absolute -z-10 bottom-10 right-20 w-44 h-44 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-full opacity-25"
            style={{ filter: 'blur(50px)' }}
          />

          {/* Technologies en grille avec logos */}
          <FadeIn direction="right" delay={0.2}>
            <h3 className="section-subtitle">
              Technologies
            </h3>
            <StaggerContainer staggerDelay={0.05} className="grid grid-cols-3 gap-4">
              {technologies.map((tech, index) => (
                <StaggerItem key={index}>
                  <div className="tech-card group">
                    <div className="tech-card-glow" />
                    <img
                      src={tech.logo}
                      alt={tech.name}
                      className="w-16 h-16 object-contain mb-4 relative z-10 transition-transform duration-300 group-hover:scale-110"
                    />
                    <h4 className="skill-title text-center font-semibold relative z-10">{tech.name}</h4>
                  </div>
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
