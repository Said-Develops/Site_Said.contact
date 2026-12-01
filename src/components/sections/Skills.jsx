/*
  SKILLS — compétences : bande de mots-clés, soft skills, vitrine des technologies.
*/
import { useRef } from 'react'
import { useReveal } from '../../lib/useReveal'
import Orb from '../canvas/Orb'
import SectionTitle, { Muted } from '../ui/SectionTitle'
import KeywordBand from './skills/KeywordBand'
import SoftSkills from './skills/SoftSkills'
import TechShowcase from './skills/TechShowcase'

export default function Skills() {
  const root = useRef(null)
  useReveal(root)

  return (
    <section id="skills" ref={root} className="section">
      <Orb size={400} shift={0.3} seed={7} minWidth={768} style={{ top: 40, right: -90 }} />

      <div className="section-container !pb-12">
        <SectionTitle className="max-w-4xl">
          <Muted>Les outils et qualités que</Muted> j&apos;apporte à chaque projet.
        </SectionTitle>
      </div>

      <KeywordBand />

      <div className="section-container !pt-12">
        <h3 className="section-subtitle">Soft skills</h3>
        <SoftSkills />
        <h3 className="section-subtitle mt-24 md:mt-32">Technologies</h3>
      </div>

      <TechShowcase />
    </section>
  )
}
