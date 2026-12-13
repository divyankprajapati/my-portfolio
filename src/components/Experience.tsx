import React from 'react'
import { motion } from 'framer-motion'
import { Building2, List, Trophy } from 'lucide-react'
import './Experience.css'

const EXPERIENCES = [
  {
    period: 'Sep 2025 to Present',
    company: 'Limbani Software',
    role: 'Frontend Developer Intern',
    responsibilities: [
      'Build responsive interfaces with React.js, HTML, CSS and JavaScript',
      'Turn UI/UX designs into reusable components',
      'Integrate the frontend with backend APIs',
      'Fix UI bugs and ensure cross-browser compatibility',
    ],
    achievements: [],
    technologies: ['React.js', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    period: 'Jan 2025 to Present',
    company: 'Rishabh Software',
    role: 'Full Stack Developer Intern',
    responsibilities: [
      'Learned database, programming, software engineering and cloud basics',
      'Built the React.js interface of the booking system',
      'Developed ASP.NET Core Web API with Entity Framework',
    ],
    achievements: [
      'Built a role-based Guest House Booking System end to end',
      'Added booking approval, email notifications and audit logging',
      'Secured login with password reset and role-based access',
    ],
    technologies: ['React.js', 'ASP.NET Core', 'Entity Framework', 'MS SQL'],
  },
]

const Experience: React.FC = () => (
  <section id="experience" className="experience-section" aria-labelledby="experience-heading">
    <header className="experience-header">
      <p className="experience-eyebrow">My Journey</p>
      <h2 id="experience-heading" className="experience-heading">
        <span>Work </span><span className="experience-gold">Experience</span>
      </h2>
    </header>

    <ol className="experience-timeline">
      {EXPERIENCES.map((experience, index) => (
        <motion.li
          key={experience.company}
          className={`experience-item${index % 2 === 0 ? ' experience-item-left' : ' experience-item-right'}`}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <span className="experience-marker" aria-hidden="true" />
          <article className="experience-card">
            <p className="experience-period"><span aria-hidden="true" />{experience.period}</p>

            <div className="experience-company-row">
              <span className="experience-company-icon" aria-hidden="true"><Building2 size={28} strokeWidth={1.7} /></span>
              <div>
                <h3 className="experience-company">{experience.company}</h3>
                <p className="experience-role">{experience.role}</p>
              </div>
            </div>

            <section className="experience-details" aria-label="Responsibilities">
              <h4><List size={22} aria-hidden="true" />Responsibilities</h4>
              <ul>
                {experience.responsibilities.map(item => <li key={item}>{item}</li>)}
              </ul>
            </section>

            {experience.achievements.length > 0 && (
              <section className="experience-details experience-achievements" aria-label="Achievements">
                <h4><Trophy size={22} aria-hidden="true" />Achievements</h4>
                <ul>
                  {experience.achievements.map(item => <li key={item}>{item}</li>)}
                </ul>
              </section>
            )}

            <ul className="experience-tags" aria-label="Technologies">
              {experience.technologies.map(technology => <li key={technology}>{technology}</li>)}
            </ul>
          </article>
        </motion.li>
      ))}
    </ol>
  </section>
)

export default Experience
