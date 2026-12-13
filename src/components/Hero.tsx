import React from 'react'
import { motion } from 'framer-motion'
import profileImg from '../assets/profile.png'
import './Hero.css'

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

const NAV_ITEMS = ['Home', 'About', 'Projects', 'Experience', 'Contact']

const Hero: React.FC = () => {
  return (
    <section
      className="hero-glow"
      style={{
        position: 'relative', width: '100%', height: '100vh',
        overflow: 'hidden', background: '#0a0a0a',
        color: '#ffffff', fontFamily: "'Inter', sans-serif",
      }}
    >

      {/* ── Navbar ── */}
      <motion.nav
        className="hero-nav"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <span style={{
          fontFamily: "'Playfair Display', serif", fontStyle: 'italic',
          fontWeight: 400, fontSize: '1.2rem', color: '#ffffff', letterSpacing: '0.02em',
          whiteSpace: 'nowrap',
        }}>
          Divyank Prajapati
        </span>

        <ul className="hero-nav-links">
          {NAV_ITEMS.map((item, i) => (
            <motion.li key={item} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}>
              <a
                href={`#${item.toLowerCase()}`}
                className="nav-link"
                style={{ color: '#aaaaaa', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 400, letterSpacing: '0.02em', position: 'relative', paddingBottom: '4px' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#ffffff')}
                onMouseLeave={e => (e.currentTarget.style.color = '#aaaaaa')}
              >
                {item}
              </a>
            </motion.li>
          ))}
        </ul>

        <motion.a
          href="/Divyank_Prajapati_Resume.pdf"
          download
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          style={{
            color: '#ffffff', textDecoration: 'none', fontSize: '0.85rem', fontWeight: 500,
            border: '1px solid rgba(255,255,255,0.7)', borderRadius: '50px', padding: '8px 22px',
            display: 'inline-flex', alignItems: 'center', gap: '7px',
            background: 'transparent', whiteSpace: 'nowrap', letterSpacing: '0.03em',
            transition: 'background 0.2s, color 0.2s, border-color 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#ffffff'; e.currentTarget.style.color = '#000000'; e.currentTarget.style.borderColor = '#ffffff' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#ffffff'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.7)' }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
          Resume
        </motion.a>
      </motion.nav>

      {/* ════════════════════════════════
          DESKTOP layout (hidden on mobile)
          ════════════════════════════════ */}
      <div className="hero-desktop-only">

        {/* Top left: role */}
        <motion.div className="hero-side" {...fadeIn(0.6)}
          style={{ position: 'absolute', top: '100px', left: '48px', zIndex: 5, display: 'flex', alignItems: 'center', gap: '14px' }}
        >
          <span style={{ fontSize: '0.78rem', letterSpacing: '0.14em', color: '#aaaaaa', fontWeight: 300 }}>Fullstack Developer</span>
          <motion.span initial={{ width: 0 }} animate={{ width: '30px' }} transition={{ duration: 0.8, delay: 1 }}
            style={{ display: 'inline-block', height: '1px', background: '#aaaaaa' }} />
        </motion.div>

        {/* Top right: tagline */}
        <motion.div className="hero-side" {...fadeIn(0.8)}
          style={{ position: 'absolute', top: '100px', right: '48px', zIndex: 5 }}
        >
          <span style={{ fontSize: '0.78rem', color: '#aaaaaa', fontWeight: 300, letterSpacing: '0.03em' }}>
            Let's build something great together.
          </span>
        </motion.div>

        {/* Center photo */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 2, display: 'flex', justifyContent: 'center' }}>
          <motion.div
            className="photo-mask"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
            style={{ width: '400px', height: '68vh', position: 'relative', flexShrink: 0 }}
          >
            <div className="photo-fade" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '45%', zIndex: 3 }} />
            <img src={profileImg} alt="Divyank Prajapati"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block', filter: 'brightness(0.9) contrast(1.05)' }} />
          </motion.div>
        </div>

        {/* Left contact info */}
        <motion.div className="hero-side" {...fadeUp(0.9)}
          style={{ position: 'absolute', left: '48px', top: '50%', zIndex: 5, display: 'flex', flexDirection: 'column', gap: '2px' }}
        >
          <span style={{ color: '#c9a84c', fontSize: '1rem', marginBottom: '8px', display: 'block' }}>✦</span>
          <p style={{ margin: 0, fontSize: '0.76rem', color: '#cccccc', fontWeight: 300, lineHeight: 1.85 }}>Mehsana, Gujarat</p>
          <p style={{ margin: 0, fontSize: '0.76rem', color: '#cccccc', fontWeight: 300, lineHeight: 1.85 }}>India</p>
          <p style={{ margin: 0, fontSize: '0.76rem', color: '#cccccc', fontWeight: 300, lineHeight: 1.85 }}>+91 9016747804</p>
          <p style={{ margin: 0, fontSize: '0.76rem', color: '#cccccc', fontWeight: 300, lineHeight: 1.85 }}>prajapatidivyank251@gmail.com</p>
        </motion.div>

        {/* Name + desc + buttons */}
        <div className="hero-content-block">
          <motion.h1 className="hero-name"
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic', margin: '0 0 14px' }}
          >
            <span className="hero-name-white">Divyank </span>
            <span className="hero-name-purple">Prajapati</span>
          </motion.h1>

          <motion.p className="hero-desc" {...fadeUp(0.65)}>
            I'm a <span className="hero-desc-accent">MERN Stack Developer</span> at Limbani Software, building modern web applications
            using <span className="hero-desc-accent">React.js</span>, <span className="hero-desc-accent">Node.js</span>, <span className="hero-desc-accent">Express.js</span> and <span className="hero-desc-accent">MongoDB</span>. Experienced in <span className="hero-desc-accent">REST APIs</span>,
            AI Agents, Prompt Engineering, testing and performance optimization.
          </motion.p>

          <motion.div {...fadeUp(0.8)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <motion.a href="#projects" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              style={{ color: '#ffffff', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 400, border: '1px solid #ffffff', borderRadius: '50px', padding: '12px 28px', background: 'transparent', transition: 'background 0.2s, color 0.2s', whiteSpace: 'nowrap' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#ffffff'; e.currentTarget.style.color = '#000000' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#ffffff' }}
            >Explore My Work →</motion.a>
            <motion.a href="#contact" whileHover={{ x: 4 }}
              style={{ color: '#cccccc', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 400, borderBottom: '1px solid #555555', paddingBottom: '2px', transition: 'color 0.2s, border-color 0.2s', whiteSpace: 'nowrap' }}
              onMouseEnter={e => { e.currentTarget.style.color = '#ffffff'; e.currentTarget.style.borderBottomColor = '#ffffff' }}
              onMouseLeave={e => { e.currentTarget.style.color = '#cccccc'; e.currentTarget.style.borderBottomColor = '#555555' }}
            >✉ Contact Me</motion.a>
          </motion.div>
        </div>

        {/* Scroll down */}
        <motion.div className="hero-scroll" {...fadeIn(1.2)}>
          <div style={{ width: '22px', height: '34px', border: '1.5px solid #555555', borderRadius: '11px', display: 'flex', justifyContent: 'center', paddingTop: '5px' }}>
            <div className="scroll-dot" style={{ width: '3px', height: '6px', background: '#ffffff', borderRadius: '2px' }} />
          </div>
          <span>Scroll Down</span>
        </motion.div>

      </div>{/* end hero-desktop-only */}

      {/* ════════════════════════════════
          MOBILE layout (shown ≤600px)
          ════════════════════════════════ */}
      <div className="hero-mobile-wrap">

        {/* Photo — mask fades bottom via CSS */}
        <motion.div
          className="hero-mobile-photo"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <img src={profileImg} alt="Divyank Prajapati" />
        </motion.div>

        {/* Content — overlaps photo bottom slightly */}
        <div className="hero-mobile-content">
          <motion.h1 className="hero-name"
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}
          >
            <span className="hero-name-white">Divyank </span>
            <span className="hero-name-purple">Prajapati</span>
          </motion.h1>

          <motion.p className="hero-desc" {...fadeUp(0.5)}>
            I'm a <span className="hero-desc-accent">MERN Stack Developer</span> at Limbani Software, building modern web
            applications using <span className="hero-desc-accent">React.js</span>, <span className="hero-desc-accent">Node.js</span>, <span className="hero-desc-accent">Express.js</span> and{' '}
            <span className="hero-desc-accent">MongoDB</span>. Experienced in <span className="hero-desc-accent">REST APIs</span>,
            AI Agents, Prompt Engineering, testing and performance optimization.
          </motion.p>

          <motion.div className="hero-mobile-btns" {...fadeUp(0.65)}>
            <a href="#projects" className="hero-mobile-btn-primary">Explore My Work →</a>
            <a href="#contact" className="hero-mobile-btn-secondary">Contact Me</a>
          </motion.div>
        </div>

      </div>{/* end hero-mobile-wrap */}

      {/* ── Bottom bar (both layouts) ── */}
      <motion.div className="hero-bottom-bar" {...fadeIn(1.0)}>
        <div className="hero-bottom-skills">
          <span style={{ display: 'inline-block', width: '3px', height: '24px', background: '#c9a84c', flexShrink: 0 }} />
          <span>React.js | Node.js | Express.js | MongoDB | REST APIs | AI Agents</span>
        </div>
        <span className="hero-bottom-copy">© 2025 Divyank Prajapati. All rights reserved.</span>
      </motion.div>

    </section>
  )
}

export default Hero
