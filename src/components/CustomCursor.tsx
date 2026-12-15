import React, { useEffect, useRef } from 'react'

interface TrailPoint {
  x: number
  y: number
  age: number
}

interface Sparkle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  rotation: number
  vRot: number
  age: number
  maxAge: number
}

const ACCENT_HEX = '#e0c46f'
const ACCENT_RGB = '224, 196, 111'
const CORE_RGB = '255, 244, 214'

const TRAIL_MAX_AGE = 280 // ms
const SPARKLE_STEP_DIST = 14 // px between spawned sparkles

const INTERACTIVE_SELECTOR = ''

function drawCornerBrackets(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  alpha: number,
  isWhite: boolean
) {
  if (alpha <= 0.02) return
  const arm = Math.min(11, Math.max(6, Math.min(w, h) * 0.32))
  const r = 3.5
  const rgb = isWhite ? '255, 255, 255' : ACCENT_RGB

  ctx.save()
  ctx.strokeStyle = `rgba(${rgb}, ${alpha})`
  ctx.lineWidth = 1.8
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.shadowColor = `rgba(${rgb}, ${alpha * 0.35})`
  ctx.shadowBlur = 6

  // Top-left
  ctx.beginPath()
  ctx.moveTo(x, y + arm)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.lineTo(x + arm, y)
  ctx.stroke()

  // Top-right
  ctx.beginPath()
  ctx.moveTo(x + w - arm, y)
  ctx.lineTo(x + w - r, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + r)
  ctx.lineTo(x + w, y + arm)
  ctx.stroke()

  // Bottom-right
  ctx.beginPath()
  ctx.moveTo(x + w, y + h - arm)
  ctx.lineTo(x + w, y + h - r)
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + w - arm, y + h)
  ctx.stroke()

  // Bottom-left
  ctx.beginPath()
  ctx.moveTo(x + arm, y + h)
  ctx.lineTo(x + r, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + h - arm)
  ctx.stroke()

  ctx.restore()
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  rotation: number,
  alpha: number
) {
  if (alpha <= 0.01 || radius <= 0.2) return
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rotation)
  ctx.beginPath()
  const inner = radius * 0.24
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4
    const r = i % 2 === 0 ? radius : inner
    const px = Math.cos(angle) * r
    const py = Math.sin(angle) * r
    if (i === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.closePath()
  ctx.fillStyle = `rgba(${ACCENT_RGB}, ${alpha})`
  ctx.shadowColor = `rgba(${ACCENT_RGB}, ${alpha * 0.8})`
  ctx.shadowBlur = 6
  ctx.fill()
  ctx.restore()
}

const CustomCursor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!finePointer.matches || reducedMotion.matches) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    document.documentElement.classList.add('has-custom-cursor')

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const trail: TrailPoint[] = []
    const sparkles: Sparkle[] = []

    let targetX = -200
    let targetY = -200
    let currX = -200
    let currY = -200
    let lastSparkleX = -200
    let lastSparkleY = -200
    let hasMoved = false
    let isVisible = false
    let hoveredEl: HTMLElement | null = null
    let isPressed = false
    let ringAngle = -0.35

    // Animated viewfinder bracket box
    let bracketAlpha = 0
    let bracketIsWhite = false
    let bx = 0
    let by = 0
    let bw = 24
    let bh = 24

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX
      targetY = e.clientY
      if (!hasMoved) {
        currX = targetX
        currY = targetY
        lastSparkleX = targetX
        lastSparkleY = targetY
        bx = targetX - 12
        by = targetY - 12
        hasMoved = true
      }
      isVisible = true

      const hit = INTERACTIVE_SELECTOR
        ? (document.elementFromPoint(e.clientX, e.clientY) ?? (e.target as Element | null))
        : null
      hoveredEl = (hit?.closest?.(INTERACTIVE_SELECTOR) as HTMLElement | null) ?? null
    }

    const onMouseLeave = () => {
      isVisible = false
    }

    const onMouseEnter = () => {
      if (hasMoved) isVisible = true
    }

    const onMouseDown = () => {
      isPressed = true
    }

    const onMouseUp = () => {
      isPressed = false
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)
    document.addEventListener('mouseenter', onMouseEnter)
    window.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mouseup', onMouseUp)

    let rafId = 0
    let lastTime = performance.now()

    const render = (now: number) => {
      const dt = Math.min(now - lastTime, 50)
      lastTime = now

      ctx.clearRect(0, 0, width, height)

      if (hasMoved) {
        // Smooth responsive follow
        const ease = 1 - Math.pow(0.0005, dt / 1000)
        const prevX = currX
        const prevY = currY
        currX += (targetX - currX) * ease
        currY += (targetY - currY) * ease

        const vx = currX - prevX
        const vy = currY - prevY
        const speed = Math.hypot(vx, vy)

        if (speed > 0.6) {
          const targetAngle = Math.atan2(vy, vx)
          // Smoothly orient the elliptical ring along the movement tangent
          let diff = targetAngle - ringAngle
          while (diff > Math.PI) diff -= Math.PI * 2
          while (diff < -Math.PI) diff += Math.PI * 2
          ringAngle += diff * 0.22
        }

        // Push trail point when visible & moving
        if (isVisible && speed > 0.25) {
          trail.push({ x: currX, y: currY, age: 0 })
        }

        // Spawn 4-pointed sparkles along movement path
        if (isVisible) {
          const distFromSparkle = Math.hypot(currX - lastSparkleX, currY - lastSparkleY)
          if (distFromSparkle >= SPARKLE_STEP_DIST) {
            lastSparkleX = currX
            lastSparkleY = currY
            const perpAngle = ringAngle + (Math.random() > 0.5 ? Math.PI / 2 : -Math.PI / 2)
            const offset = 4 + Math.random() * 16
            sparkles.push({
              x: currX + Math.cos(perpAngle) * offset + (Math.random() - 0.5) * 6,
              y: currY + Math.sin(perpAngle) * offset + (Math.random() - 0.5) * 6,
              vx: Math.cos(perpAngle) * (0.015 + Math.random() * 0.025) - vx * 0.04,
              vy: Math.sin(perpAngle) * (0.015 + Math.random() * 0.025) - vy * 0.04 + 0.012,
              size: 2.2 + Math.random() * 3.8,
              rotation: Math.random() * Math.PI,
              vRot: (Math.random() - 0.5) * 0.003,
              age: 0,
              maxAge: 420 + Math.random() * 340,
            })
          }
        }
      }

      // Age and prune trail
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].age += dt
        if (trail[i].age >= TRAIL_MAX_AGE) {
          trail.splice(i, 1)
        }
      }

      // Update and draw sparkles
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i]
        s.age += dt
        if (s.age >= s.maxAge) {
          sparkles.splice(i, 1)
          continue
        }
        s.x += s.vx * dt
        s.y += s.vy * dt
        s.rotation += s.vRot * dt
        const progress = s.age / s.maxAge
        const alpha = (1 - progress) * (1 - progress) * 0.88
        const scale = 1 - progress * 0.45
        drawFourPointStar(ctx, s.x, s.y, s.size * scale, s.rotation, alpha)
      }

      // Draw tapered comet ribbon trail
      if (trail.length > 2) {
        ctx.save()
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        for (let i = 1; i < trail.length; i++) {
          const p0 = trail[i - 1]
          const p1 = trail[i]
          const life = 1 - p1.age / TRAIL_MAX_AGE
          const t = i / (trail.length - 1)
          const alpha = Math.max(0, life * t * 0.85)
          const lineWidth = Math.max(0.4, t * life * 5.2)

          ctx.beginPath()
          ctx.moveTo(p0.x, p0.y)
          ctx.lineTo(p1.x, p1.y)
          ctx.strokeStyle = `rgba(${ACCENT_RGB}, ${alpha})`
          ctx.lineWidth = lineWidth
          ctx.shadowColor = `rgba(${ACCENT_RGB}, ${alpha * 0.9})`
          ctx.shadowBlur = 10
          ctx.stroke()
        }
        ctx.restore()
      }

      // Draw cursor head + viewfinder corner brackets on hover
      if (isVisible) {
        const isHoveringTarget = hoveredEl !== null && hoveredEl.isConnected
        const snapEase = 1 - Math.pow(0.00001, dt / 1000)

        if (isHoveringTarget && hoveredEl) {
          const rect = hoveredEl.getBoundingClientRect()
          const isNav = hoveredEl.classList.contains('nav-link')
          const padX = isNav ? 10 : 7
          const padY = isNav ? 3 : 5
          const tx = rect.left - padX
          const ty = rect.top - padY
          const tw = rect.width + padX * 2
          const th = rect.height + padY * 2
          bracketIsWhite = hoveredEl.dataset.bracket === 'white'

          if (bracketAlpha < 0.05) {
            bx = currX - 14
            by = currY - 14
            bw = 28
            bh = 28
          }
          bx += (tx - bx) * snapEase
          by += (ty - by) * snapEase
          bw += (tw - bw) * snapEase
          bh += (th - bh) * snapEase
          bracketAlpha += (0.95 - bracketAlpha) * snapEase
        } else {
          bx += (currX - 12 - bx) * snapEase
          by += (currY - 12 - by) * snapEase
          bw += (24 - bw) * snapEase
          bh += (24 - bh) * snapEase
          bracketAlpha += (0 - bracketAlpha) * snapEase
        }

        // Soft radial ambient glow
        const glowRadius = isHoveringTarget ? 64 : 52
        const glow = ctx.createRadialGradient(currX, currY, 0, currX, currY, glowRadius)
        glow.addColorStop(0, `rgba(${ACCENT_RGB}, 0.22)`)
        glow.addColorStop(0.45, `rgba(${ACCENT_RGB}, 0.08)`)
        glow.addColorStop(1, `rgba(${ACCENT_RGB}, 0)`)
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(currX, currY, glowRadius, 0, Math.PI * 2)
        ctx.fill()

        // 4 viewfinder corner brackets around hovered button / nav
        drawCornerBrackets(ctx, bx, by, bw, bh, bracketAlpha, bracketIsWhite)

        // Outer elliptical ring & inner dot (fade out cleanly when locked onto a target)
        const ringAlpha = Math.max(0, 1 - bracketAlpha * 1.15)
        ctx.save()
        ctx.translate(currX, currY)
        ctx.rotate(ringAngle)
        if (ringAlpha > 0.02) {
          const pressScale = isPressed ? 0.82 : 1
          ctx.beginPath()
          ctx.ellipse(0, 0, 9.5 * pressScale, 12.5 * pressScale, 0, 0, Math.PI * 2)
          ctx.strokeStyle = `rgba(${ACCENT_RGB}, ${0.85 * ringAlpha})`
          ctx.lineWidth = 1.15
          ctx.shadowColor = ACCENT_HEX
          ctx.shadowBlur = 8
          ctx.stroke()

          // Inner bright comet head
          ctx.beginPath()
          ctx.arc(0, 0, isPressed ? 2.2 : 2.8, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${CORE_RGB}, ${0.98 * ringAlpha})`
          ctx.fill()
        }
        ctx.restore()
      }

      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
      document.removeEventListener('mouseenter', onMouseEnter)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    />
  )
}

export default CustomCursor
