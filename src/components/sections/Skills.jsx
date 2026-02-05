/*
  SKILLS - Section Compétences avec animations Framer Motion
*/

import { motion } from 'framer-motion'
import FadeIn, { StaggerContainer, StaggerItem } from '../ui/FadeIn'
import AnimatedBlob from '../ui/AnimatedBlob'

function Skills() {
  const softSkills = [
    { name: 'Pédagogie', desc: 'Expliquer simplement les concepts complexes' },
    { name: 'Travail d\'équipe', desc: 'Collaboration et communication efficace' },
    { name: 'Autonomie', desc: 'Initiative et gestion de projet indépendante' },
    { name: 'Organisation', desc: 'Rigueur dans la gestion des priorités' },
    { name: 'Curiosité', desc: 'Veille technologique et apprentissage continu' },
  ]

  const technologies = ['C#', '.NET', 'JavaScript', 'TypeScript', 'React', 'SQL']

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

        <div className="grid lg:grid-cols-2 gap-16">

          {/* Soft Skills avec animation en cascade */}
          <FadeIn direction="left" delay={0.2}>
            <h3 className="section-subtitle">
              Soft Skills
            </h3>
            <StaggerContainer staggerDelay={0.08} className="space-y-4">
              {softSkills.map((skill, index) => (
                <StaggerItem key={index}>
                  <motion.div
                    className="skill-item"
                    whileHover={{
                      x: 8,
                      backgroundColor: 'var(--bg-tertiary)',
                      transition: { duration: 0.2 }
                    }}
                  >
                    <h4 className="skill-title">{skill.name}</h4>
                    <p className="skill-desc">{skill.desc}</p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </FadeIn>

          {/* Technologies avec animation en cascade */}
          <FadeIn direction="right" delay={0.2}>
            <h3 className="section-subtitle">
              Technologies
            </h3>
            <StaggerContainer staggerDelay={0.08} className="space-y-4">
              {technologies.map((tech, index) => (
                <StaggerItem key={index}>
                  <motion.div
                    className="skill-item"
                    whileHover={{
                      x: 8,
                      backgroundColor: 'var(--bg-tertiary)',
                      transition: { duration: 0.2 }
                    }}
                  >
                    <h4 className="skill-title text-lg">{tech}</h4>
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
