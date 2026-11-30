/*
  CONTACT — grand titre, formulaire épuré (envoyé via Formspree) et liens directs.
*/
import { useRef, useState } from 'react'
import { useReveal } from '../../lib/useReveal'
import { SectionLabel, LINKEDIN_URL, GITHUB_URL, ArrowIcon } from '../ui/Bits'
import Magnetic from '../ui/Magnetic'

const FORMSPREE_URL = 'https://formspree.io/f/xeojbnbw'

export default function Contact() {
  const root = useRef(null)
  const [form, setForm] = useState({ nom: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  useReveal(root)

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setForm({ nom: '', email: '', message: '' })
      setStatus('sent')
      setTimeout(() => setStatus('idle'), 4000)
    } catch (error) {
      console.error('Erreur:', error)
      setStatus('error')
    }
  }

  const label = { idle: 'Envoyer le message', sending: 'Envoi…', sent: 'Message envoyé ✓', error: 'Réessayer' }[status]

  return (
    <section id="contact" ref={root} className="section">
      <div className="gutter">
        <SectionLabel index="05">Contact</SectionLabel>

        <h2 data-reveal="lines" className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.88] text-[clamp(3.2rem,11vw,12rem)]">
          Travaillons <br />
          <span className="text-acid">ensemble.</span>
        </h2>

        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 mt-16 md:mt-24">
          <div className="lg:col-span-4 flex flex-col gap-10">
            <p data-reveal="lines" className="text-xl text-bone/70 max-w-sm">
              Un projet en tête ? Une opportunité ? N&apos;hésitez pas à me contacter.
            </p>
            <ul data-reveal="fade" className="border-t border-bone/15">
              {[
                { href: LINKEDIN_URL, label: 'LinkedIn' },
                { href: GITHUB_URL, label: 'GitHub' },
              ].map((link) => (
                <li key={link.label} className="border-b border-bone/15">
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="contact-link">
                    <span className="font-display font-semibold text-2xl">{link.label}</span>
                    <ArrowIcon className="w-5 h-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={onSubmit} className="lg:col-span-7 lg:col-start-6 flex flex-col gap-10" data-reveal="fade">
            <div className="grid md:grid-cols-2 gap-10">
              <label className="field">
                <span className="mono-label text-mute">Nom</span>
                <input type="text" name="nom" value={form.nom} onChange={onChange} required placeholder="Votre nom" autoComplete="name" />
              </label>
              <label className="field">
                <span className="mono-label text-mute">Email</span>
                <input type="email" name="email" value={form.email} onChange={onChange} required placeholder="votre@email.com" autoComplete="email" />
              </label>
            </div>
            <label className="field">
              <span className="mono-label text-mute">Message</span>
              <textarea name="message" value={form.message} onChange={onChange} rows={4} required placeholder="Décrivez votre projet…" />
            </label>

            <div className="flex flex-wrap items-center gap-6">
              <Magnetic>
                <button type="submit" className="btn btn-solid btn-lg" disabled={status === 'sending'}>
                  <span>{label}</span>
                </button>
              </Magnetic>
              <p role="status" className="mono-label text-mute">
                {status === 'error' && "L'envoi a échoué. Vous pouvez aussi me joindre sur LinkedIn."}
                {status === 'sent' && 'Merci, je vous réponds rapidement.'}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
