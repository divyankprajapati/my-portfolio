import React, { useEffect } from 'react'
import { X } from 'lucide-react'
import type { ThemeMode } from '../App'
import './SideMenu.css'

interface SideMenuProps {
  isOpen: boolean
  activeSection: string
  theme: ThemeMode
  onClose: () => void
  onToggleTheme: () => void
}

const MENU_ITEMS = [
  { id: 'home', label: 'Home', index: '01' },
  { id: 'about', label: 'About', index: '02' },
  { id: 'skills', label: 'Skills', index: '03' },
  { id: 'experience', label: 'Experience', index: '04' },
  { id: 'certifications', label: 'Certifications', index: '05' },
  { id: 'projects', label: 'Projects', index: '06' },
  { id: 'contact', label: 'Contact', index: '07' },
]

const SideMenu: React.FC<SideMenuProps> = ({
  isOpen,
  activeSection,
  theme,
  onClose,
  onToggleTheme,
}) => {
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    onClose()
    window.setTimeout(() => {
      const target = document.getElementById(id)
      target?.scrollIntoView({ behavior: 'smooth' })
    }, 660)
  }

  return (
    <aside
      className={`site-menu-backdrop${isOpen ? ' is-open' : ''}`}
      aria-hidden={!isOpen}
      aria-label="Site navigation drawer"
    >
      <div className="site-menu-panel">
        <div className="site-menu-header">
          <button
            type="button"
            className="site-menu-close-btn bracket-hover"
            onClick={onClose}
            aria-label="Close navigation menu"
            title="Close navigation menu"
            tabIndex={isOpen ? 0 : -1}
          >
            <X size={18} className="site-menu-close-icon" aria-hidden="true" />
          </button>
        </div>

        <nav className="site-menu-nav" aria-label="Primary sections">
          {MENU_ITEMS.map(item => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`site-menu-link${activeSection === item.id ? ' is-active' : ''}`}
              onClick={e => handleLinkClick(e, item.id)}
              tabIndex={isOpen ? 0 : -1}
              aria-current={activeSection === item.id ? 'location' : undefined}
            >
              <span>{item.label}</span>
              <span className="site-menu-index">{item.index}</span>
            </a>
          ))}
        </nav>

        <div className="site-menu-meta">
          <div>
            <span className="site-menu-meta-label">Theme</span>
            <button
              type="button"
              className="site-menu-meta-value site-menu-theme-switch"
              onClick={onToggleTheme}
              tabIndex={isOpen ? 0 : -1}
              aria-label={`Switch theme (current: ${theme})`}
            >
              <span className={`site-menu-theme-opt${theme === 'dark' ? ' is-selected' : ''}`}>
                DARK
              </span>
              <span className="site-menu-theme-sep">/</span>
              <span className={`site-menu-theme-opt${theme === 'light' ? ' is-selected' : ''}`}>
                LIGHT
              </span>
            </button>
          </div>

          <div>
            <span className="site-menu-meta-label">Location</span>
            <span className="site-menu-meta-value">Mehsana, Gujarat, India 384325</span>
          </div>

          <div>
            <span className="site-menu-meta-label">Say hello</span>
            <a
              href="mailto:prajapatidivyank251@gmail.com"
              className="site-menu-meta-value"
              tabIndex={isOpen ? 0 : -1}
            >
              prajapatidivyank251@gmail.com
            </a>
          </div>

          <div>
            <span className="site-menu-meta-label">Resume</span>
            <a
              href="/Divyank_Prajapati_Resume.pdf"
              download
              className="site-menu-meta-value site-menu-resume-btn bracket-hover"
              tabIndex={isOpen ? 0 : -1}
            >
              <span>Download Resume</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default SideMenu
