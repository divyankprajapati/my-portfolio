import React from 'react'
import { motion } from 'framer-motion'
import {
  Briefcase,
  Code2,
  ArrowUpRight,
  GraduationCap,
  MapPin,
  Sparkles,
  Target,
} from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import heroManImg from '../assets/hero-man.png'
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

const About: React.FC = () => {
  return (
    <section id="about" className="about-section" aria-labelledby="about-heading">
      <div className="about-container">
        <div className="about-education-row">
          <a className="about-education-button" href="#certifications">
            <GraduationCap size={17} aria-hidden="true" />
            <span>Education</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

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
                <div className="about-metric">
                  <span className="about-metric-label">DEGREE</span>
                  <strong className="about-metric-value">7.74 CGPA</strong>
                  <small>B.E. Computer</small>
                </div>
                <div className="about-metric is-accent">
                  <span className="about-metric-label">CURRENTLY AT</span>
                  <strong className="about-metric-value">Limbani Software</strong>
                  <small>Full Stack Developer</small>
                </div>
              </div>

              <dl className="about-snapshot-list">
                {DETAILS.map(detail => {
                  const Icon = detail.icon
                  return (
                    <div key={detail.label} className="about-snapshot-row">
                      <dt>
                        <Icon size={14} aria-hidden="true" />
                        <span>{detail.label}</span>
                      </dt>
                      <dd>{detail.value}</dd>
                    </div>
                  )
                })}
              </dl>
            </div>
          </div>

          {/* Right: Editorial Intro Copy */}
          <div className="about-featured-copy">
            <p className="about-eyebrow">LET ME INTRODUCE MYSELF</p>
            <h2 id="about-heading" className="about-title">
              About Me &amp; What I Build
            </h2>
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
    </section>
  )
}

export default About
