import React, { useEffect, useRef, useState } from 'react'
import { motion, useAnimationFrame, useReducedMotion } from 'framer-motion'
import {
  SiReact, SiNextdotjs, SiHtml5, SiCss, SiTailwindcss,
  SiNodedotjs, SiExpress, SiPython, SiMongodb, SiMysql,
  SiFirebase, SiGithub, SiGit, SiDocker, SiLinux, SiTypescript,
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa'
import { VscCode } from 'react-icons/vsc'
import './Skills.css'

interface TechItem {
  label: string
  category: string
  icon: React.ReactNode
  color: string
}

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

/* ── Skill cards ── */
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
      { label: 'React',        icon: <SiReact />,       color: '#61DAFB' },
      { label: 'Next.js',      icon: <SiNextdotjs />,   color: 'var(--text-primary)' },
      { label: 'TypeScript',   icon: <SiTypescript />,  color: '#3178C6' },
      { label: 'HTML5',        icon: <SiHtml5 />,       color: '#E34F26' },
      { label: 'CSS3',         icon: <SiCss />,         color: '#1572B6' },
      { label: 'Tailwind CSS', icon: <SiTailwindcss />, color: '#06B6D4' },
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
      { label: 'Node.js',    icon: <SiNodedotjs />, color: '#5FA04E' },
      { label: 'Express.js', icon: <SiExpress />,   color: 'var(--text-primary)' },
      { label: 'Python',     icon: <SiPython />,    color: '#3776AB' },
      { label: 'Java',       icon: <FaJava />,      color: '#ED8B00' },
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
      { label: 'MongoDB',  icon: <SiMongodb />,  color: '#47A248' },
      { label: 'MySQL',    icon: <SiMysql />,    color: '#4479A1' },
      { label: 'Firebase', icon: <SiFirebase />, color: '#FFCA28' },
      { label: 'GitHub',   icon: <SiGithub />,   color: 'var(--text-primary)' },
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
      { label: 'Git',     icon: <SiGit />,    color: '#F05032' },
      { label: 'Docker',  icon: <SiDocker />, color: '#2496ED' },
      { label: 'VS Code', icon: <VscCode />,  color: '#007ACC' },
      { label: 'Linux',   icon: <SiLinux />,  color: '#FCC624' },
    ],
  },
]

const ARC_TECHS: TechItem[] = SKILL_CARDS.flatMap(card =>
  card.techs.map(t => ({
    label: t.label,
    category: `${card.title} ${card.titleGold}`,
    icon: t.icon,
    color: t.color,
  }))
)

const Skills: React.FC = () => {
  const prefersReducedMotion = useReducedMotion()
  const stageRef = useRef<HTMLDivElement | null>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const angleRef = useRef(0)
  const speedRef = useRef(7) // deg/sec
  const isHoveredRef = useRef(false)
  const radiusRef = useRef(390)
  const [activeTech, setActiveTech] = useState<TechItem | null>(null)

  useEffect(() => {
    const updateRadius = () => {
      const w = stageRef.current?.clientWidth ?? window.innerWidth
      if (w <= 560) radiusRef.current = 215
      else if (w <= 820) radiusRef.current = 300
      else radiusRef.current = 390
    }
    updateRadius()
    window.addEventListener('resize', updateRadius)
    return () => window.removeEventListener('resize', updateRadius)
  }, [])

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 50) / 1000
    const targetSpeed = prefersReducedMotion ? 0 : isHoveredRef.current ? 0 : 7
    speedRef.current += (targetSpeed - speedRef.current) * 0.08
    angleRef.current = (angleRef.current + speedRef.current * dt) % 360

    const R = radiusRef.current
    const total = ARC_TECHS.length
    const step = 360 / total

    for (let i = 0; i < total; i++) {
      const el = cardRefs.current[i]
      if (!el) continue
      const deg = ((i * step + angleRef.current + 180) % 360) - 180
      const rad = (deg * Math.PI) / 180
      const x = R * Math.sin(rad)
      const y = R - R * Math.cos(rad)

      // Fade out smoothly along the lower sides of the arc
      const absDeg = Math.abs(deg)
      const opacity = absDeg > 82 ? Math.max(0, 1 - (absDeg - 82) / 18) : 1

      el.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), ${y.toFixed(2)}px, 0) rotate(${deg.toFixed(2)}deg)`
      el.style.opacity = opacity.toFixed(3)
      el.style.pointerEvents = opacity > 0.15 ? 'auto' : 'none'
    }
  })

  return (
    <section id="skills" className="skills-section">
      {/* ── Header ── */}
      <div className="skills-header">
        <motion.div className="skills-label" {...fadeIn(0.1)}>
          <span className="skills-label-line" />
          <span className="skills-label-white">Technical </span>
          <span className="skills-label-gold">Skills</span>
          <span className="skills-label-line" />
        </motion.div>
      </div>

      {/* ── Galleryfolio Curved Arc Carousel + Center Focal Hub ── */}
      <div
        ref={stageRef}
        className="skills-arc-stage"
        onMouseLeave={() => {
          isHoveredRef.current = false
          setActiveTech(null)
        }}
      >
        <div className="skills-arc-track" aria-label="Technology skills carousel">
          {ARC_TECHS.map((tech, i) => {
            const isSelected = activeTech?.label === tech.label
            return (
              <div
                key={tech.label}
                ref={el => { cardRefs.current[i] = el }}
                className={`skills-arc-card${isSelected ? ' is-active' : ''}`}
                onMouseEnter={() => {
                  isHoveredRef.current = true
                  setActiveTech(tech)
                }}
                title={`${tech.label} — ${tech.category}`}
              >
                <span className="skills-arc-card-icon" style={{ color: tech.color }}>
                  {tech.icon}
                </span>
                <span className="skills-arc-card-label">{tech.label}</span>
              </div>
            )
          })}
        </div>

        <div className="skills-arc-center">
          <div className="skills-arc-badge" aria-hidden="true">
            {activeTech ? (
              <span className="skills-arc-badge-icon">{activeTech.icon}</span>
            ) : (
              <span>&lt;/&gt;</span>
            )}
          </div>

          <motion.h2 className="skills-heading" {...fadeUp(0.2)}>
            {activeTech ? (
              <>
                <span className="skills-heading-white">{activeTech.label}</span>
              </>
            ) : (
              <>
                <span className="skills-heading-white">My Skills </span>
                <span className="skills-heading-gold">&amp; Expertise</span>
              </>
            )}
          </motion.h2>

          <p className="skills-subtext">
            {activeTech
              ? activeTech.category
              : 'I work with modern technologies to build fast, scalable and user-friendly web applications.'}
          </p>

          <motion.a
            href="#projects"
            className="skills-btn bracket-hover"
            {...fadeUp(0.45)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            <span>Explore My Projects</span>
            <span className="techix-btn-circle" aria-hidden="true">→</span>
          </motion.a>
        </div>
      </div>

      {/* ── Category Breakdown Cards ── */}
      <div className="skills-cards-wrap">
        <div className="skills-cards">
          {SKILL_CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              className="skills-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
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
                  <div
                    key={t.label}
                    className={`skills-tech-item${activeTech?.label === t.label ? ' is-highlighted' : ''}`}
                    onMouseEnter={() => setActiveTech({
                      label: t.label,
                      category: `${card.title} ${card.titleGold}`,
                      icon: t.icon,
                      color: t.color,
                    })}
                    onMouseLeave={() => setActiveTech(null)}
                  >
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
