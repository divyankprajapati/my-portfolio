import React from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Moon, Phone, Sun } from 'lucide-react'
import {
  SiCss, SiDocker, SiExpress, SiFirebase, SiGit, SiGithub,
  SiHtml5, SiLinux, SiMongodb, SiMysql, SiNextdotjs,
  SiNodedotjs, SiPython, SiReact, SiTailwindcss, SiTypescript,
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa'
import type { ThemeMode } from '../App'
import heroManImg from '../assets/hero-portrait.jpg'
import HeroName from './HeroName'
import './Hero.css'

interface HeroProps {
  theme: ThemeMode
  menuOpen: boolean
  onToggleTheme: () => void
  onOpenMenu: () => void
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] as const },
})

const fadeIn = (delay: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.8, delay, ease: 'easeOut' as const },
})

const HERO_SKILLS = [
  { label: 'React.js', icon: SiReact },
  { label: 'Next.js', icon: SiNextdotjs },
  { label: 'TypeScript', icon: SiTypescript },
  { label: 'Node.js', icon: SiNodedotjs },
  { label: 'Express.js', icon: SiExpress },
  { label: 'MongoDB', icon: SiMongodb },
  { label: 'Tailwind CSS', icon: SiTailwindcss },
  { label: 'Python', icon: SiPython },
  { label: 'Java', icon: FaJava },
  { label: 'MySQL', icon: SiMysql },
  { label: 'Firebase', icon: SiFirebase },
  { label: 'Docker', icon: SiDocker },
  { label: 'Git', icon: SiGit },
  { label: 'GitHub', icon: SiGithub },
  { label: 'HTML5', icon: SiHtml5 },
  { label: 'CSS3', icon: SiCss },
  { label: 'Linux', icon: SiLinux },
]

const Hero: React.FC<HeroProps> = ({
  theme,
  menuOpen,
  onToggleTheme,
  onOpenMenu,
}) => {
  return (
    <section
      id="home"
      className="hero-glow"
      style={{
        position: 'relative', width: '100%', minHeight: '100svh',
        overflowX: 'clip',
        color: 'var(--text-primary)', fontFamily: "'Inter', sans-serif",
      }}
    >
      <div className="hero-surface" aria-hidden="true" />

      {/* Fixed 4-sided viewport frame with rounded inner corners */}
      <div className="viewport-frame" aria-hidden="true">
        <div className="viewport-frame-cutout" />
      </div>

      {/* ── Navbar ── */}
      <motion.nav
        className="hero-nav"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="hero-nav-left">
          <a className="hero-brand" href="#home" aria-label="Divyank Prajapati home">
            <span className="hero-brand-mark" aria-hidden="true">&lt;/&gt;</span>
            <span className="hero-brand-name">Divyank Prajapati</span>
          </a>
          <svg
            className="hero-notch-curve hero-notch-curve-left"
            viewBox="0 0 54 44"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0,0 H54 C30,0 24,44 0,44 Z" fill="var(--hero-frame-bg)" />
          </svg>
        </div>

        <div className="hero-nav-right-tab">
          <svg
            className="hero-notch-curve hero-notch-curve-right"
            viewBox="0 0 54 44"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0,0 H54 V44 C30,44 24,0 0,0 Z" fill="var(--hero-frame-bg)" />
          </svg>
          <div className="hero-nav-right">
            <button
              type="button"
              className="hero-theme-btn bracket-hover"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <motion.a
              href="/Divyank_Prajapati_Resume.pdf"
              download
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="hero-resume-btn bracket-hover"
            >
              <span>Resume</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </motion.a>
          </div>

          <button
            type="button"
            className="hero-menu-trigger bracket-hover"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            onClick={onOpenMenu}
          >
            <span>Menu</span>
            <svg
              className="hero-menu-trigger-icon"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line className="hero-menu-line-top" x1="2" y1="5.5" x2="14" y2="5.5" />
              <line className="hero-menu-line-bottom" x1="5" y1="10.5" x2="14" y2="10.5" />
            </svg>
          </button>
        </div>
      </motion.nav>

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          DESKTOP layout (hidden on mobile)
          â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <div className="hero-desktop-only">

        {/* Top left: role */}
        <motion.div className="hero-side" {...fadeIn(0.6)}
          style={{ position: 'absolute', top: '100px', left: '48px', zIndex: 5, display: 'flex', alignItems: 'center', gap: '14px' }}
        >
        </motion.div>

        {/* Top right: tagline */}
        <motion.div className="hero-side" {...fadeIn(0.8)}
          style={{ position: 'absolute', top: '100px', right: '48px', zIndex: 5 }}
        >
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 300, letterSpacing: '0.03em' }}>
            Let's build something great together.
          </span>
        </motion.div>

        {/* Left contact info */}
        <motion.div className="hero-side hero-contact-info" {...fadeUp(0.9)}>
          <div className="hero-contact-item">
            <MapPin size={15} className="hero-contact-icon" aria-hidden="true" />
            <span>Mehsana, Gujarat, India 384325</span>
          </div>
          <a href="tel:+919016747804" className="hero-contact-item">
            <Phone size={15} className="hero-contact-icon" aria-hidden="true" />
            <span>+91 9016747804</span>
          </a>
          <a href="mailto:prajapatidivyank251@gmail.com" className="hero-contact-item">
            <Mail size={15} className="hero-contact-icon" aria-hidden="true" />
            <span>prajapatidivyank251@gmail.com</span>
          </a>
        </motion.div>

        {/* Centered Display Hero: DIVYANK [pill portrait] / PRAJAPATI + desc + buttons */}
        <div className="hero-content-block">
          <div className="hero-name-lockup">
            <div className="hero-top-name-row">
              <HeroName
                word="first"
                className="hero-name hero-name-top"
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              />
              <div
                id="hero-portrait-slot"
                className="hero-pill-portrait"
              >
                <img
                  src={heroManImg}
                  alt="Divyank Prajapati"
                  className="hero-pill-img"
                />
              </div>
            </div>

            <HeroName
              word="second"
              className="hero-name hero-name-bottom"
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
            />
          </div>

          <motion.p className="hero-desc" {...fadeUp(0.65)}>
            I'm a <span className="hero-desc-accent">MERN Stack Developer</span> at Limbani Software, building modern web applications
            using <span className="hero-desc-accent">React.js</span>, <span className="hero-desc-accent">Node.js</span>, <span className="hero-desc-accent">Express.js</span> and <span className="hero-desc-accent">MongoDB</span>. Experienced in <span className="hero-desc-accent">REST APIs</span>,
            AI Agents, Prompt Engineering, testing and performance optimization.
          </motion.p>

          <motion.div className="hero-cta-row" {...fadeUp(0.8)}>
            <motion.a href="#projects" className="hero-cta-primary bracket-hover" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <span>Explore My Work</span>
              <span className="techix-btn-circle" aria-hidden="true">→</span>
            </motion.a>
            <motion.a href="#contact" className="hero-cta-secondary bracket-hover" whileHover={{ x: 4 }}>
              ✉ Contact Me
            </motion.a>
          </motion.div>
        </div>

      </div>{/* end hero-desktop-only */}

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          MOBILE layout (shown â‰¤600px)
          â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <div className="hero-mobile-wrap">
        {/* Content */}
        <div className="hero-mobile-content">
          <div className="hero-name-lockup">
            <div className="hero-top-name-row">
              <HeroName
                word="first"
                className="hero-name hero-name-top"
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              />
              <div className="hero-pill-portrait">
                <img
                  src={heroManImg}
                  alt="Divyank Prajapati"
                  className="hero-pill-img"
                />
              </div>
            </div>

            <HeroName
              word="second"
              className="hero-name hero-name-bottom"
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
            />
          </div>

          <motion.p className="hero-desc" {...fadeUp(0.5)}>
            I'm a <span className="hero-desc-accent">MERN Stack Developer</span> at Limbani Software, building modern web
            applications using <span className="hero-desc-accent">React.js</span>, <span className="hero-desc-accent">Node.js</span>, <span className="hero-desc-accent">Express.js</span> and{' '}
            <span className="hero-desc-accent">MongoDB</span>. Experienced in <span className="hero-desc-accent">REST APIs</span>,
            AI Agents, Prompt Engineering, testing and performance optimization.
          </motion.p>

          <motion.div className="hero-mobile-btns" {...fadeUp(0.65)}>
            <a href="#projects" className="hero-mobile-btn-primary bracket-hover">Explore My Work →</a>
            <a href="#contact" className="hero-mobile-btn-secondary bracket-hover">Contact Me</a>
          </motion.div>
        </div>

      </div>{/* end hero-mobile-wrap */}

      {/* ── Auto-scrolling Skills Marquee ── */}
      <div className="hero-skills-marquee" aria-label="Technical skills">
        <div className="hero-skills-track">
          {[0, 1].map(loopIdx => (
            <div key={loopIdx} className="hero-skills-group" aria-hidden={loopIdx === 1}>
              {HERO_SKILLS.map(skill => {
                const Icon = skill.icon
                return (
                  <span key={`${loopIdx}-${skill.label}`} className="hero-skill-chip">
                    <Icon className="hero-skill-chip-icon" aria-hidden="true" />
                    <span>{skill.label}</span>
                  </span>
                )
              })}
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}

export default Hero
