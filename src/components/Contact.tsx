import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, Send } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import './Contact.css'

const EMAIL = 'prajapatidivyank251@gmail.com'

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') ?? '').trim()
    const sender = String(form.get('email') ?? '').trim()
    const subject = String(form.get('subject') ?? '').trim()
    const message = String(form.get('message') ?? '').trim()
    const body = `Hi Divyank,\n\n${message}\n\nFrom: ${name}\nReply to: ${sender}`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject || `Portfolio message from ${name}`)}&body=${encodeURIComponent(body)}`
    setSubmitted(true)
  }

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-container">
        <motion.header className="contact-header" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
          <p className="contact-eyebrow">HAVE A PROJECT IN MIND?</p>
          <h2 id="contact-title" className="contact-title">Let’s make something <em>matter.</em></h2>
          <p className="contact-lead">Have an idea, opportunity, or just want to say hello? I’d love to hear from you.</p>
        </motion.header>

        <div className="contact-layout">
          <motion.div className="contact-details" initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            <span className="contact-status"><span aria-hidden="true" /> AVAILABLE FOR SELECT PROJECTS</span>
            <h3>Start a conversation.</h3>
            <p className="contact-details-copy">I’m always open to discussing thoughtful products, full stack roles, and interesting collaborations.</p>

            <a className="contact-email-card" href={`mailto:${EMAIL}`}>
              <span className="contact-detail-icon"><Mail size={18} /></span>
              <span><small>EMAIL ME AT</small><strong>{EMAIL}</strong></span>
              <ArrowUpRight size={17} className="contact-detail-arrow" />
            </a>

            <div className="contact-socials" aria-label="Social profiles">
              <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)"><FaLinkedin /><span>LinkedIn</span><ArrowUpRight size={14} /></a>
              <a href="https://github.com/divyankprajapati" target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)"><FaGithub /><span>GitHub</span><ArrowUpRight size={14} /></a>
            </div>
            <p className="contact-link-note">Update LinkedIn with your profile URL before publishing.</p>
          </motion.div>

          <motion.form className="contact-form" onSubmit={handleSubmit} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
            <div className="contact-form-heading"><div><span>01 — DROP A NOTE</span><h3>Send me a message</h3></div><Send size={18} aria-hidden="true" /></div>
            <div className="contact-fields-row">
              <label>Name<input type="text" name="name" autoComplete="name" placeholder="Your name" required /></label>
              <label>Email<input type="email" name="email" autoComplete="email" placeholder="you@example.com" required /></label>
            </div>
            <label>Subject<input type="text" name="subject" placeholder="What’s this about?" /></label>
            <label>Message<textarea name="message" rows={4} placeholder="Tell me a little about it..." required /></label>
            <div className="contact-form-footer">
              <span>Opens your email app to send.</span>
              <button type="submit">{submitted ? 'Open email again' : 'Send message'}<ArrowUpRight size={16} /></button>
            </div>
          </motion.form>
        </div>
        <p className="contact-footer-note">MEHSANA, INDIA <span>·</span> OPEN TO REMOTE COLLABORATION</p>
      </div>
    </section>
  )
}

export default Contact
