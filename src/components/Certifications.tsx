import React from 'react'
import { motion } from 'framer-motion'
import { Award, ArrowUpRight, Star, Trophy } from 'lucide-react'
import './Certifications.css'

const certifications = [
  { issuer: 'GOOGLE', title: 'Foundations of User Experience (UX) Design', detail: 'Coursera · Professional Certificate', date: '2024', mark: 'UX' },
  { issuer: 'META', title: 'Front-End Developer Professional Certificate', detail: 'Coursera · Professional Certificate', date: '2024', mark: 'FE' },
  { issuer: 'FREECODECAMP', title: 'Responsive Web Design', detail: 'freeCodeCamp · Developer Certification', date: '2023', mark: 'RWD' },
]

const achievements = [
  { icon: Trophy, label: 'HACKATHON', title: 'Build for Good finalist', text: 'Selected as a finalist for a community-focused product concept.', year: '2024' },
  { icon: Star, label: 'COMMUNITY', title: 'Open-source contributor', text: 'Contributed documentation and interface improvements to developer tools.', year: '2024' },
]

const Certifications: React.FC = () => (
  <section className="credentials-section" id="certifications" aria-labelledby="credentials-title">
    <div className="credentials-container">
      <motion.header className="credentials-header" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
        <div>
          <p className="credentials-eyebrow">MILESTONES & CONTINUOUS LEARNING</p>
          <h2 className="credentials-title" id="credentials-title">Credentials & <em>recognition.</em></h2>
        </div>
        <p className="credentials-intro">A few learning milestones and moments that keep me curious and moving forward.</p>
      </motion.header>

      <div className="credentials-layout">
        <div className="certification-column">
          <div className="credentials-subhead"><Award size={17} /><h3>Certifications</h3><span>03</span></div>
          <div className="certification-list">
            {certifications.map((item, index) => (
              <motion.article className="certification-card" key={item.title} initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}>
                <div className="certification-mark" aria-hidden="true">{item.mark}</div>
                <div className="certification-copy"><p>{item.issuer} <span>· {item.date}</span></p><h4>{item.title}</h4><small>{item.detail}</small></div>
                <ArrowUpRight className="certification-arrow" size={17} aria-hidden="true" />
              </motion.article>
            ))}
          </div>
        </div>

        <div className="achievement-column">
          <div className="credentials-subhead"><Trophy size={17} /><h3>Achievements</h3><span>02</span></div>
          <div className="achievement-list">
            {achievements.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.article className="achievement-card" key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}>
                  <div className="achievement-meta"><span className="achievement-icon"><Icon size={16} /></span><span>{item.label}</span><time>{item.year}</time></div>
                  <h4>{item.title}</h4><p>{item.text}</p>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>
      <p className="credentials-note">SAMPLE CONTENT <span>·</span> Replace with your verified credentials and achievements.</p>
    </div>
  </section>
)

export default Certifications
