/*
  CONTACT - Section formulaire avec animations Framer Motion
*/

import { useState } from 'react'
import { motion } from 'framer-motion'
import FadeIn from '../ui/FadeIn'
import AnimatedBlob from '../ui/AnimatedBlob'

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

      {/* Blob décoratif avec mouvement fluide */}
      <AnimatedBlob
        color="purple"
        size={288}
        position={{ top: 80, right: -80 }}
        delay={2.5}
      />

      <div className="section-container">
        <div className="max-w-2xl mx-auto text-center">
          <FadeIn>
            <p className="section-title">Contact</p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="section-heading">
              Travaillons ensemble.
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-secondary mb-12">
              Un projet en tête ? Une opportunité ? N'hésitez pas à me contacter.
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.3}>
          <form
            onSubmit={handleSubmit}
            className="max-w-xl mx-auto space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.4 }}
              >
                <label htmlFor="name" className="form-label">
                  Nom
                </label>
                <motion.input
                  type="text"
                  id="name"
                  name="nom"
                  value={formData.nom}
                  onChange={handleChange}
                  required
                  placeholder="Votre nom"
                  className="glass-input"
                  whileFocus={{ scale: 1.01, borderColor: 'var(--accent)' }}
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.4 }}
              >
                <label htmlFor="email" className="form-label">
                  Email
                </label>
                <motion.input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="votre@email.com"
                  className="glass-input"
                  whileFocus={{ scale: 1.01, borderColor: 'var(--accent)' }}
                />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.4 }}
            >
              <label htmlFor="message" className="form-label">
                Message
              </label>
              <motion.textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                required
                placeholder="Décrivez votre projet..."
                className="glass-input resize-none"
                whileFocus={{ scale: 1.01, borderColor: 'var(--accent)' }}
              />
            </motion.div>

            <motion.button
              type="submit"
              className="btn-primary w-full btn-animated"
              disabled={isSubmitting}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.4 }}
            >
              {isSubmitting ? 'Envoi...' : isSubmitted ? 'Envoyé !' : 'Envoyer'}
            </motion.button>
          </form>
        </FadeIn>
      </div>
    </section>
  )
}

export default Contact
