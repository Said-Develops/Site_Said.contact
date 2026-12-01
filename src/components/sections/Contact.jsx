/*
  CONTACT — grand titre et forme 3D à gauche, formulaire à droite.
*/
import { useRef } from 'react'
import { useReveal } from '../../lib/useReveal'
import Orb from '../canvas/Orb'
import SectionTitle, { Muted } from '../ui/SectionTitle'
import ContactForm from './contact/ContactForm'

export default function Contact() {
  const root = useRef(null)
  useReveal(root)

  return (
    <section id="contact" ref={root} className="section">
      <div className="section-container">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-10 items-start">
          <div className="lg:col-span-6">
            <SectionTitle size="xl">
              Travaillons <Muted>ensemble.</Muted>
            </SectionTitle>
            <p data-reveal="fade" className="text-lg md:text-xl text-ink-2 mt-8 max-w-md">
              Un projet en tête ? Une opportunité ? N&apos;hésitez pas à me contacter.
            </p>
            <Orb size={300} shift={-0.1} seed={5} minWidth={1024} className="mt-4 -ml-10" style={{ position: 'relative' }} />
          </div>

          <div className="lg:col-span-5 lg:col-start-8 relative lg:pt-4">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
