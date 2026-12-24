import React, { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import './Experience.css'

interface ExperienceItem {
  id: string
  no: string
  company: string
  role: string
  dates: string
  meta: string
  tech: string[]
  summary: string
  bullets: string[]
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'limbani',
    no: '01',
    company: 'Limbani Software',
    role: 'Frontend Developer Intern',
    dates: 'Sep 2025 – Present',
    meta: 'FRONTEND INTERN · REACT.JS & UI · SEP 2025 – PRESENT',
    tech: ['React.js', 'HTML', 'CSS', 'JavaScript'],
    summary:
      'Building responsive, user-friendly web interfaces and turning UI/UX designs into working frontend components.',
    bullets: [
      'Developing responsive interfaces with React.js, HTML, CSS and JavaScript',
      'Converting UI/UX designs into reusable, maintainable components',
      'Integrating the frontend with backend APIs for dynamic data',
      'Improving performance, fixing UI bugs and ensuring cross-browser compatibility',
      'Collaborating with backend developers and designers to deliver complete features',
    ],
  },
  {
    id: 'rishabh',
    no: '02',
    company: 'Rishabh Software',
    role: 'Full Stack Developer Intern',
    dates: 'Jan 2025 – Jun 2025',
    meta: 'FULL STACK INTERN · REACT & .NET · JAN 2025 – JUN 2025',
    tech: ['React.js', 'ASP.NET Core', 'Entity Framework', 'MS SQL'],
    summary:
      'Learned software engineering fundamentals and built a complete role-based Guest House Booking System.',
    bullets: [
      'Learned database, programming, software engineering and cloud fundamentals',
      'Built a role-based Guest House Booking System with React.js, ASP.NET Core Web API and Entity Framework',
      'Implemented booking approval logic, email notifications and audit logging',
      'Added secure login with password reset and role-based access control',
    ],
  },
]

const BookCoverContent: React.FC<{ item: ExperienceItem; isPreview?: boolean }> = ({
  item,
  isPreview = false,
}) => (
  <div className="exp-book-cover-inner">
    <div className="exp-book-spine" aria-hidden="true" />
    <div className="exp-book-face-body">
      <div className="exp-book-top-row">
        <div className="exp-book-num-wrap">
          <span className="exp-book-num">{item.no}</span>
          <span className="exp-book-num-dash" aria-hidden="true" />
        </div>
        <span className="exp-book-pill">
          <span>{isPreview ? 'OPENING' : 'QUICK LOOK'}</span>
          <ArrowRight size={12} aria-hidden="true" />
        </span>
      </div>

      <div className="exp-book-title-group">
        <h3 className="exp-book-company">{item.company}</h3>
        <p className="exp-book-role">{item.role}</p>
      </div>

      <div className="exp-book-bottom-group">
        <p className="exp-book-summary">{item.summary}</p>
        <p className="exp-book-meta">{item.meta}</p>
      </div>
    </div>
  </div>
)

const Experience: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(null)
  const [isBookOpen, setIsBookOpen] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 860px)').matches : false
  )
  const hasOpenedRef = useRef(false)
  const closeTimerRef = useRef<number | null>(null)
  const reducedMotion = useReducedMotion() ?? false

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 860px)')
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches)
    setIsMobile(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const activeBook = EXPERIENCES.find(item => item.id === openId) ?? null
  const closedOffsetX = activeBook?.no === '01' ? '-50%' : '0%'

  const openBook = (id: string) => {
    hasOpenedRef.current = true
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    setIsClosing(false)
    setOpenId(id)
    if (reducedMotion) {
      setIsBookOpen(true)
      return
    }
    setIsBookOpen(false)
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setIsBookOpen(true)
      })
    })
  }

  const closeBook = () => {
    if (reducedMotion) {
      setIsBookOpen(false)
      setIsClosing(false)
      setOpenId(null)
      return
    }
    setIsClosing(true)
    setIsBookOpen(false)
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current)
    closeTimerRef.current = window.setTimeout(() => {
      setOpenId(null)
      setIsClosing(false)
      closeTimerRef.current = null
    }, isMobile ? 620 : 860)
  }

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current)
    }
  }, [])

  useEffect(() => {
    if (!openId) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBook()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openId, reducedMotion])

  return (
    <section id="experience" className="experience-section" aria-labelledby="experience-heading">
      <div className="experience-container">
        <header className="experience-header">
          <p className="experience-eyebrow">MY JOURNEY</p>
          <h2 id="experience-heading" className="experience-heading">
            Work <em>Experience</em>
          </h2>
          <p className="experience-subtitle">
            Click a book to open it and explore what I built there.
          </p>
        </header>

        <div className={`exp-stage-wrapper${activeBook ? ' is-book-open' : ''}`}>
          {/* Resting 2-Book Grid (always mounted so sibling smoothly fades/slides out and back in) */}
          <div className="exp-books-grid">
            {EXPERIENCES.map((item, idx) => {
              const isActiveCard = openId === item.id
              const isSiblingHidden = openId !== null && !isActiveCard && !isClosing
              const siblingShiftX = item.no === '01' ? -32 : 32

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  className="exp-book-card"
                  onClick={() => openBook(item.id)}
                  initial={{ opacity: 0, y: reducedMotion ? 0 : 20 }}
                  whileInView={
                    !hasOpenedRef.current && openId === null
                      ? { opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)' }
                      : undefined
                  }
                  animate={
                    openId !== null
                      ? isActiveCard
                        ? { opacity: 0, x: 0, y: 0, scale: 1, filter: 'blur(0px)' }
                        : isSiblingHidden
                          ? {
                              opacity: 0,
                              x: reducedMotion ? 0 : siblingShiftX,
                              y: 0,
                              scale: reducedMotion ? 1 : 0.95,
                              filter: reducedMotion ? 'none' : 'blur(4px)',
                            }
                          : { opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)' }
                      : hasOpenedRef.current
                        ? { opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)' }
                        : undefined
                  }
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: openId !== null ? (isClosing ? 0.55 : 0.34) : hasOpenedRef.current ? 0 : 0.45,
                    delay: openId !== null ? (isClosing && !isActiveCard ? 0.2 : 0) : hasOpenedRef.current ? 0 : idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ pointerEvents: openId !== null ? 'none' : 'auto' }}
                  whileHover={openId === null && !reducedMotion ? { y: -6, rotateY: -4 } : undefined}
                  aria-label={`Open ${item.company} experience book`}
                >
                  <BookCoverContent item={item} />
                </motion.button>
              )
            })}
          </div>

          {activeBook && (
            <div className="exp-inline-stage">
            {/* 3D Two-Page Book Spread Inline (same Y position as closed grid -> zero vertical jump) */}
            <motion.div
              className={`exp-book-spread${isBookOpen ? ' is-open' : ''}`}
              initial={false}
              animate={{ x: reducedMotion || isMobile ? 0 : isBookOpen ? '0%' : closedOffsetX }}
              transition={{
                duration: reducedMotion ? 0.15 : isMobile ? 0.6 : 0.85,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* Right Page (Bottom Page on Mobile) */}
              <motion.div
                className="exp-page exp-page-right"
                initial={false}
                animate={
                  isMobile && !reducedMotion
                    ? {
                        rotateX: isBookOpen ? 0 : -55,
                        y: isBookOpen ? 0 : -20,
                        opacity: isBookOpen ? 1 : 0,
                      }
                    : { rotateX: 0, y: 0, opacity: 1 }
                }
                transition={{
                  duration: reducedMotion ? 0.15 : 0.6,
                  delay: isMobile && !reducedMotion ? (isBookOpen ? 0.14 : 0) : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="exp-right-showcase">
                  <div className="exp-orb-stage" aria-hidden="true">
                    <span className="exp-orb-glow" />
                    <span className="exp-orb-sphere" />
                  </div>
                  <p className="exp-showcase-label">{activeBook.company}</p>
                  <p className="exp-showcase-sub">{activeBook.dates}</p>
                </div>

                <div className="exp-right-highlights">
                  <p className="exp-inshort-eyebrow">KEY CONTRIBUTIONS</p>
                  <ul className="exp-bullets-list">
                    {activeBook.bullets.map(bullet => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              {/* Flipping Front Cover (0deg -> -180deg around spine on desktop; top-to-bottom unfold on mobile) */}
              <motion.div
                className="exp-cover-flipper"
                initial={false}
                animate={
                  isMobile && !reducedMotion
                    ? {
                        rotateY: 0,
                        rotateX: isBookOpen ? 0 : -65,
                        y: isBookOpen ? 0 : -24,
                        opacity: isBookOpen ? 1 : 0,
                      }
                    : {
                        rotateY: isBookOpen ? -180 : 0,
                        rotateX: 0,
                        y: 0,
                        opacity: 1,
                      }
                }
                transition={{
                  duration: reducedMotion ? 0.15 : isMobile ? 0.6 : 0.85,
                  delay: isMobile && !reducedMotion ? (isBookOpen ? 0.04 : 0.08) : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="exp-cover-front">
                  <BookCoverContent item={activeBook} isPreview />
                </div>

                <div className="exp-page exp-page-left">
                  <p className="exp-inshort-eyebrow">IN SHORT</p>

                  <div className="exp-inshort-rows">
                    <div className="exp-inshort-row">
                      <h4>My role</h4>
                      <p>
                        {activeBook.role} at {activeBook.company} ({activeBook.dates}).
                      </p>
                    </div>

                    <div className="exp-inshort-row">
                      <h4>What I built</h4>
                      <p>{activeBook.summary}</p>
                    </div>

                    <div className="exp-inshort-row">
                      <h4>Tech stack</h4>
                      <div className="exp-stack-pills">
                        {activeBook.tech.map(t => (
                          <span key={t} className="exp-stack-pill">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button type="button" className="exp-close-link" onClick={closeBook}>
                    <span>Close {activeBook.company} book</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            </motion.div>

            {/* Toolbar placed below the spread so book top aligns 1:1 with the closed grid */}
            <motion.div
              className="exp-spread-toolbar"
              initial={false}
              animate={{ opacity: isBookOpen ? 1 : 0 }}
              transition={{ duration: 0.25 }}
            >
              <button type="button" className="exp-back-btn bracket-hover" onClick={closeBook}>
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Back to books</span>
              </button>

              <div className="exp-spread-switcher" aria-label="Switch experience book">
                {EXPERIENCES.map(item => (
                  <button
                    key={item.id}
                    type="button"
                    className={`exp-switch-pill${item.id === activeBook.id ? ' is-active' : ''}`}
                    onClick={() => {
                      if (item.id !== activeBook.id) openBook(item.id)
                    }}
                  >
                    {item.no} · {item.company}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Experience
