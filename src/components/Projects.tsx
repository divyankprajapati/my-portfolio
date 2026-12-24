import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import './Projects.css'

interface ProjectItem {
  number: string
  name: string
  category: string
  description: string
  image: string
  alt: string
  technologies: string[]
  github: string
  demo: string
  layoutClass: 'slot-wide-left' | 'slot-compact-right' | 'slot-wide-right' | 'slot-mid-left'
}

const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    name: 'NOVA COMMERCE',
    category: 'E-COMMERCE PLATFORM',
    description:
      'A considered storefront concept for independent makers, built around a fast, frictionless path from discovery to checkout.',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=85',
    alt: 'Curated clothing on a minimalist retail display',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Stripe'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
    layoutClass: 'slot-wide-left',
  },
  {
    number: '02',
    name: 'STILL SPACE',
    category: 'WELLNESS DASHBOARD',
    description:
      'A calm, data-rich wellness dashboard that turns daily routines into clear, encouraging progress instead of noise.',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=85',
    alt: 'Quiet meditation space in warm morning light',
    technologies: ['React', 'Vite', 'CSS Modules', 'Chart.js'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
    layoutClass: 'slot-compact-right',
  },
  {
    number: '03',
    name: 'FIELD NOTES',
    category: 'TRAVEL JOURNAL',
    description:
      'A visual travel journal concept for collecting places, photographs, and the small details worth remembering.',
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1400&q=85',
    alt: 'Alpine lake and mountains beneath a clear sky',
    technologies: ['Next.js', 'TypeScript', 'Framer Motion', 'Mapbox'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
    layoutClass: 'slot-wide-right',
  },
  {
    number: '04',
    name: 'MONO FINANCE',
    category: 'PERSONAL FINANCE APP',
    description:
      'A lightweight personal finance interface that makes spending patterns easier to understand and budgets easier to keep.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85',
    alt: 'Analytics charts on a desktop screen',
    technologies: ['React', 'TypeScript', 'Recharts', 'Firebase'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
    layoutClass: 'slot-mid-left',
  },
]

const Projects: React.FC = () => {
  const reducedMotion = useReducedMotion() ?? false

  return (
    <section className="projects-section" id="projects" aria-labelledby="projects-title">
      <div className="projects-container">
        <header className="projects-header">
          <p className="projects-eyebrow">SELECTED WORK — 2023 / 25</p>
          <h2 className="projects-title" id="projects-title">
            CRAFTED WITH <span>PURPOSE</span>
          </h2>
        </header>

        <div className="projects-canvas">
          {/* Subtle architectural vertical guide lines like reference */}
          <div className="projects-guide-lines" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <div className="projects-staggered-grid">
            {PROJECTS.map((project, index) => (
              <motion.article
                key={project.number}
                className={`proj-showcase-item ${project.layoutClass}`}
                initial={reducedMotion ? false : { opacity: 0, y: 42 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.7,
                  delay: reducedMotion ? 0 : index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="proj-media-frame">
                  <img src={project.image} alt={project.alt} loading="lazy" />
                  <div className="proj-media-overlay">
                    <div className="proj-overlay-top">
                      <span className="proj-overlay-num">{project.number}</span>
                      <span className="proj-overlay-cat">{project.category}</span>
                    </div>
                    <p className="proj-overlay-desc">{project.description}</p>
                    <div className="proj-overlay-bottom">
                      <div className="proj-tech-row">
                        {project.technologies.map(t => (
                          <span key={t} className="proj-tech-pill">
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="proj-links-row">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="proj-link-btn"
                          aria-label={`GitHub for ${project.name}`}
                        >
                          <FaGithub size={13} aria-hidden="true" />
                          <span>Code</span>
                        </a>
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="proj-link-btn proj-link-btn--primary"
                          aria-label={`Live demo of ${project.name}`}
                        >
                          <span>Live</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="proj-caption-row">
                  <h3 className="proj-caption-title">{project.name}</h3>
                  <span className="proj-caption-meta">
                    {project.number} · {project.category}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
