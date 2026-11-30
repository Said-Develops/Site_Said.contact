/*
  CONTACT — grande carte en verre entourée d'une bordure dégradée qui tourne :
  à gauche l'invitation et les liens directs, à droite le formulaire (Formspree).
*/
import { useRef, useState } from 'react'
import { useReveal } from '../../lib/useReveal'
import { Blob, SectionHeader, LINKEDIN_URL, GITHUB_URL, LinkedInIcon, GitHubIcon, ArrowIcon } from '../ui/Bits'
import Magnetic from '../ui/Magnetic'
import cvPdf from '../../assets/Cv_Said_Kraimbah.pdf'

const FORMSPREE_URL = 'https://formspree.io/f/xeojbnbw'

const LINKS = [
  { href: LINKEDIN_URL, label: 'LinkedIn', hint: 'Échangeons sur LinkedIn', Icon: LinkedInIcon, external: true },
  { href: GITHUB_URL, label: 'GitHub', hint: 'Voir mon code', Icon: GitHubIcon, external: true },
]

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

  const label = { idle: 'Envoyer le message', sending: 'Envoi…', sent: 'Message envoyé !', error: 'Réessayer' }[status]

  return (
    <section id="contact" ref={root} className="section">
      <Blob color="purple" size={340} style={{ top: 60, right: -100 }} />
      <Blob color="cyan" size={300} style={{ bottom: 40, left: -120 }} />

      <div className="section-container">
        <div data-reveal="fade" className="glow-card">
          <div className="glow-card-inner grid lg:grid-cols-2 gap-12 lg:gap-16 p-7 md:p-12 lg:p-16">
            <div className="flex flex-col">
              <SectionHeader index="05" label="Contact">
                Travaillons <span className="text-gradient">ensemble</span>.
              </SectionHeader>
              <p className="text-ink-2 text-lg -mt-2">
                Un projet en tête ? Une opportunité ? N&apos;hésitez pas à me contacter.
              </p>

              <div data-reveal="stagger" className="space-y-3 mt-10">
                {LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="link-card"
                  >
                    <span className="flex items-center gap-4">
                      <span className="w-10 h-10 rounded-xl grid place-items-center bg-paper-3">
                        <link.Icon className="w-5 h-5" />
                      </span>
                      <span>
                        <span className="block font-semibold">{link.label}</span>
                        <span className="block text-sm text-ink-2">{link.hint}</span>
                      </span>
                    </span>
                    <ArrowIcon className="w-5 h-5 text-mute" />
                  </a>
                ))}
                <a href={cvPdf} download className="link-card">
                  <span className="flex items-center gap-4">
                    <span className="w-10 h-10 rounded-xl grid place-items-center bg-paper-3">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5zM14 3v5h5M12 12v6m0 0-3-3m3 3 3-3" />
                      </svg>
                    </span>
                    <span>
                      <span className="block font-semibold">Mon CV</span>
                      <span className="block text-sm text-ink-2">Télécharger en PDF</span>
                    </span>
                  </span>
                  <ArrowIcon className="w-5 h-5 text-mute" />
                </a>
              </div>
            </div>

            <form onSubmit={onSubmit} className="space-y-5 lg:pt-2">
              <div className="grid sm:grid-cols-2 gap-5">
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
                <textarea id="message" name="message" value={form.message} onChange={onChange} rows={7} required placeholder="Décrivez votre projet..." className="glass-input resize-none" />
              </div>
              <div>
                <Magnetic strength={0.12} className="w-full">
                  <button type="submit" className="btn-primary w-full !py-4" disabled={status === 'sending'}>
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
