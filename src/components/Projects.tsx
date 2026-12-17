import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import './Projects.css'

const projects = [
  {
    number: '01',
    name: 'NOVA / commerce',
    category: 'E-COMMERCE PLATFORM',
    description: 'A considered storefront concept for independent makers, built around a fast, frictionless path from discovery to checkout.',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85',
    alt: 'Curated clothing on a minimalist retail display',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Stripe'],
    features: ['Responsive product catalog and search', 'Cart with persistent checkout state', 'Accessible, mobile-first interface'],
    github: 'https://github.com/', demo: 'https://example.com/',
  },
  {
    number: '02',
    name: 'STILL / space',
    category: 'WELLNESS DASHBOARD',
    description: 'A calm, data-rich wellness dashboard that turns daily routines into clear, encouraging progress instead of noise.',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=85',
    alt: 'Quiet meditation space in warm morning light',
    technologies: ['React', 'Vite', 'CSS Modules', 'Chart.js'],
    features: ['Personal habit and mood tracking', 'Weekly progress visualizations', 'Theme-aware, responsive dashboard'],
    github: 'https://github.com/', demo: 'https://example.com/',
  },
  {
    number: '03',
    name: 'FIELD / notes',
    category: 'TRAVEL JOURNAL',
    description: 'A visual travel journal concept for collecting places, photographs, and the small details worth remembering.',
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=85',
    alt: 'Alpine lake and mountains beneath a clear sky',
    technologies: ['Next.js', 'TypeScript', 'Framer Motion', 'Mapbox'],
    features: ['Map-based destination discovery', 'Rich photo-led journal entries', 'Animated page transitions'],
    github: 'https://github.com/', demo: 'https://example.com/',
  },
  {
    number: '04',
    name: 'MONO / finance',
    category: 'PERSONAL FINANCE APP',
    description: 'A lightweight personal finance interface that makes spending patterns easier to understand and budgets easier to keep.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
    alt: 'Analytics charts on a desktop screen',
    technologies: ['React', 'TypeScript', 'Recharts', 'Firebase'],
    features: ['At-a-glance monthly spending summary', 'Category budgets with progress states', 'Transaction filtering and search'],
    github: 'https://github.com/', demo: 'https://example.com/',
  },
]

const Projects: React.FC = () => (
  <section className="projects-section" id="projects" aria-labelledby="projects-title">
    <div className="projects-container">
      <motion.header
        className="projects-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <div>
          <p className="projects-eyebrow">A FEW THINGS I’VE MADE <span>— 2023 / 25</span></p>
          <h2 className="projects-title" id="projects-title">Selected <em>projects.</em></h2>
        </div>
        <p className="projects-intro">A collection of product ideas, thoughtful interfaces, and the details that bring them to life.</p>
      </motion.header>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            className="project-card"
            key={project.number}
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: (index % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="project-visual">
              <img src={project.image} alt={project.alt} loading="lazy" />
              <span className="project-index">{project.number} / 04</span>
              <span className="project-category">{project.category}</span>
            </div>
            <div className="project-content">
              <div className="project-heading-row">
                <h3>{project.name}</h3>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer" aria-label={`GitHub for ${project.name}`} title="GitHub"><FaGithub size={16} /></a>
                  <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`Live demo of ${project.name}`} title="Live demo"><ArrowUpRight size={18} /></a>
                </div>
              </div>
              <p className="project-description">{project.description}</p>
              <ul className="project-features">
                {project.features.map(feature => <li key={feature}>{feature}</li>)}
              </ul>
              <ul className="project-tech" aria-label="Technologies">
                {project.technologies.map(technology => <li key={technology}>{technology}</li>)}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
      <p className="projects-note">SAMPLE PROJECTS <span>·</span> Replace these previews and links with your own work.</p>
    </div>
  </section>
)

export default Projects
