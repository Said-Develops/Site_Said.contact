/*
  CONTACT - Section formulaire minimaliste
*/

import { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({ nom: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await fetch('https://formspree.io/f/xeojbnbw', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      setFormData({ nom: '', email: '', message: '' })
      setIsSubmitted(true)
      setTimeout(() => setIsSubmitted(false), 3000)
    } catch (error) {
      console.error('Erreur:', error)
    }
    setIsSubmitting(false)
  }

  return (
    <section id="contact" className="relative">
      <div className="divider" />

      {/* Blob décoratif */}
      <div className="gradient-blob blob-purple w-72 h-72 top-20 -right-20" />

      <div className="section-container">
        <div className="max-w-2xl mx-auto text-center">
          <p className="section-title animate-fade-in-up">Contact</p>
          <h2 className="section-heading animate-fade-in-up delay-100">
            Travaillons ensemble.
          </h2>
          <p className="text-secondary mb-12 animate-fade-in-up delay-200">
            Un projet en tête ? Une opportunité ? N'hésitez pas à me contacter.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="max-w-xl mx-auto space-y-6 animate-fade-in-up delay-300"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="form-label">
                Nom
              </label>
              <input
                type="text"
                id="name"
                name="nom"
                value={formData.nom}
                onChange={handleChange}
                required
                placeholder="Votre nom"
                className="glass-input"
              />
            </div>
            <div>
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="votre@email.com"
                className="glass-input"
              />
            </div>
          </div>

          <div>
            <label htmlFor="message" className="form-label">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              required
              placeholder="Décrivez votre projet..."
              className="glass-input resize-none"
            />
          </div>

          <button
            type="submit"
            className="btn-primary w-full btn-animated"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Envoi...' : isSubmitted ? 'Envoyé !' : 'Envoyer'}
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact
