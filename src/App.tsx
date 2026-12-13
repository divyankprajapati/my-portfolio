import React from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'

const App: React.FC = () => {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
    </>
  )
}

export default App
