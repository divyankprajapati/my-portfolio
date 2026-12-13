import React from 'react'
import { motion } from 'framer-motion'
import {
  SiReact, SiNextdotjs, SiHtml5, SiCss, SiTailwindcss,
  SiNodedotjs, SiExpress, SiPython, SiMongodb, SiMysql,
  SiFirebase, SiGithub, SiGit, SiDocker, SiLinux, SiTypescript,
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa'
import { VscCode } from 'react-icons/vsc'
import './Skills.css'

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] as const },
})

const fadeIn = (delay: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.8, delay, ease: 'easeOut' as const },
})

/* â”€â”€ Skill cards â”€â”€ */
const SKILL_CARDS = [
  {
    title: 'Frontend',
    titleGold: 'Development',
    cardIcon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
    techs: [
      { label: 'React',        icon: <SiReact />,       color: '#c9a84c' },
      { label: 'Next.js',      icon: <SiNextdotjs />,   color: '#c9a84c' },
      { label: 'HTML5',        icon: <SiHtml5 />,       color: '#c9a84c' },
      { label: 'CSS3',         icon: <SiCss />,         color: '#c9a84c' },
      { label: 'Tailwind CSS', icon: <SiTailwindcss />, color: '#c9a84c' },
    ],
  },
  {
    title: 'Backend',
    titleGold: 'Development',
    cardIcon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
      </svg>
    ),
    techs: [
      { label: 'Node.js',    icon: <SiNodedotjs />, color: '#c9a84c' },
      { label: 'Express.js', icon: <SiExpress />,   color: '#c9a84c' },
      { label: 'Python',     icon: <SiPython />,    color: '#c9a84c' },
      { label: 'Java',       icon: <FaJava />,      color: '#c9a84c' },
    ],
  },
  {
    title: 'Database &',
    titleGold: 'Tools',
    cardIcon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
      </svg>
    ),
    techs: [
      { label: 'MongoDB',  icon: <SiMongodb />,  color: '#c9a84c' },
      { label: 'MySQL',    icon: <SiMysql />,    color: '#c9a84c' },
      { label: 'Firebase', icon: <SiFirebase />, color: '#c9a84c' },
      { label: 'GitHub',   icon: <SiGithub />,   color: '#c9a84c' },
    ],
  },
  {
    title: 'Other',
    titleGold: 'Skills',
    cardIcon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 010 14.14M4.93 4.93a10 10 0 000 14.14"/>
      </svg>
    ),
    techs: [
      { label: 'Git',     icon: <SiGit />,    color: '#c9a84c' },
      { label: 'Docker',  icon: <SiDocker />, color: '#c9a84c' },
      { label: 'VS Code', icon: <VscCode />,  color: '#c9a84c' },
      { label: 'Linux',   icon: <SiLinux />,  color: '#c9a84c' },
    ],
  },
]

/* â”€â”€ Orbit icons â”€â”€ */
const ORBIT_ICONS = [
  { icon: <SiReact />,      color: '#c9a84c', pos: 'pos-top',   label: 'React'      },
  { icon: <SiTailwindcss />,color: '#c9a84c', pos: 'pos-right', label: 'Tailwind'   },
  { icon: <SiNodedotjs />,  color: '#c9a84c', pos: 'pos-left',  label: 'Node.js'    },
  { icon: <SiMongodb />,    color: '#c9a84c', pos: 'pos-bot-l', label: 'MongoDB'    },
  { icon: <SiTypescript />, color: '#c9a84c', pos: 'pos-bot-r', label: 'TypeScript' },
]

const Skills: React.FC = () => {
  return (
    <section id="skills" className="skills-section">

      <div className="skills-corner-tl" />
      <div className="skills-corner-br" />
      <div className="skills-dots skills-dots-tr" />
      <div className="skills-dots skills-dots-bl" />

      {/* â”€â”€ Header â”€â”€ */}
      <div className="skills-header">
        <motion.div className="skills-label" {...fadeIn(0.1)}>
          <span className="skills-label-line" />
          <span className="skills-label-white">Technical </span>
          <span className="skills-label-gold">Skills</span>
          <span className="skills-label-line" />
        </motion.div>

        <motion.h2 className="skills-heading" {...fadeUp(0.2)}>
          <span className="skills-heading-white">My Skills </span>
          <span className="skills-heading-gold">&amp; Expertise</span>
        </motion.h2>

        <motion.p className="skills-subtext" {...fadeUp(0.3)}>
          I work with modern technologies to build fast, scalable and
          user-friendly web applications.
        </motion.p>
      </div>

      {/* â”€â”€ Body â”€â”€ */}
      <div className="skills-body">

        {/* â”€â”€ Left: orbit wheel â”€â”€ */}
        <motion.div className="skills-orbit-wrap" {...fadeIn(0.3)}>
          <div className="skills-orbit">
            <div className="skills-orbit-ring" />
            <div className="skills-orbit-ring-inner" />
            <div className="skills-orbit-dot d1" />
            <div className="skills-orbit-dot d2" />
            <div className="skills-orbit-center">&lt;/&gt;</div>

            {ORBIT_ICONS.map((o, i) => (
              <motion.div
                key={o.label}
                className={`skills-orbit-icon ${o.pos}`}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                title={o.label}
              >
                <span style={{ fontSize: '1.6rem', color: o.color, display: 'flex' }}>
                  {o.icon}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.a
            href="#projects"
            className="skills-btn"
            {...fadeUp(0.6)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Explore My Projects â†’
          </motion.a>
        </motion.div>

        {/* â”€â”€ Right: 2Ã—2 cards â”€â”€ */}
        <div className="skills-cards">
          {SKILL_CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              className="skills-card"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
            >
              <div className="skills-card-header">
                <span className="skills-card-icon">{card.cardIcon}</span>
                <h3 className="skills-card-title">
                  {card.title}{' '}
                  <span className="skills-card-title-gold">{card.titleGold}</span>
                </h3>
              </div>
              <div className="skills-card-divider" />
              <div className="skills-tech-row">
                {card.techs.map(t => (
                  <div key={t.label} className="skills-tech-item">
                    <div className="skills-tech-icon" style={{ color: t.color }}>
                      {t.icon}
                    </div>
                    <span className="skills-tech-label">{t.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>



    </section>
  )
}

export default Skills
