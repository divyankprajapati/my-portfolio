import React, { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageSquareText,
  Pencil,
  Phone,
  Send,
  Tag,
  User,
} from 'lucide-react'
import { FaGithub, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6'
import './Contact.css'

const EMAIL = 'prajapatidivyank251@gmail.com'
const PHONE = '+91 9016747804'
const PHONE_HREF = 'tel:+919016747804'

const CONTACT_CARDS = [
  {
    icon: Mail,
    label: 'Email Me',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
  },
  {
    icon: Phone,
    label: 'Call Me',
    value: PHONE,
    href: PHONE_HREF,
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Mehsana, Gujarat, India 384325',
    href: undefined,
  },
]

const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    href: 'https://github.com/divyankprajapati',
    icon: FaGithub,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com',
    icon: FaLinkedinIn,
  },
  {
    label: 'X (Twitter)',
    href: 'https://x.com',
    icon: FaXTwitter,
  },
  {
    label: 'Email',
    href: `mailto:${EMAIL}`,
    icon: Mail,
  },
]

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)
  const reducedMotion = useReducedMotion() ?? false

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    navigator.clipboard?.writeText(EMAIL)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') ?? '').trim()
    const sender = String(form.get('email') ?? '').trim()
    const subject = String(form.get('subject') ?? '').trim()
    const message = String(form.get('message') ?? '').trim()
    const body = `Hi Divyank,\n\n${message}\n\nFrom: ${name}\nReply to: ${sender}`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject || `Portfolio message from ${name}`
    )}&body=${encodeURIComponent(body)}`
    setSubmitted(true)
  }

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      {/* Decorative corner dot matrices */}
      <div className="contact-dots contact-dots--tr" aria-hidden="true" />
      <div className="contact-dots contact-dots--bl" aria-hidden="true" />

      <div className="contact-container">
        <div className="contact-main-grid">
          {/* Left Column: Heading + Stacked Contact Info Cards + Paper Plane */}
          <motion.div
            className="contact-left-col"
            initial={reducedMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="contact-eyebrow-row">
              <span className="contact-line" aria-hidden="true" />
              <p className="contact-eyebrow">
                Get <em>In Touch</em>
              </p>
              <span className="contact-line" aria-hidden="true" />
            </div>

            <h2 id="contact-title" className="contact-title">
              Contact <em>Me</em>
            </h2>

            <p className="contact-availability">
              <span className="contact-status-dot" aria-hidden="true" />
              <span>OPEN TO FULL STACK &amp; MERN ROLES</span>
            </p>

            <p className="contact-lead">
              Open to full-stack software engineering roles: React.js, Next.js, Node.js,
              Express.js &amp; MongoDB teams building fast, AI-powered web products.
            </p>

            <div className="contact-intro-divider" aria-hidden="true" />

            <div className="contact-info-stack">
              <div className="contact-cards-list">
                {CONTACT_CARDS.map((item, idx) => {
                  const Icon = item.icon
                  const cardContent = (
                    <>
                      <span className="contact-card-icon" aria-hidden="true">
                        <Icon size={18} />
                      </span>
                      <span className="contact-card-copy">
                        <strong>{item.label}</strong>
                        <small>{item.value}</small>
                      </span>
                      {item.label === 'Email Me' && (
                        <button
                          type="button"
                          className={`contact-copy-btn${copied ? ' is-copied' : ''}`}
                          onClick={handleCopyEmail}
                          aria-label="Copy email address"
                        >
                          {copied ? <Check size={13} /> : <Copy size={13} />}
                          <span>{copied ? 'Copied' : 'Copy'}</span>
                        </button>
                      )}
                    </>
                  )

                  return (
                    <motion.div
                      key={item.label}
                      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.45,
                        delay: reducedMotion ? 0 : 0.08 + idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {item.href ? (
                        <a className="contact-info-card" href={item.href}>
                          {cardContent}
                        </a>
                      ) : (
                        <div className="contact-info-card">{cardContent}</div>
                      )}
                    </motion.div>
                  )
                })}
              </div>

              {/* Animated Paper Plane & Dashed Flight Path */}
              <motion.div
                className="contact-plane-decor"
                aria-hidden="true"
                animate={
                  reducedMotion
                    ? undefined
                    : { y: [0, -7, 0], rotate: [0, 2.5, 0] }
                }
                transition={{
                  duration: 4.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <svg viewBox="0 0 120 140" fill="none" className="contact-plane-svg">
                  <defs>
                    <linearGradient id="planeTrailGrad" x1="16" y1="130" x2="66" y2="50" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
                      <stop offset="45%" stopColor="currentColor" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="currentColor" stopOpacity="0.85" />
                    </linearGradient>
                  </defs>
                  {/* Graceful S-curve dashed trail ending cleanly behind the tail */}
                  <path
                    d="M 16 128 C 12 98, 62 106, 56 80 C 52 64, 34 72, 40 56 C 44 46, 54 44, 62 42"
                    stroke="url(#planeTrailGrad)"
                    strokeWidth="1.75"
                    strokeDasharray="4 5"
                    strokeLinecap="round"
                  />
                  {/* Crisp 3D Origami Paper Plane */}
                  <g>
                    {/* Top-left wing (brightest) */}
                    <path
                      d="M 52 26 L 106 12 L 69 33 Z"
                      fill="currentColor"
                      opacity="0.98"
                    />
                    {/* Center inner fold (deep shadow) */}
                    <path
                      d="M 69 33 L 106 12 L 73 46 L 70 36 Z"
                      fill="currentColor"
                      opacity="0.52"
                    />
                    {/* Bottom-right wing (medium tone) */}
                    <path
                      d="M 73 37 L 106 12 L 88 47 Z"
                      fill="currentColor"
                      opacity="0.82"
                    />
                    {/* Small underside keel */}
                    <path
                      d="M 70 36 L 73 46 L 79 40 Z"
                      fill="currentColor"
                      opacity="0.38"
                    />
                  </g>
                </svg>
              </motion.div>
            </div>
          </motion.div>

          {/* Center Glowing Vertical Divider with Star */}
          <div className="contact-center-divider" aria-hidden="true">
            <span className="contact-divider-line" />
            <span className="contact-divider-star">✦</span>
            <span className="contact-divider-line" />
          </div>

          {/* Right Column: Glowing Send a Message Form Card */}
          <motion.form
            className="contact-form-card"
            onSubmit={handleSubmit}
            initial={reducedMotion ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: reducedMotion ? 0 : 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="contact-form-header">
              <span className="contact-form-badge" aria-hidden="true">
                <MessageSquareText size={20} />
              </span>
              <div>
                <h3>
                  Send a <em>Message</em>
                </h3>
                <p>I&apos;ll get back to you as soon as possible.</p>
              </div>
            </div>

            <div className="contact-fields-row">
              <div className="contact-input-wrap">
                <User size={15} className="contact-input-icon" aria-hidden="true" />
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Your Name *"
                  aria-label="Your Name"
                  required
                />
              </div>

              <div className="contact-input-wrap">
                <Mail size={15} className="contact-input-icon" aria-hidden="true" />
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="Your Email *"
                  aria-label="Your Email"
                  required
                />
              </div>
            </div>

            <div className="contact-input-wrap">
              <Tag size={15} className="contact-input-icon" aria-hidden="true" />
              <input
                type="text"
                name="subject"
                placeholder="Subject *"
                aria-label="Subject"
                required
              />
            </div>

            <div className="contact-input-wrap contact-input-wrap--textarea">
              <Pencil size={15} className="contact-input-icon" aria-hidden="true" />
              <textarea
                name="message"
                rows={4}
                placeholder="Your Message *"
                aria-label="Your Message"
                required
              />
            </div>

            <div className="contact-submit-wrap">
              <button type="submit" className="contact-submit-btn">
                <Send size={15} aria-hidden="true" />
                <span>{submitted ? 'Open Email Again' : 'Send Message'}</span>
                <ArrowRight size={15} className="contact-submit-arrow" aria-hidden="true" />
              </button>
            </div>
          </motion.form>
        </div>

        {/* Quick Links & Live Local Time Strip */}
        <motion.div
          className="contact-quick-strip"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: reducedMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <a
            href="https://github.com/divyankprajapati"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-quick-item"
          >
            <span>GitHub</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-quick-item"
          >
            <span>LinkedIn</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a
            href="/Divyank_Prajapati_Resume.pdf"
            download
            className="contact-quick-item"
          >
            <span>My resume</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <div className="contact-quick-item contact-quick-item--time">
            <span>Mehsana, Gujarat, India 384325</span>
            <MapPin size={15} aria-hidden="true" />
          </div>
        </motion.div>

        {/* Bottom Follow Me & Tagline */}
        <motion.footer
          className="contact-bottom-footer"
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: reducedMotion ? 0 : 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="contact-follow-row">
            <span className="contact-follow-line" aria-hidden="true" />
            <span className="contact-follow-label">
              Follow <em>Me</em>
            </span>
            <span className="contact-follow-line" aria-hidden="true" />
          </div>

          <div className="contact-social-row" aria-label="Social profiles">
            {SOCIAL_LINKS.map((item, idx) => {
              const Icon = item.icon
              const isExternal = item.href.startsWith('http')
              return (
                <React.Fragment key={item.label}>
                  <a
                    href={item.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={item.label}
                    className="contact-social-circle"
                  >
                    <Icon size={16} aria-hidden="true" />
                  </a>
                  {idx < SOCIAL_LINKS.length - 1 && (
                    <span className="contact-social-sep" aria-hidden="true" />
                  )}
                </React.Fragment>
              )
            })}
          </div>

          <div className="contact-tagline-row">
            <span className="contact-tagline-line" aria-hidden="true" />
            <p className="contact-tagline">LET&apos;S CREATE SOMETHING AMAZING TOGETHER</p>
            <span className="contact-tagline-line" aria-hidden="true" />
          </div>
        </motion.footer>
      </div>
    </section>
  )
}

export default Contact
