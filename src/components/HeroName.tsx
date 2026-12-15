import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

interface GlyphParticle {
  hx: number
  hy: number
  x: number
  y: number
  vx: number
  vy: number
  color: string
  size: number
  scatterAngle: number
  scatterForce: number
}

interface HeroNameProps {
  className?: string
  initial?: { opacity: number; y: number }
  animate?: { opacity: number; y: number }
  transition?: { duration: number; delay: number; ease?: readonly [number, number, number, number] }
}

const PAD = 38 // px overflow padding around text for scattered particles
const HOVER_RADIUS = 56 // px radius of dispersion around cursor
const SAMPLE_STEP = 2 // CSS px grid step for glyph particle sampling

const HeroName: React.FC<HeroNameProps> = ({
  className = 'hero-name',
  initial = { opacity: 0, y: 40 },
  animate = { opacity: 1, y: 0 },
  transition = { duration: 0.9, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] as const },
}) => {
  const headingRef = useRef<HTMLHeadingElement | null>(null)
  const firstSpanRef = useRef<HTMLSpanElement | null>(null)
  const secondSpanRef = useRef<HTMLSpanElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [canvasReady, setCanvasReady] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMotion.matches) return

    const heading = headingRef.current
    const canvas = canvasRef.current
    if (!heading || !canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let disposed = false
    let rafId = 0
    let particles: GlyphParticle[] = []
    let boxW = 0
    let boxH = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let fontSpec = ''
    const firstPart = 'Divyank '
    const secondPart = 'Prajapati'
    let firstX = PAD
    let firstY = PAD
    let secondX = PAD
    let secondY = PAD

    // Cursor state relative to canvas (0..boxW + 2*PAD)
    let mouseX = -9999
    let mouseY = -9999
    let isHovering = false
    let hasDisplaced = false

    const buildParticles = () => {
      if (disposed || !heading) return
      const rect = heading.getBoundingClientRect()
      if (rect.width < 10 || rect.height < 10) return

      boxW = Math.ceil(rect.width)
      boxH = Math.ceil(rect.height)
      dpr = Math.min(window.devicePixelRatio || 1, 2)

      const totalW = boxW + PAD * 2
      const totalH = boxH + PAD * 2

      canvas.width = Math.floor(totalW * dpr)
      canvas.height = Math.floor(totalH * dpr)
      canvas.style.width = `${totalW}px`
      canvas.style.height = `${totalH}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const style = window.getComputedStyle(heading)
      fontSpec = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`

      // Offscreen canvas at 1x CSS px to sample glyph pixels cleanly
      const off = document.createElement('canvas')
      off.width = totalW
      off.height = totalH
      const octx = off.getContext('2d')
      if (!octx) return

      octx.font = fontSpec
      octx.textBaseline = 'middle'
      octx.textAlign = 'left'

      const firstSpan = firstSpanRef.current
      const secondSpan = secondSpanRef.current
      if (!firstSpan || !secondSpan) return

      const r1 = firstSpan.getBoundingClientRect()
      const r2 = secondSpan.getBoundingClientRect()

      firstX = PAD + (r1.left - rect.left)
      firstY = PAD + (r1.top - rect.top) + r1.height / 2
      secondX = PAD + (r2.left - rect.left)
      secondY = PAD + (r2.top - rect.top) + r2.height / 2

      octx.fillStyle = '#ffffff'
      octx.fillText(firstPart, firstX, firstY)
      octx.fillStyle = '#c9a84c'
      octx.fillText(secondPart, secondX, secondY)

      const img = octx.getImageData(0, 0, totalW, totalH).data
      const nextParticles: GlyphParticle[] = []

      for (let y = 0; y < totalH; y += SAMPLE_STEP) {
        for (let x = 0; x < totalW; x += SAMPLE_STEP) {
          const idx = (y * totalW + x) * 4
          const alpha = img[idx + 3]
          if (alpha > 95) {
            const r = img[idx]
            const g = img[idx + 1]
            const b = img[idx + 2]
            nextParticles.push({
              hx: x,
              hy: y,
              x,
              y,
              vx: 0,
              vy: 0,
              color: `rgba(${r}, ${g}, ${b}, ${(alpha / 255).toFixed(2)})`,
              size: 0.9 + Math.random() * 1.15,
              scatterAngle: Math.random() * Math.PI * 2,
              scatterForce: 0.5 + Math.random() * 1.1,
            })
          }
        }
      }

      particles = nextParticles
      setCanvasReady(true)
    }

    const drawCrispText = () => {
      ctx.save()
      ctx.font = fontSpec
      ctx.textBaseline = 'middle'
      ctx.textAlign = 'left'
      ctx.fillStyle = '#ffffff'
      ctx.fillText(firstPart, firstX, firstY)
      ctx.fillStyle = '#c9a84c'
      ctx.fillText(secondPart, secondX, secondY)
      ctx.restore()
    }

    const render = () => {
      if (disposed) return
      const totalW = boxW + PAD * 2
      const totalH = boxH + PAD * 2
      ctx.clearRect(0, 0, totalW, totalH)

      if (boxW > 0 && particles.length > 0) {
        // 1. Draw razor-sharp base typography
        drawCrispText()

        // 2. If hovering or any particles are still settling back, punch out & draw scattered particles
        let anyMoving = false
        if (isHovering || hasDisplaced) {
          // Dissolve the solid text inside the cursor's circular radius
          if (isHovering) {
            ctx.save()
            ctx.globalCompositeOperation = 'destination-out'
            const eraseGrad = ctx.createRadialGradient(
              mouseX,
              mouseY,
              HOVER_RADIUS * 0.15,
              mouseX,
              mouseY,
              HOVER_RADIUS
            )
            eraseGrad.addColorStop(0, 'rgba(0, 0, 0, 1)')
            eraseGrad.addColorStop(0.6, 'rgba(0, 0, 0, 0.92)')
            eraseGrad.addColorStop(1, 'rgba(0, 0, 0, 0)')
            ctx.fillStyle = eraseGrad
            ctx.beginPath()
            ctx.arc(mouseX, mouseY, HOVER_RADIUS, 0, Math.PI * 2)
            ctx.fill()
            ctx.restore()
          }

          // Update & draw particles near the cursor or returning home
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i]
            let inZone = false

            if (isHovering) {
              const dx = p.hx - mouseX
              const dy = p.hy - mouseY
              const dist = Math.hypot(dx, dy)
              if (dist < HOVER_RADIUS) {
                inZone = true
                const strength = 1 - dist / HOVER_RADIUS
                const push = strength * strength * 22 * p.scatterForce
                const dirAngle = Math.atan2(dy, dx) + (p.scatterAngle - Math.PI) * 0.45
                const targetX = p.hx + Math.cos(dirAngle) * push
                const targetY = p.hy + Math.sin(dirAngle) * push

                p.vx += (targetX - p.x) * 0.22
                p.vy += (targetY - p.y) * 0.22
                p.vx *= 0.72
                p.vy *= 0.72
                p.x += p.vx
                p.y += p.vy
                anyMoving = true

                ctx.fillStyle = p.color
                ctx.fillRect(p.x, p.y, p.size, p.size)
                continue
              }
            }

            // Spring back to home if displaced
            const hxDiff = p.hx - p.x
            const hyDiff = p.hy - p.y
            if (!inZone && (Math.abs(hxDiff) > 0.25 || Math.abs(hyDiff) > 0.25)) {
              p.vx += hxDiff * 0.18
              p.vy += hyDiff * 0.18
              p.vx *= 0.74
              p.vy *= 0.74
              p.x += p.vx
              p.y += p.vy
              anyMoving = true

              ctx.fillStyle = p.color
              ctx.fillRect(p.x, p.y, p.size, p.size)
            } else if (!inZone) {
              p.x = p.hx
              p.y = p.hy
              p.vx = 0
              p.vy = 0
            }
          }

          hasDisplaced = anyMoving
        }
      }

      rafId = requestAnimationFrame(render)
    }

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      const lx = e.clientX - rect.left
      const ly = e.clientY - rect.top
      const inside =
        lx >= PAD - 16 &&
        lx <= rect.width - PAD + 16 &&
        ly >= PAD - 12 &&
        ly <= rect.height - PAD + 12

      mouseX = lx
      mouseY = ly
      isHovering = inside
      if (inside) hasDisplaced = true
    }

    const onPointerLeave = () => {
      isHovering = false
    }

    window.addEventListener('mousemove', onPointerMove, { passive: true })
    document.addEventListener('mouseleave', onPointerLeave)

    const ro = new ResizeObserver(() => {
      buildParticles()
    })
    ro.observe(heading)

    document.fonts.ready.then(() => {
      if (!disposed) {
        buildParticles()
        rafId = requestAnimationFrame(render)
      }
    })

    return () => {
      disposed = true
      cancelAnimationFrame(rafId)
      ro.disconnect()
      window.removeEventListener('mousemove', onPointerMove)
      document.removeEventListener('mouseleave', onPointerLeave)
    }
  }, [])

  return (
    <motion.h1
      ref={headingRef}
      className={className}
      initial={initial}
      animate={animate}
      transition={transition}
      style={{
        position: 'relative',
        fontFamily: "'Playfair Display', serif",
        fontWeight: 400,
        fontStyle: 'italic',
        margin: '0 0 14px',
        color: canvasReady ? 'transparent' : undefined,
        userSelect: 'none',
      }}
    >
      <span
        ref={firstSpanRef}
        className="hero-name-white"
        style={canvasReady ? { color: 'transparent' } : undefined}
      >
        Divyank{' '}
      </span>
      <span
        ref={secondSpanRef}
        className="hero-name-accent"
        style={canvasReady ? { color: 'transparent' } : undefined}
      >
        Prajapati
      </span>

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: `-${PAD}px`,
          top: `-${PAD}px`,
          pointerEvents: 'none',
          opacity: canvasReady ? 1 : 0,
        }}
      />
    </motion.h1>
  )
}

export default HeroName
