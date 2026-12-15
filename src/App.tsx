import React, { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import CustomCursor from './components/CustomCursor'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'

export type ThemeMode = 'dark' | 'light'

const getInitialTheme = (): ThemeMode => {
  if (typeof window === 'undefined') return 'dark'
  const saved = window.localStorage.getItem('portfolio-theme')
  return saved === 'light' ? 'light' : 'dark'
}

const App: React.FC = () => {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'))

  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <Hero theme={theme} onToggleTheme={toggleTheme} />
      <About />
      <Skills />
      <Experience />
      <footer className="site-footer">&copy; 2025 Divyank Prajapati. All rights reserved.</footer>
    </MotionConfig>
  )
}

export default App
