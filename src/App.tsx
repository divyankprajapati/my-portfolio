import React from 'react'
import { MotionConfig } from 'framer-motion'
import CustomCursor from './components/CustomCursor'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'

const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <footer className="site-footer">&copy; 2025 Divyank Prajapati. All rights reserved.</footer>
    </MotionConfig>
  )
}

export default App
