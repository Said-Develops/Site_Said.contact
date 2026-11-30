/*
  CONTACT — formulaire en verre dépoli, envoyé via Formspree.
*/
import { useRef, useState } from 'react'
import { useReveal } from '../../lib/useReveal'
import { Blob } from '../ui/Bits'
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

  const label = { idle: 'Envoyer', sending: 'Envoi…', sent: 'Envoyé !', error: 'Réessayer' }[status]

  return (
    <section id="contact" ref={root} className="section">
      <Blob color="purple" size={290} style={{ top: 80, right: -80 }} />

      <div className="section-container">
        <div className="max-w-2xl mx-auto text-center">
          <p data-reveal="fade" className="section-title">Contact</p>
          <h2 data-reveal="lines" className="section-heading">Travaillons ensemble.</h2>
          <p data-reveal="fade" className="text-ink-2 mb-12">
            Un projet en tête ? Une opportunité ? N&apos;hésitez pas à me contacter.
          </p>
        </div>

        <form onSubmit={onSubmit} data-reveal="stagger" className="max-w-xl mx-auto space-y-6">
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
    </section>
  )
}
