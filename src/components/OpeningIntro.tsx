import React, { useCallback, useEffect, useRef, useState } from 'react'
import type { ThemeMode } from '../App'
import './OpeningIntro.css'

interface OpeningIntroProps {
  theme: ThemeMode
  onToggleTheme: () => void
  onComplete: () => void
}

interface IntroParticle {
  sx: number
  sy: number
  sz: number
  mx: number
  my: number
  mz: number
  tx: number
  ty: number
  tz: number
  wx: number
  wy: number
  size: number
  isAccent: boolean
  phase: number
  speed: number
  delay: number
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

const sampleCenteredName = (width: number, height: number) => {
  const off = document.createElement('canvas')
  off.width = width
  off.height = height
  const octx = off.getContext('2d')
  if (!octx) return [] as Array<{ x: number; y: number; orange: boolean }>

  const fontSize = Math.min(Math.max(width * 0.12, 54), 156)
  const lineHeight = fontSize * 0.94
  octx.font = `900 ${fontSize}px 'Barlow Condensed', 'Anton', 'Inter', sans-serif`
  octx.textAlign = 'center'
  octx.textBaseline = 'middle'

  octx.fillStyle = '#f5f2eb'
  octx.fillText('DIVYANK', width / 2, height / 2 - lineHeight * 0.54)

  octx.fillStyle = '#ff5500'
  octx.fillText('PRAJAPATI', width / 2, height / 2 + lineHeight * 0.54)

  const data = octx.getImageData(0, 0, width, height).data
  const step = width < 768 ? 4 : 3
  const pts: Array<{ x: number; y: number; orange: boolean }> = []

  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const idx = (y * width + x) * 4
      if (data[idx + 3] > 120) {
        const orange = data[idx] > 200 && data[idx + 1] < 140
        pts.push({ x, y, orange })
      }
    }
  }
  return pts
}

const sampleHeroName = (width: number, height: number) => {
  const topEl = Array.from(document.querySelectorAll<HTMLElement>('.hero-name-top'))
    .find(el => el.getBoundingClientRect().width > 0)
  const botEl = Array.from(document.querySelectorAll<HTMLElement>('.hero-name-bottom'))
    .find(el => el.getBoundingClientRect().width > 0)
  if (!topEl || !botEl) return sampleCenteredName(width, height)

  const off = document.createElement('canvas')
  off.width = width
  off.height = height
  const octx = off.getContext('2d')
  if (!octx) return [] as Array<{ x: number; y: number; orange: boolean }>

  const topRect = topEl.getBoundingClientRect()
  const botRect = botEl.getBoundingClientRect()
  const topStyle = window.getComputedStyle(topEl)
  const botStyle = window.getComputedStyle(botEl)

  octx.textAlign = 'left'
  octx.textBaseline = 'middle'

  octx.font = `${topStyle.fontWeight} ${topStyle.fontSize} ${topStyle.fontFamily}`
  octx.fillStyle = '#f5f2eb'
  octx.fillText('DIVYANK', topRect.left, topRect.top + topRect.height / 2)

  octx.font = `${botStyle.fontWeight} ${botStyle.fontSize} ${botStyle.fontFamily}`
  octx.fillStyle = '#ff5500'
  octx.fillText('PRAJAPATI', botRect.left, botRect.top + botRect.height / 2)

  const data = octx.getImageData(0, 0, width, height).data
  const step = width < 768 ? 4 : 3
  const pts: Array<{ x: number; y: number; orange: boolean }> = []

  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const idx = (y * width + x) * 4
      if (data[idx + 3] > 120) {
        const orange = data[idx] > 200 && data[idx + 1] < 140
        pts.push({ x, y, orange })
      }
    }
  }
  return pts
}

const OpeningIntro: React.FC<OpeningIntroProps> = ({
  theme,
  onToggleTheme,
  onComplete,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [hudVisible, setHudVisible] = useState(false)
  const [exiting, setExiting] = useState(false)
  const exitingRef = useRef(false)

  const triggerExit = useCallback((targetSectionId?: string) => {
    if (exitingRef.current) return
    exitingRef.current = true
    setExiting(true)

    if (targetSectionId && targetSectionId !== 'home') {
      window.setTimeout(() => {
        const el = document.getElementById(targetSectionId)
        el?.scrollIntoView({ behavior: 'smooth' })
      }, 240)
    }

    window.setTimeout(() => {
      onComplete()
    }, 860)
  }, [onComplete])

  useEffect(() => {
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMq.matches) {
      onComplete()
      return
    }

    const hudTimer = window.setTimeout(() => setHudVisible(true), 450)
    // Phase 3 cross-fade starts as Phase 2 settles onto the Hero name
    const autoExitTimer = window.setTimeout(() => triggerExit(), 2650)

    const onWheel = () => triggerExit()
    const onTouchMove = () => triggerExit()
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'ArrowDown' || e.key === 'Enter') {
        triggerExit()
      }
    }

    window.addEventListener('wheel', onWheel, { passive: true, once: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true, once: true })
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(hudTimer)
      window.clearTimeout(autoExitTimer)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onComplete, triggerExit])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let disposed = false
    let rafId = 0
    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let particles: IntroParticle[] = []
    let mouseNx = 0
    let mouseNy = 0
    let smoothNx = 0
    let smoothNy = 0

    const buildParticles = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const centerPts = sampleCenteredName(width, height)
      const heroPts = sampleHeroName(width, height)
      const count = Math.max(centerPts.length, heroPts.length)
      const next: IntroParticle[] = []

      for (let i = 0; i < count; i++) {
        const cPt = centerPts[i % Math.max(1, centerPts.length)] || { x: width / 2, y: height / 2, orange: false }
        const hPt = heroPts[i % Math.max(1, heroPts.length)] || cPt

        const angle = Math.random() * Math.PI * 2
        const spread = Math.max(width, height) * (0.35 + Math.random() * 0.65)
        const sx = width / 2 + Math.cos(angle) * spread
        const sy = height / 2 + Math.sin(angle) * spread
        const sz = (Math.random() - 0.5) * 560

        const waveAngle = Math.random() * Math.PI * 2
        const waveDist = 14 + Math.random() * 34

        next.push({
          sx,
          sy,
          sz,
          mx: cPt.x,
          my: cPt.y,
          mz: (Math.random() - 0.5) * 24,
          tx: hPt.x,
          ty: hPt.y,
          tz: 0,
          wx: Math.cos(waveAngle) * waveDist,
          wy: Math.sin(waveAngle) * waveDist,
          size: 1.1 + Math.random() * 1.35,
          isAccent: hPt.orange ? Math.random() < 0.88 : Math.random() < 0.08,
          phase: Math.random() * Math.PI * 2,
          speed: 0.7 + Math.random() * 1.0,
          delay: Math.random() * 0.08,
        })
      }

      // Subtle ambient dust
      for (let i = 0; i < 120; i++) {
        const px = Math.random() * width
        const py = Math.random() * height
        const pz = (Math.random() - 0.5) * 260
        next.push({
          sx: px,
          sy: py,
          sz: pz,
          mx: px,
          my: py,
          mz: pz,
          tx: px,
          ty: py,
          tz: pz,
          wx: 0,
          wy: 0,
          size: 0.8 + Math.random() * 1.0,
          isAccent: Math.random() < 0.22,
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 0.6,
          delay: 0,
        })
      }

      particles = next
    }

    const startTime = performance.now()
    const PHASE1_END = 1700 // 0s – 1.7s: Converge into centered name
    const PHASE2_END = 2700 // 1.7s – 2.7s: Disperse & travel to Hero name lockup

    const render = (now: number) => {
      if (disposed) return
      const elapsed = now - startTime

      smoothNx += (mouseNx - smoothNx) * 0.08
      smoothNy += (mouseNy - smoothNy) * 0.08

      ctx.clearRect(0, 0, width, height)

      // Warm ambient center glow
      const glowAlpha = Math.min(0.2, (elapsed / PHASE1_END) * 0.2)
      const grad = ctx.createRadialGradient(
        width / 2,
        height / 2,
        10,
        width / 2,
        height / 2,
        Math.min(width, height) * 0.42,
      )
      grad.addColorStop(0, `rgba(255, 85, 0, ${glowAlpha.toFixed(3)})`)
      grad.addColorStop(1, 'rgba(7, 7, 8, 0)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, width, height)

      const timeSec = elapsed * 0.001
      const focal = 640

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        let x = p.mx
        let y = p.my
        let z = p.mz
        let parallaxFactor = 1

        if (elapsed <= PHASE1_END) {
          const t1 = easeOutCubic(Math.min(1, elapsed / PHASE1_END))
          const driftX = Math.cos(timeSec * p.speed + p.phase) * (1.8 * t1)
          const driftY = Math.sin(timeSec * p.speed + p.phase) * (1.8 * t1)
          x = p.sx + (p.mx - p.sx) * t1 + driftX
          y = p.sy + (p.my - p.sy) * t1 + driftY
          z = p.sz + (p.mz - p.sz) * t1
        } else {
          const raw2 = (elapsed - PHASE1_END) / (PHASE2_END - PHASE1_END)
          const staggered = Math.min(1, Math.max(0, (raw2 - p.delay) / (1 - p.delay)))
          const t2 = easeInOutCubic(staggered)
          const wave = Math.sin(Math.PI * staggered)
          const driftFade = 1 - t2
          const driftX = Math.cos(timeSec * p.speed + p.phase) * (1.8 * driftFade)
          const driftY = Math.sin(timeSec * p.speed + p.phase) * (1.8 * driftFade)

          x = p.mx + (p.tx - p.mx) * t2 + p.wx * wave + driftX
          y = p.my + (p.ty - p.my) * t2 + p.wy * wave + driftY
          z = p.mz + (p.tz - p.mz) * t2
          parallaxFactor = driftFade
        }

        const px = x - width / 2 + smoothNx * (20 + z * 0.06) * parallaxFactor
        const py = y - height / 2 + smoothNy * (14 + z * 0.06) * parallaxFactor
        const persp = focal / Math.max(120, focal + z)
        const screenX = width / 2 + px * persp
        const screenY = height / 2 + py * persp
        const dotRadius = Math.max(0.65, p.size * persp * 0.62)
        const alpha = Math.min(0.95, (0.38 + 0.57 * Math.min(1, elapsed / PHASE1_END)) * persp)

        ctx.fillStyle = p.isAccent
          ? `rgba(255, 85, 0, ${alpha.toFixed(2)})`
          : `rgba(245, 242, 235, ${alpha.toFixed(2)})`
        ctx.beginPath()
        ctx.arc(screenX, screenY, dotRadius, 0, Math.PI * 2)
        ctx.fill()
      }

      rafId = requestAnimationFrame(render)
    }

    const onPointerMove = (e: MouseEvent) => {
      mouseNx = (e.clientX / Math.max(1, width) - 0.5) * 2
      mouseNy = (e.clientY / Math.max(1, height) - 0.5) * 2
    }

    const updateTargetsOnly = () => {
      if (disposed || particles.length === 0) return
      const centerPts = sampleCenteredName(width, height)
      const heroPts = sampleHeroName(width, height)
      if (centerPts.length === 0 || heroPts.length === 0) return
      const textCount = Math.max(0, particles.length - 120)
      for (let i = 0; i < textCount; i++) {
        const cPt = centerPts[i % centerPts.length]
        const hPt = heroPts[i % heroPts.length]
        particles[i].mx = cPt.x
        particles[i].my = cPt.y
        particles[i].tx = hPt.x
        particles[i].ty = hPt.y
      }
    }

    buildParticles()
    rafId = requestAnimationFrame(render)
    document.fonts?.ready.then(updateTargetsOnly)

    window.addEventListener('mousemove', onPointerMove, { passive: true })
    window.addEventListener('resize', buildParticles)

    return () => {
      disposed = true
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onPointerMove)
      window.removeEventListener('resize', buildParticles)
    }
  }, [])

  return (
    <div
      className={`opening-intro${hudVisible ? ' is-hud-visible' : ''}${exiting ? ' is-exiting' : ''}`}
      role="dialog"
      aria-label="Portfolio opening intro"
    >
      <canvas ref={canvasRef} className="opening-intro-canvas" aria-hidden="true" />

      <div className="opening-intro-hud">
        <div className="opening-hud-top">
          <div className="opening-hud-item opening-hud-delay-1">
            <div className="opening-hud-name">Divyank Prajapati</div>
            <div className="opening-hud-sub">Full Stack Developer</div>
          </div>

          <div className="opening-hud-item opening-hud-delay-2 opening-hud-meta">
            <strong>India</strong>
            <span>MERN &amp; AI Agents</span>
          </div>
        </div>

        <div className="opening-hud-bottom">
          <button
            type="button"
            className="opening-hud-mode opening-hud-item opening-hud-delay-4"
            onClick={onToggleTheme}
          >
            {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
          </button>

          <button
            type="button"
            className="opening-hud-scroll opening-hud-item opening-hud-delay-4"
            onClick={() => triggerExit()}
          >
            Scroll or Click to Enter ↓
          </button>

          <p className="opening-hud-statement opening-hud-item opening-hud-delay-5">
            Building fast, scalable web applications with clean architecture.
          </p>
        </div>
      </div>
    </div>
  )
}

export default OpeningIntro
