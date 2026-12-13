import React from 'react'
import { motion } from 'framer-motion'
import './About.css'

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] as const },
})

const fadeIn = (delay: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.8, delay, ease: 'easeOut' as const },
})

const STATS = [
  {
    number: '1+',
    label: 'Years Experience',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/>
      </svg>
    ),
  },
  {
    number: '10+',
    label: 'Projects Completed',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
      </svg>
    ),
  },
  {
    number: '100%',
    label: 'Dedication',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>
      </svg>
    ),
  },
  {
    number: 'Always',
    label: 'Learning & Growing',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>
      </svg>
    ),
  },
]

const About: React.FC = () => {
  return (
    <section id="about" className="about-section">

      {/* ── Decorations ── */}
      <div className="about-corner-tl" />
      <div className="about-corner-br" />
      <div className="about-dots about-dots-tl" />
      <div className="about-dots about-dots-br" />

      {/* ── Main grid ── */}
      <div className="about-grid">

        {/* ── Left column ── */}
        <div>
          <motion.div className="about-label" {...fadeIn(0.1)}>
            <span className="about-label-line" />
            About Me
            <span className="about-label-line" />
          </motion.div>

          <motion.h2 className="about-heading" {...fadeUp(0.2)}>
            <span className="about-heading-white">About </span>
            <span className="about-heading-gold">Me</span>
          </motion.h2>

          <motion.p className="about-sublabel" {...fadeIn(0.3)}>
            LET ME INTRODUCE MYSELF
          </motion.p>

          <motion.p className="about-body" {...fadeUp(0.4)}>
            I'm Divyank Prajapati, a passionate Full Stack Developer
            who loves turning ideas into innovative and scalable web
            applications. I enjoy working with modern technologies
            and continuously learning to stay ahead in the tech world.
          </motion.p>

          <motion.p className="about-body" {...fadeUp(0.5)}>
            My goal is to build impactful solutions, contribute to
            exciting projects, and grow as a professional developer.
          </motion.p>

          <motion.a
            href="#projects"
            className="about-btn"
            {...fadeUp(0.6)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Explore My Work →
          </motion.a>
        </div>

        {/* ── Right column: cards ── */}
        <div className="about-cards">
          <motion.div className="about-card" {...fadeUp(0.3)}>
            <div className="about-card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
              </svg>
            </div>
            <div>
              <h3 className="about-card-title">
                <span className="about-card-title-white">What I </span>
                <span className="about-card-title-gold">Do</span>
              </h3>
              <p className="about-card-text">
                I build modern, responsive and user-friendly web
                applications using technologies like React, Next.js,
                Node.js, and more.
              </p>
            </div>
          </motion.div>

          <motion.div className="about-card" {...fadeUp(0.45)}>
            <div className="about-card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/>
              </svg>
            </div>
            <div>
              <h3 className="about-card-title">
                <span className="about-card-title-white">My Career </span>
                <span className="about-card-title-gold">Goals</span>
              </h3>
              <p className="about-card-text">
                My goal is to become a highly skilled Full Stack Developer,
                contribute to impactful projects, and grow into a technical
                leader while helping the community through knowledge
                sharing and innovation.
              </p>
            </div>
          </motion.div>
        </div>

      </div>

      {/* ── Stats bar ── */}
      <motion.div className="about-stats" {...fadeIn(0.6)}>
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            className="about-stat"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
          >
            <span className="about-stat-icon">{s.icon}</span>
            <div>
              <div className="about-stat-number">{s.number}</div>
              <div className="about-stat-label">{s.label}</div>
            </div>
          </motion.div>
        ))}
      </motion.div>

    </section>
  )
}

export default About
