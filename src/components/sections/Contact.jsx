/*
  CONTACT — formulaire en verre dépoli, envoyé via Formspree.
*/
import { useRef, useState } from 'react'
import { useReveal } from '../../lib/useReveal'
import Magnetic from '../ui/Magnetic'
import Orb from '../canvas/Orb'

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

  const label = { idle: 'Envoyer', sending: 'Envoi…', sent: 'Envoyé !', error: 'Réessayer' }[status]

  return (
    <section id="contact" ref={root} className="section">
      <div className="section-container">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-10 items-start">
          <div className="lg:col-span-6">
            <h2 data-reveal="lines" className="display display-xl">
              Travaillons <span className="text-ink/55">ensemble.</span>
            </h2>
            <p data-reveal="fade" className="text-lg md:text-xl text-ink-2 mt-8 max-w-md">
              Un projet en tête ? Une opportunité ? N&apos;hésitez pas à me contacter.
            </p>
            <Orb
              size={300}
              shift={-0.1}
              seed={5}
              minWidth={1024}
              className="mt-4 -ml-10"
              style={{ position: 'relative' }}
            />
          </div>

          <div className="lg:col-span-5 lg:col-start-8 relative lg:pt-4">
        <form onSubmit={onSubmit} data-reveal="stagger" className="relative z-10 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="form-label">Nom</label>
              <input id="name" type="text" name="nom" value={form.nom} onChange={onChange} required placeholder="Votre nom" autoComplete="name" className="glass-input" />
            </div>
            <div>
              <label htmlFor="email" className="form-label">Email</label>
              <input id="email" type="email" name="email" value={form.email} onChange={onChange} required placeholder="votre@email.com" autoComplete="email" className="glass-input" />
            </div>
          </div>

          <div>
            <label htmlFor="message" className="form-label">Message</label>
            <textarea id="message" name="message" value={form.message} onChange={onChange} rows={5} required placeholder="Décrivez votre projet..." className="glass-input resize-none" />
          </div>

          <div>
            <Magnetic strength={0.12} className="w-full">
              <button type="submit" className="btn-primary w-full" disabled={status === 'sending'}>
                {label}
              </button>
            </Magnetic>
            <p role="status" className="text-sm text-center mt-4 text-ink-2 min-h-5">
              {status === 'error' && "L'envoi a échoué. Vous pouvez aussi me joindre sur LinkedIn."}
              {status === 'sent' && 'Merci, je vous réponds rapidement.'}
            </p>
          </div>
        </form>
          </div>
        </div>
      </div>
    </section>
  )
}
