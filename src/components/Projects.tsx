import React, { useState } from 'react'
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
  emblem: React.ReactNode
}

const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    name: 'NOVA / COMMERCE',
    category: 'E-COMMERCE PLATFORM',
    description:
      'A considered storefront concept for independent makers, built around a fast, frictionless path from discovery to checkout.',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85',
    alt: 'Curated clothing on a minimalist retail display',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Stripe'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
    emblem: (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
        <path d="M10 40L24 16H34L20 40H10Z" fill="currentColor" />
        <path d="M26 40L36 22H46L36 40H26Z" fill="currentColor" opacity="0.72" />
        <rect x="38" y="14" width="8" height="8" fill="currentColor" />
      </svg>
    ),
  },
  {
    number: '02',
    name: 'STILL / SPACE',
    category: 'WELLNESS DASHBOARD',
    description:
      'A calm, data-rich wellness dashboard that turns daily routines into clear, encouraging progress instead of noise.',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=85',
    alt: 'Quiet meditation space in warm morning light',
    technologies: ['React', 'Vite', 'CSS Modules', 'Chart.js'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
    emblem: (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
        <circle cx="26" cy="22" r="10" stroke="currentColor" strokeWidth="5.5" />
        <rect x="16" y="35" width="20" height="9" rx="4.5" stroke="currentColor" strokeWidth="4.5" />
        <circle cx="40" cy="12" r="3" fill="currentColor" />
      </svg>
    ),
  },
  {
    number: '03',
    name: 'FIELD / NOTES',
    category: 'TRAVEL JOURNAL',
    description:
      'A visual travel journal concept for collecting places, photographs, and the small details worth remembering.',
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=85',
    alt: 'Alpine lake and mountains beneath a clear sky',
    technologies: ['Next.js', 'TypeScript', 'Framer Motion', 'Mapbox'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
    emblem: (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
        <path d="M12 16H28C36.8 16 44 21.4 44 28C44 34.6 36.8 40 28 40H12" stroke="currentColor" strokeWidth="3.2" />
        <path d="M12 22H26C31.5 22 36 24.7 36 28C36 31.3 31.5 34 26 34H12" stroke="currentColor" strokeWidth="3.2" opacity="0.78" />
        <path d="M12 28H24" stroke="currentColor" strokeWidth="3.2" opacity="0.55" />
      </svg>
    ),
  },
  {
    number: '04',
    name: 'MONO / FINANCE',
    category: 'PERSONAL FINANCE APP',
    description:
      'A lightweight personal finance interface that makes spending patterns easier to understand and budgets easier to keep.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
    alt: 'Analytics charts on a desktop screen',
    technologies: ['React', 'TypeScript', 'Recharts', 'Firebase'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
    emblem: (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
        <path d="M28 10L44 26L35 35L25 25L19 31L28 40L22 46L10 34L28 10Z" fill="currentColor" />
      </svg>
    ),
  },
]

const Projects: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>(null)

  return (
    <section className="projects-section" id="projects" aria-labelledby="projects-title">
      <div className="projects-container">
        <header className="projects-header">
          <div>
            <p className="projects-eyebrow">
              A FEW THINGS I&apos;VE MADE <span>— 2023 / 25</span>
            </p>
            <h2 className="projects-title" id="projects-title">
              Selected <em>projects.</em>
            </h2>
          </div>
          <p className="projects-intro">
            Hover or tap any card to reveal the project preview and details.
          </p>
        </header>

        <div className="projects-frame">
          <div className="projects-grid">
            {PROJECTS.map(project => {
              const isActive = activeId === project.number
              return (
                <div
                  key={project.number}
                  className={`proj-card-slot${isActive ? ' is-active' : ''}`}
                  onMouseEnter={() => setActiveId(project.number)}
                  onMouseLeave={() => setActiveId(null)}
                  onFocus={() => setActiveId(project.number)}
                  onBlur={() => setActiveId(null)}
                >
                  <article className="proj-card">
                    <span className="proj-top-arrow" aria-hidden="true">▾</span>

                    {/* Project image revealed in upper card on hover */}
                    <div className="proj-art-panel" aria-hidden={!isActive}>
                      <img src={project.image} alt={project.alt} loading="lazy" />
                    </div>

                    {/* Resting emblem */}
                    <div className="proj-emblem-wrap">{project.emblem}</div>

                    <span className="proj-center-dot" aria-hidden="true" />

                    {/* Title + Index + Expanding bottom data */}
                    <div className="proj-card-footer">
                      <h3 className="proj-title">{project.name}</h3>
                      <span className="proj-index">{project.number}</span>

                      <div className="proj-expand-drawer">
                        <p className="proj-subtitle">{project.category}</p>
                        <p className="proj-desc">{project.description}</p>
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
                            className="proj-link-btn"
                            aria-label={`Live demo of ${project.name}`}
                          >
                            <span>Live</span>
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </div>

                    <span className="proj-bottom-bar" aria-hidden="true" />
                  </article>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
