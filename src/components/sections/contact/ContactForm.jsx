/*
  CONTACTFORM — formulaire de contact envoyé via Formspree.
  État : idle → sending → sent (revient à idle après 4 s) ou error.
*/
import { useState } from 'react'
import { FORMSPREE_URL } from '../../../data/site'
import Magnetic from '../../ui/Magnetic'

const EMPTY = { nom: '', email: '', message: '' }
const BUTTON_LABEL = { idle: 'Envoyer', sending: 'Envoi…', sent: 'Envoyé !', error: 'Réessayer' }

function Field({ id, label, multiline = false, ...input }) {
  const Tag = multiline ? 'textarea' : 'input'
  return (
    <div>
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <Tag id={id} className={`glass-input ${multiline ? 'resize-none' : ''}`} required {...input} />
    </div>
  )
}

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('idle')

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
      setForm(EMPTY)
      setStatus('sent')
      setTimeout(() => setStatus('idle'), 4000)
    } catch (error) {
      console.error('Envoi du formulaire impossible :', error)
      setStatus('error')
    }
  }

  return (
    <form onSubmit={onSubmit} data-reveal="stagger" className="relative z-10 space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <Field id="name" name="nom" label="Nom" type="text" placeholder="Votre nom" autoComplete="name" value={form.nom} onChange={onChange} />
        <Field id="email" name="email" label="Email" type="email" placeholder="votre@email.com" autoComplete="email" value={form.email} onChange={onChange} />
      </div>
      <Field id="message" name="message" label="Message" multiline rows={5} placeholder="Décrivez votre projet..." value={form.message} onChange={onChange} />

      <div>
        <Magnetic strength={0.12} className="w-full">
          <button type="submit" className="btn-primary w-full" disabled={status === 'sending'}>
            {BUTTON_LABEL[status]}
          </button>
        </Magnetic>
        <p role="status" className="text-sm text-center mt-4 text-ink-2 min-h-5">
          {status === 'error' && "L'envoi a échoué. Vous pouvez aussi me joindre sur LinkedIn."}
          {status === 'sent' && 'Merci, je vous réponds rapidement.'}
        </p>
      </div>
    </form>
  )
}
