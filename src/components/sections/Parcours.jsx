/*
  PARCOURS - Section CV avec animations Framer Motion
*/

import { motion } from 'framer-motion'
import cvPdf from '../../assets/Cv_Said_Kraimbah.pdf'
import FadeIn, { StaggerContainer, StaggerItem } from '../ui/FadeIn'
import AnimatedBlob from '../ui/AnimatedBlob'

function Parcours() {
  const experiences = [
    {
      period: 'Septembre 2025 - Aujourd\'hui',
      title: 'Développeur Full Stack',
      company: 'Technology Partner, Luxembourg',
      desc: 'C#, .NET, TypeScript, React. Domain Driven Design.'
    },
    {
      period: 'Fevrier 2025 - Juin 2025',
      title: 'Stage Développeur',
      company: 'Cegid, Boulogne-Billancourt',
      desc: 'C#, .NET. Développement d\'applications métier.'
    },
    {
      period: 'Septembre 2023 - Juillet 2024',
      title: 'Adjoint Manager de Rayon',
      company: 'Grand Frais, Evreux',
      desc: 'Management d\'équipe, gestion des stocks, relation fournisseurs.'
    },
  ]

  const formations = [
    {
      period: '2025 - 2027',
      title: 'Master Développement Ingénierie Informatique',
      school: 'Metz Numeric School',
      desc: 'Architecture Microservices, Deep Learning, Cloud.'
    },
    {
      period: '2024 - 2025',
      title: 'Bac+3 Concepteur Développeur d\'Applications',
      school: 'Metz Numeric School',
      desc: 'Développement logiciel, bases de données, méthodologies agiles.'
    },
    {
      period: '2019 - 2022',
      title: 'Licence Management et Marketing Digital',
      school: 'Université de Rouen',
      desc: 'Management d\'équipe, pilotage de projets, gestion budgétaire.'
    },
  ]

  return (
    <section id="parcours" className="relative">
      <div className="divider" />

      {/* Blob décoratif avec mouvement fluide */}
      <AnimatedBlob
        color="blue"
        size={288}
        position={{ top: 160, right: -80 }}
        delay={1.5}
      />

      <div className="section-container">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-8 mb-16">
          <div>
            <FadeIn>
              <p className="section-title">Parcours</p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="section-heading">
                Mon évolution professionnelle.
              </h2>
            </FadeIn>
          </div>
          <FadeIn delay={0.2}>
            <motion.a
              href={cvPdf}
              download
              className="btn-secondary self-start whitespace-nowrap btn-animated"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Télécharger CV
            </motion.a>
          </FadeIn>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Expériences avec animation en cascade */}
          <FadeIn direction="left" delay={0.2}>
            <h3 className="section-subtitle">
              Expériences
            </h3>
            <StaggerContainer staggerDelay={0.1} className="space-y-8">
              {experiences.map((exp, index) => (
                <StaggerItem key={index}>
                  <motion.div
                    className="timeline-item"
                    whileHover={{
                      paddingLeft: 32,
                      borderColor: 'var(--accent)',
                      transition: { duration: 0.2 }
                    }}
                  >
                    <span className="timeline-period">{exp.period}</span>
                    <h4 className="timeline-title">{exp.title}</h4>
                    <p className="timeline-subtitle">{exp.company}</p>
                    <p className="timeline-desc">{exp.desc}</p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </FadeIn>

          {/* Formations avec animation en cascade */}
          <FadeIn direction="right" delay={0.2}>
            <h3 className="section-subtitle">
              Formations
            </h3>
            <StaggerContainer staggerDelay={0.1} className="space-y-8">
              {formations.map((form, index) => (
                <StaggerItem key={index}>
                  <motion.div
                    className="timeline-item"
                    whileHover={{
                      paddingLeft: 32,
                      borderColor: 'var(--accent)',
                      transition: { duration: 0.2 }
                    }}
                  >
                    <span className="timeline-period">{form.period}</span>
                    <h4 className="timeline-title">{form.title}</h4>
                    <p className="timeline-subtitle">{form.school}</p>
                    <p className="timeline-desc">{form.desc}</p>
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

export default Parcours
