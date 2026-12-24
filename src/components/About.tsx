import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Calendar,
  Code2,
  GraduationCap,
  MapPin,
  Sparkles,
  Target,
  X,
} from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import heroManImg from '../assets/hero-portrait.jpg'
import './About.css'

const DETAILS = [
  { label: 'Location', value: 'Mehsana, Gujarat, India 384325', icon: MapPin },
  { label: 'Current Role', value: 'Full Stack Developer at Limbani Software', icon: Briefcase },
  { label: 'Education', value: 'B.E. Computer · 7.74 CGPA', icon: GraduationCap },
  {
    label: 'Specialty',
    value: 'MERN Stack, REST APIs, AI Agents & Prompt Engineering',
    icon: Sparkles,
  },
]

const ARCHIVE_CARDS = [
  {
    num: '01',
    tag: 'WHAT I DO',
    title: 'Modern Web Applications',
    text: 'I build modern, responsive and user-friendly web applications using React, Next.js, Node.js and more.',
    linkLabel: 'View skills',
    href: '#skills',
    icon: Code2,
  },
  {
    num: '02',
    tag: 'CAREER GOALS',
    title: 'Engineering & Leadership',
    text: 'To become a highly skilled Full Stack Developer, contribute to impactful projects and grow into a technical leader.',
    linkLabel: 'See experience',
    href: '#experience',
    icon: Target,
  },
  {
    num: '03',
    tag: 'SPECIALTY',
    title: 'MERN, APIs & AI Agents',
    text: 'Experienced in REST APIs, AI Agents, Prompt Engineering, testing and performance optimization.',
    linkLabel: 'Explore work',
    href: '#skills',
    icon: Sparkles,
  },
]

const EDUCATION_ITEMS = [
  {
    num: '01',
    label: 'B.E. Computer',
    degree: 'Bachelor of Engineering (B.E.)',
    college: 'Gujarat Technological University (GTU)',
    field: 'Computer Engineering',
    startYear: '2021',
    endYear: '2025',
    grade: '7.74 CGPA',
  },
  {
    num: '02',
    label: 'HSC (12th)',
    degree: 'Higher Secondary Certificate (HSC)',
    college: 'GSEB Board · Mehsana, Gujarat',
    field: 'Science Stream (PCM)',
    startYear: '2019',
    endYear: '2021',
    grade: 'Completed',
  },
  {
    num: '03',
    label: 'SSC (10th)',
    degree: 'Secondary School Certificate (SSC)',
    college: 'GSEB Board · Mehsana, Gujarat',
    field: 'General Studies & Mathematics',
    startYear: '2018',
    endYear: '2019',
    grade: 'Completed',
  },
]

const About: React.FC = () => {
  const [eduOpen, setEduOpen] = useState(false)
  const [activeEduIdx, setActiveEduIdx] = useState(0)
  const activeEdu = EDUCATION_ITEMS[activeEduIdx] ?? EDUCATION_ITEMS[0]

  useEffect(() => {
    if (!eduOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setEduOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [eduOpen])

  return (
    <section id="about" className="about-section" aria-labelledby="about-heading">
      <div className="about-container">
        <header className="about-section-header">
          <div>
            <p className="about-eyebrow">LET ME INTRODUCE MYSELF</p>
            <h2 id="about-heading" className="about-section-title">
              About <em>Me.</em>
            </h2>
          </div>

          <button
            type="button"
            className="about-education-button bracket-hover"
            onClick={() => setEduOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={eduOpen}
          >
            <GraduationCap size={17} aria-hidden="true" />
            <span>Education</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </button>
        </header>

        {/* ── Top Featured Developer Card ── */}
        <motion.article
          className="about-featured-card"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >

          {/* Left: Framed Profile Snapshot Preview */}
          <div className="about-snapshot">
            <div className="about-snapshot-bar">
              <div className="about-snapshot-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="about-snapshot-path">divyank.dev / profile</span>
              <span className="about-snapshot-status">Available</span>
            </div>

            <div className="about-snapshot-body">
              <div className="about-snapshot-metrics">
                <button
                  type="button"
                  className="about-metric about-metric-clickable"
                  onClick={() => setEduOpen(true)}
                  aria-label="Open education details"
                >
                  <span className="about-metric-label">DEGREE</span>
                  <strong className="about-metric-value">7.74 CGPA</strong>
                  <small>B.E. Computer · View ↗</small>
                </button>
                <div className="about-metric is-accent">
                  <span className="about-metric-label">CURRENTLY AT</span>
                  <strong className="about-metric-value">Limbani Software</strong>
                  <small>Full Stack Developer</small>
                </div>
              </div>

              <dl className="about-snapshot-list">
                {DETAILS.map(detail => {
                  const Icon = detail.icon
                  const isEducation = detail.label === 'Education'
                  return (
                    <div
                      key={detail.label}
                      className={`about-snapshot-row${isEducation ? ' is-clickable' : ''}`}
                      onClick={isEducation ? () => setEduOpen(true) : undefined}
                      role={isEducation ? 'button' : undefined}
                      tabIndex={isEducation ? 0 : undefined}
                      onKeyDown={
                        isEducation
                          ? e => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault()
                                setEduOpen(true)
                              }
                            }
                          : undefined
                      }
                      aria-label={isEducation ? 'Open education details popup' : undefined}
                    >
                      <dt>
                        <Icon size={14} aria-hidden="true" />
                        <span>{detail.label}</span>
                      </dt>
                      <dd>
                        <span>{detail.value}</span>
                        {isEducation && <span className="about-edu-pill">Details ↗</span>}
                      </dd>
                    </div>
                  )
                })}
              </dl>
            </div>
          </div>

          {/* Right: Editorial Intro Copy */}
          <div className="about-featured-copy">
            <p className="about-card-kicker">WHAT I BUILD</p>
            <h3 className="about-title">
              Full Stack &amp; Modern Web
            </h3>
            <p className="about-italic-lead">
              Turning ideas into fast, scalable web applications.
            </p>
            <p className="about-body-text">
              A passionate Full Stack Developer building modern products with React.js,
              Node.js, Express.js and MongoDB—focused on clean architecture, REST APIs,
              AI Agents and performance optimization.
            </p>

            <div className="about-featured-links">
              <a className="about-text-link" href="#skills">
                Explore skills <span aria-hidden="true">→</span>
              </a>
              <div className="about-social-pills" aria-label="Social profiles">
                <a
                  className="about-social-pill bracket-hover"
                  href="https://github.com/divyankprajapati"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile (opens in a new tab)"
                >
                  <FaGithub aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  className="about-social-pill bracket-hover"
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile (opens in a new tab)"
                >
                  <FaLinkedin aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Portrait Dock Slot */}
          <div id="about-portrait-slot" className="about-portrait-wrap">
            <span className="about-portrait-glow" aria-hidden="true" />
            <img
              src={heroManImg}
              alt="Divyank Prajapati"
              className="about-portrait-img"
            />
          </div>
        </motion.article>

        {/* ── Divider Heading ── */}
        <div className="about-archive-header">
          <span className="about-archive-label">HIGHLIGHTS &amp; GOALS</span>
          <span className="about-archive-line" aria-hidden="true" />
        </div>

        {/* ── 3-Column Engineering Cards ── */}
        <div className="about-archive-grid">
          {ARCHIVE_CARDS.map((card, i) => {
            const Icon = card.icon
            return (
              <motion.article
                key={card.num}
                className="about-archive-card"
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.65, delay: i * 0.16, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="about-archive-meta">
                  <span className="about-archive-num">{card.num} · {card.tag}</span>
                  <span className="about-archive-icon-badge" aria-hidden="true">
                    <Icon size={15} />
                  </span>
                </div>
                <h3 className="about-archive-title">{card.title}</h3>
                <p className="about-archive-text">{card.text}</p>
                <a className="about-text-link" href={card.href}>
                  {card.linkLabel} <span aria-hidden="true">→</span>
                </a>
              </motion.article>
            )
          })}
        </div>

      </div>

      {/* ── Education Folder-Tab Popup Modal ── */}
      <AnimatePresence>
        {eduOpen && (
          <motion.div
            className="about-edu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.26, ease: 'easeOut' }}
            onClick={() => setEduOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="edu-modal-title"
          >
            <motion.div
              className="about-edu-folder-wrap"
              initial={{ opacity: 0, scale: 0.94, y: 28 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 18 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={e => e.stopPropagation()}
            >
              {/* Top-left angled folder tab */}
              <div className="about-edu-tab-row">
                <div className="about-edu-folder-tab">
                  <span>Divyank Prajapati, Full-Stack Developer</span>
                </div>
                <button
                  type="button"
                  className="about-edu-close bracket-hover"
                  onClick={() => setEduOpen(false)}
                  aria-label="Close education popup"
                >
                  <X size={17} />
                </button>
              </div>

              {/* Black folder body */}
              <div className="about-edu-modal">
                <div className="about-edu-main-grid">
                  {/* Left: Large numbered list */}
                  <ul className="about-edu-nav-list" aria-label="Education sections">
                    {EDUCATION_ITEMS.map((item, idx) => {
                      const isActive = idx === activeEduIdx
                      return (
                        <motion.li
                          key={item.num}
                          initial={{ opacity: 0, x: -18 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.36, delay: 0.06 + idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <button
                            type="button"
                            className={`about-edu-nav-item${isActive ? ' is-active' : ''}`}
                            onClick={() => setActiveEduIdx(idx)}
                            onMouseEnter={() => setActiveEduIdx(idx)}
                          >
                            <span className="about-edu-nav-num">{item.num}</span>
                            <span className="about-edu-nav-label">{item.label}</span>
                          </button>
                        </motion.li>
                      )
                    })}
                  </ul>

                  {/* Right: Active item details */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeEdu.num}
                      className="about-edu-detail-panel"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="about-edu-detail-top">
                        {activeEdu.grade && (
                          <span className="about-edu-score">
                            <Award size={13} aria-hidden="true" />
                            <span>{activeEdu.grade}</span>
                          </span>
                        )}
                        <span className="about-edu-period">
                          <Calendar size={13} aria-hidden="true" />
                          <span>{activeEdu.startYear} – {activeEdu.endYear}</span>
                        </span>
                      </div>

                      <h3 id="edu-modal-title" className="about-edu-detail-title">
                        {activeEdu.degree}
                      </h3>

                      <dl className="about-edu-fields-grid">
                        <div className="about-edu-field-row">
                          <dt>Degree / Qualification</dt>
                          <dd>{activeEdu.degree}</dd>
                        </div>
                        <div className="about-edu-field-row">
                          <dt>College / University</dt>
                          <dd>{activeEdu.college}</dd>
                        </div>
                        <div className="about-edu-field-row">
                          <dt>Field of Study</dt>
                          <dd>{activeEdu.field}</dd>
                        </div>
                        <div className="about-edu-field-row">
                          <dt>Start Year</dt>
                          <dd>{activeEdu.startYear}</dd>
                        </div>
                        <div className="about-edu-field-row">
                          <dt>End Year</dt>
                          <dd>{activeEdu.endYear}</dd>
                        </div>
                        {activeEdu.grade && (
                          <div className="about-edu-field-row">
                            <dt>Grade / CGPA</dt>
                            <dd className="is-accent">{activeEdu.grade}</dd>
                          </div>
                        )}
                      </dl>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Bottom bar */}
                <div className="about-edu-footer">
                  <div className="about-edu-footer-links">
                    <a
                      href="https://github.com/divyankprajapati"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                    <a href="/Divyank_Prajapati_Resume.pdf" download>
                      <span>My resume</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                    <a
                      href="https://www.linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                    <span className="about-edu-footer-loc">Mehsana, Gujarat, India 384325</span>
                  </div>

                  <a
                    href="mailto:prajapatidivyank251@gmail.com"
                    className="about-edu-cta"
                    onClick={() => setEduOpen(false)}
                  >
                    <span>Let&apos;s talk</span>
                    <span className="about-edu-cta-circle" aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default About
