import React from 'react'
import profileImg from '../assets/profile.png'
import './Hero.css'

const Hero: React.FC = () => {
  return (
    <section
      className="hero-glow"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        background: '#0a0a0a',
        color: '#ffffff',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* ── Navbar ── */}
      <nav style={{
        position: 'absolute', top: 0, left: 0, right: 0, zIndex: 20,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '22px 48px',
      }}>
        <span style={{
          fontFamily: "'Playfair Display', serif", fontStyle: 'italic',
          fontWeight: 400, fontSize: '1.2rem', color: '#ffffff',
        }}>
          Divyank Prajapati
        </span>

        <ul style={{ display: 'flex', gap: '32px', listStyle: 'none', margin: 0, padding: 0 }}>
          {['Home', 'About', 'Projects', 'Experience', 'Contact'].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                style={{ color: '#cccccc', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 400 }}
                onMouseEnter={e => (e.currentTarget.style.color = '#ffffff')}
                onMouseLeave={e => (e.currentTarget.style.color = '#cccccc')}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="/Divyank_Prajapati_Resume.pdf"
          download
          style={{
            color: '#ffffff', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 400,
            border: '1px solid #ffffff', borderRadius: '50px', padding: '8px 22px',
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            background: 'transparent', transition: 'all 0.2s', whiteSpace: 'nowrap',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#ffffff'; e.currentTarget.style.color = '#000000' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#ffffff' }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M5 12l7 7 7-7"/>
          </svg>
          Resume
        </a>
      </nav>

      {/* ── Top left: role ── */}
      <div style={{
        position: 'absolute', top: '108px', left: '48px', zIndex: 5,
        display: 'flex', alignItems: 'center', gap: '14px',
      }}>
        <span style={{ fontSize: '0.8rem', letterSpacing: '0.12em', color: '#cccccc', fontWeight: 300 }}>
          Fullstack Developer
        </span>
        <span style={{ display: 'inline-block', width: '52px', height: '1px', background: '#cccccc' }} />
      </div>

      {/* ── Top right: tagline ── */}
      <div style={{ position: 'absolute', top: '108px', right: '48px', zIndex: 5 }}>
        <span style={{ fontSize: '0.8rem', color: '#cccccc', fontWeight: 300 }}>
          Let's build something great together.
        </span>
      </div>

      {/* ── Center photo ── */}
      <div
        className="photo-mask"
        style={{
          position: 'absolute', top: '45px', left: '50%',
          transform: 'translateX(-50%)',
          width: '400px', height: '60vh', zIndex: 2,
        }}
      >
        <div className="photo-fade" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '45%', zIndex: 3 }} />
        <img
          src={profileImg}
          alt="Divyank Prajapati"
          style={{
            width: '100%', height: '100%',
            objectFit: 'cover', objectPosition: 'top center',
            display: 'block', filter: 'brightness(0.9) contrast(1.05)',
          }}
        />
      </div>

      {/* ── Left contact info ── */}
      <div style={{
        position: 'absolute', left: '48px', top: '50%', zIndex: 5,
        display: 'flex', flexDirection: 'column', gap: '2px',
      }}>
        <span style={{ color: '#c9a84c', fontSize: '1rem', marginBottom: '8px', display: 'block' }}>✦</span>
        <p style={{ margin: 0, fontSize: '0.76rem', color: '#cccccc', fontWeight: 300, lineHeight: 1.85 }}>Mehsana, Gujarat</p>
        <p style={{ margin: 0, fontSize: '0.76rem', color: '#cccccc', fontWeight: 300, lineHeight: 1.85 }}>India</p>
        <p style={{ margin: 0, fontSize: '0.76rem', color: '#cccccc', fontWeight: 300, lineHeight: 1.85 }}>+91 9016747804</p>
        <p style={{ margin: 0, fontSize: '0.76rem', color: '#cccccc', fontWeight: 300, lineHeight: 1.85 }}>prajapatidivyank251@gmail.com</p>
      </div>

      {/* ── Name + desc + buttons ── */}
      <div style={{
        position: 'absolute', bottom: '130px',
        left: '50%', transform: 'translateX(-50%)',
        zIndex: 6, textAlign: 'center',
        width: '680px', maxWidth: '88vw',
      }}>
        <h1 className="hero-name" style={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: 400, fontStyle: 'italic',
          color: '#ffffff', margin: '0 0 10px',
        }}>
          Divyank Prajapati
        </h1>
        <p style={{
          fontSize: '0.88rem', color: '#bbbbbb',
          fontWeight: 300, lineHeight: 1.75, margin: '0 0 22px',
        }}>
          I'm a MERN Stack Developer at Limbani Software, building modern web applications<br />
          using React.js, Node.js, Express.js and MongoDB. Experienced in REST APIs,<br />
          AI Agents, Prompt Engineering, testing and performance optimization.
        </p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '28px' }}>
          <a
            href="#projects"
            style={{
              color: '#ffffff', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 400,
              border: '1px solid #ffffff', borderRadius: '50px', padding: '12px 28px',
              background: 'transparent', transition: 'all 0.2s', whiteSpace: 'nowrap',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#ffffff'; e.currentTarget.style.color = '#000000' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#ffffff' }}
          >
            Explore My Work →
          </a>
          <a
            href="#contact"
            style={{
              color: '#cccccc', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 400,
              borderBottom: '1px solid #555555', paddingBottom: '2px',
              transition: 'all 0.2s', whiteSpace: 'nowrap',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = '#ffffff'; e.currentTarget.style.borderBottomColor = '#ffffff' }}
            onMouseLeave={e => { e.currentTarget.style.color = '#cccccc'; e.currentTarget.style.borderBottomColor = '#555555' }}
          >
            ✉ Contact Me
          </a>
        </div>
      </div>

      {/* ── Scroll down ── */}
      <div style={{
        position: 'absolute', bottom: '52px', left: '50%',
        transform: 'translateX(-50%)', zIndex: 6,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px',
        color: '#888888', fontSize: '0.68rem', letterSpacing: '0.08em',
      }}>
        <div style={{
          width: '22px', height: '34px', border: '1.5px solid #555555',
          borderRadius: '11px', display: 'flex', justifyContent: 'center', paddingTop: '5px',
        }}>
          <div className="scroll-dot" style={{ width: '3px', height: '6px', background: '#ffffff', borderRadius: '2px' }} />
        </div>
        <span>Scroll Down</span>
      </div>

      {/* ── Bottom bar: skills + copyright ── */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 6,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '10px 48px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.72rem', color: '#888888', letterSpacing: '0.05em' }}>
          <span style={{ display: 'inline-block', width: '3px', height: '28px', background: '#c9a84c', flexShrink: 0 }} />
          <span>React.js | Node.js | Express.js | MongoDB | REST APIs | AI Agents</span>
        </div>
        <span style={{ fontSize: '0.72rem', color: '#555555', whiteSpace: 'nowrap' }}>
          © 2025 Divyank Prajapati. All rights reserved.
        </span>
      </div>

    </section>
  )
}

export default Hero
