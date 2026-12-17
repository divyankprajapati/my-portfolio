import React, { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import CustomCursor from './components/CustomCursor'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import SideMenu from './components/SideMenu'
import PortraitScrollTransition from './components/PortraitScrollTransition'
import OpeningIntro from './components/OpeningIntro'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Contact from './components/Contact'

export type ThemeMode = 'dark' | 'light'

const SECTION_IDS = ['home', 'about', 'skills', 'experience', 'certifications', 'projects', 'contact']

const getInitialTheme = (): ThemeMode => {
  if (typeof window === 'undefined') return 'dark'
  const saved = window.localStorage.getItem('portfolio-theme')
  return saved === 'light' ? 'light' : 'dark'
}

const App: React.FC = () => {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme)
  const [introDone, setIntroDone] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuClosing, setMenuClosing] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [menuScrollY, setMenuScrollY] = useState(0)

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    const sections = SECTION_IDS
      .map(id => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)
    const observer = new IntersectionObserver(entries => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActiveSection(visible.target.id)
    }, { threshold: [0.25, 0.5, 0.75] })
    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const toggleTheme = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'))

  const openMenu = () => {
    setMenuClosing(false)
    setMenuScrollY(window.scrollY)
    setMenuOpen(true)
  }

  const closeMenu = () => {
    if (!menuOpen) return
    setMenuClosing(true)
    setMenuOpen(false)
    window.setTimeout(() => setMenuClosing(false), 680)
  }

  const isMenuTransitioning = menuOpen || menuClosing

  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      {!introDone && (
        <OpeningIntro
          theme={theme}
          onToggleTheme={toggleTheme}
          onComplete={() => setIntroDone(true)}
        />
      )}
      <SideMenu
        isOpen={menuOpen}
        activeSection={activeSection}
        theme={theme}
        onClose={closeMenu}
        onToggleTheme={toggleTheme}
      />
      <div
        className={`page-shell${menuOpen ? ' is-menu-open' : ''}${menuClosing ? ' is-menu-closing' : ''}`}
        style={
          isMenuTransitioning
            ? ({
                '--menu-scroll-y': `${menuScrollY}px`,
                transformOrigin: `10% ${menuScrollY + window.innerHeight * 0.5}px`,
              } as React.CSSProperties)
            : undefined
        }
        onTransitionEnd={e => {
          if (e.target === e.currentTarget && e.propertyName === 'transform' && !menuOpen) {
            setMenuClosing(false)
          }
        }}
        onClick={menuOpen ? closeMenu : undefined}
      >
        <Hero
          theme={theme}
          menuOpen={menuOpen}
          onToggleTheme={toggleTheme}
          onOpenMenu={openMenu}
        />
        <PortraitScrollTransition />
        <About />
        <Skills />
        <Experience />
        <Certifications />
        <Projects />
        <Contact />
        <footer className="site-footer">&copy; 2025 Divyank Prajapati. All rights reserved.</footer>
      </div>
    </MotionConfig>
  )
}

export default App
