import React, { useEffect, useRef } from 'react'
import {
  Briefcase,
  Code2,
  GraduationCap,
  MapPin,
  Sparkles,
  Target,
} from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import './About.css'

const DETAILS = [
  { label: 'Location', value: 'Mehsana, Gujarat, India 384325', icon: MapPin },
  { label: 'Current Role', value: 'Full Stack Developer at Limbani Software', icon: Briefcase },
  { label: 'Education', value: 'B.E. Computer · 7.74 CGPA', icon: GraduationCap },
  {
    label: 'Specialty',
    value: 'MERN Stack (React.js, Node.js, Express.js, MongoDB), REST APIs, AI Agents and Prompt Engineering, testing and performance optimization',
    icon: Sparkles,
  },
]

const TIMELINE_ITEMS = [
  {
    title: <><span>What I </span><em>do</em></>,
    text: 'I build modern, responsive and user-friendly web applications using React, Next.js, Node.js and more.',
    icon: Code2,
  },
  {
    title: <><span>My career </span><em>goals</em></>,
    text: 'To become a highly skilled Full Stack Developer, contribute to impactful projects and grow into a technical leader while helping the community through knowledge sharing and innovation.',
    icon: Target,
  },
]

type Detail = (typeof DETAILS)[number]

const DetailRow: React.FC<{ detail: Detail }> = ({ detail }) => {
  const Icon = detail.icon

  return (
    <div className="about-detail-row">
      <dt className="about-detail-label">
        <Icon aria-hidden="true" />
        <span>{detail.label}</span>
      </dt>
      <dd className="about-detail-value">{detail.value}</dd>
    </div>
  )
}

type TimelineItemData = (typeof TIMELINE_ITEMS)[number]

const TimelineItem: React.FC<{ item: TimelineItemData; index: number }> = ({ item, index }) => {
  const Icon = item.icon

  return (
    <article className="about-timeline-item" style={{ transitionDelay: `${index * 140}ms` }}>
      <span className="about-timeline-dot" aria-hidden="true" />
      <div className="about-timeline-card">
        <div className="about-timeline-icon"><Icon aria-hidden="true" /></div>
        <div className="about-timeline-copy">
          <h3 className="about-timeline-title">{item.title}</h3>
          <p>{item.text}</p>
        </div>
      </div>
    </article>
  )
}

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const items = timelineRef.current?.querySelectorAll<HTMLElement>('.about-timeline-item')
    if (!section || !items) return

    if (!('IntersectionObserver' in window)) {
      section.classList.add('is-visible')
      items.forEach(item => item.classList.add('is-visible'))
      return
    }

    const lineObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        section.classList.add('is-visible')
        lineObserver.disconnect()
      }
    }, { threshold: 0.12 })

    const itemObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          itemObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.18 })

    lineObserver.observe(section)
    items.forEach(item => itemObserver.observe(item))

    return () => {
      lineObserver.disconnect()
      itemObserver.disconnect()
    }
  }, [])

  return (
    <section id="about" ref={sectionRef} className="about-section" aria-labelledby="about-heading">
      <div className="about-glow about-glow-top" aria-hidden="true" />
      <div className="about-glow about-glow-bottom" aria-hidden="true" />

      <div className="about-layout">
        <div className="about-profile">
          <p className="about-label">About Me</p>
          <h2 id="about-heading" className="about-heading">
            About <em>Me</em>
          </h2>
          <p className="about-kicker">LET ME INTRODUCE MYSELF</p>
          <p className="about-intro">
            A passionate Full Stack Developer who loves turning ideas into scalable web applications.
          </p>

          <dl className="about-details-card">
            {DETAILS.map(detail => <DetailRow key={detail.label} detail={detail} />)}
          </dl>

          <div className="about-socials" aria-label="Social profiles">
            <a className="about-social-card" href="GITHUB_URL" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in a new tab)">
              <FaGithub aria-hidden="true" />
              <span className="about-social-copy"><strong>GitHub</strong><small>github.com/your-username</small></span>
            </a>
            <a className="about-social-card" href="LINKEDIN_URL" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in a new tab)">
              <FaLinkedin aria-hidden="true" />
              <span className="about-social-copy"><strong>LinkedIn</strong><small>linkedin.com/in/your-profile</small></span>
            </a>
          </div>
        </div>

        <div className="about-timeline-track" aria-hidden="true"><span /></div>

        <div className="about-timeline" ref={timelineRef} aria-label="About and career goals">
          {TIMELINE_ITEMS.map((item, index) => <TimelineItem key={index} item={item} index={index} />)}
        </div>
      </div>
    </section>
  )
}

export default About
