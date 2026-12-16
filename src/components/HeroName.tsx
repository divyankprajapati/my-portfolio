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
  word?: 'first' | 'second' | 'both'
  initial?: { opacity: number; y: number }
  animate?: { opacity: number; y: number }
  transition?: { duration: number; delay: number; ease?: readonly [number, number, number, number] }
}

const PAD = 36 // px overflow padding around text for scattered particles
const HOVER_RADIUS = 26 // px outer radius of dispersion around cursor
const INNER_HOLE = 11 // px clean void radius inside the cursor ring
const SAMPLE_STEP = 2 // CSS px grid step for glyph particle sampling

const HeroName: React.FC<HeroNameProps> = ({
  className = 'hero-name',
  word = 'both',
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
    const firstPart = 'DIVYANK'
    const secondPart = 'PRAJAPATI'
    let firstX = PAD
    let firstY = PAD
    let secondX = PAD
    let secondY = PAD

    const getThemeColors = () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light'
      return {
        firstColor: isLight ? '#111114' : '#f5f2eb',
        secondColor: '#ff5500',
      }
    }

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
      if (word !== 'second' && !firstSpan) return
      if (word !== 'first' && !secondSpan) return

      const { firstColor, secondColor } = getThemeColors()
      if (firstSpan) {
        const r1 = firstSpan.getBoundingClientRect()
        firstX = PAD + (r1.left - rect.left)
        firstY = PAD + (r1.top - rect.top) + r1.height / 2
        octx.fillStyle = firstColor
        octx.fillText(firstPart, firstX, firstY)
      }
      if (secondSpan) {
        const r2 = secondSpan.getBoundingClientRect()
        secondX = PAD + (r2.left - rect.left)
        secondY = PAD + (r2.top - rect.top) + r2.height / 2
        octx.fillStyle = secondColor
        octx.fillText(secondPart, secondX, secondY)
      }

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
              size: 1.2 + Math.random() * 0.9,
              scatterAngle: Math.random() * Math.PI * 2,
              scatterForce: 0.35 + Math.random() * 0.9,
            })
          }
        }
      }

      particles = nextParticles
      setCanvasReady(true)
    }

    const drawCrispText = () => {
      const { firstColor, secondColor } = getThemeColors()
      ctx.save()
      ctx.font = fontSpec
      ctx.textBaseline = 'middle'
      ctx.textAlign = 'left'
      if (word !== 'second') {
        ctx.fillStyle = firstColor
        ctx.fillText(firstPart, firstX, firstY)
      }
      if (word !== 'first') {
        ctx.fillStyle = secondColor
        ctx.fillText(secondPart, secondX, secondY)
      }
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

        // 2. Update displaced/returning particles & erase their home cells so there is zero ghosting
        let anyMoving = false
        if (isHovering || hasDisplaced) {
          const activeParticles: GlyphParticle[] = []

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
                const baseAngle = dist > 0.5 ? Math.atan2(dy, dx) : p.scatterAngle
                const dirAngle = baseAngle + (p.scatterAngle - Math.PI) * 0.35
                const minDist = INNER_HOLE + 1.5 + p.scatterForce * 7 * strength
                const targetDist = Math.max(dist + strength * 6 * p.scatterForce, minDist)
                const targetX = mouseX + Math.cos(dirAngle) * targetDist
                const targetY = mouseY + Math.sin(dirAngle) * targetDist

                p.vx += (targetX - p.x) * 0.28
                p.vy += (targetY - p.y) * 0.28
                p.vx *= 0.7
                p.vy *= 0.7
                p.x += p.vx
                p.y += p.vy
                anyMoving = true
                activeParticles.push(p)
                continue
              }
            }

            const hxDiff = p.hx - p.x
            const hyDiff = p.hy - p.y
            if (!inZone && (Math.abs(hxDiff) > 0.25 || Math.abs(hyDiff) > 0.25)) {
              p.vx += hxDiff * 0.22
              p.vy += hyDiff * 0.22
              p.vx *= 0.72
              p.vy *= 0.72
              p.x += p.vx
              p.y += p.vy
              anyMoving = true
              activeParticles.push(p)
            } else if (!inZone) {
              p.x = p.hx
              p.y = p.hy
              p.vx = 0
              p.vy = 0
            }
          }

          if (activeParticles.length > 0 || isHovering) {
            ctx.save()
            ctx.globalCompositeOperation = 'destination-out'
            ctx.fillStyle = '#000000'
            if (isHovering) {
              ctx.beginPath()
              ctx.arc(mouseX, mouseY, HOVER_RADIUS * 0.85, 0, Math.PI * 2)
              ctx.fill()
            }
            for (let i = 0; i < activeParticles.length; i++) {
              const p = activeParticles[i]
              ctx.fillRect(p.hx - 0.5, p.hy - 0.5, SAMPLE_STEP + 1, SAMPLE_STEP + 1)
            }
            ctx.restore()

            for (let i = 0; i < activeParticles.length; i++) {
              const p = activeParticles[i]
              ctx.fillStyle = p.color
              ctx.fillRect(p.x, p.y, p.size, p.size)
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

    const themeObserver = new MutationObserver(() => {
      buildParticles()
    })
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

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
      themeObserver.disconnect()
      window.removeEventListener('mousemove', onPointerMove)
      document.removeEventListener('mouseleave', onPointerLeave)
    }
  }, [word])

  return (
    <motion.h1
      ref={headingRef}
      className={className}
      initial={initial}
      animate={animate}
      transition={transition}
      style={{
        position: 'relative',
        fontFamily: "'Barlow Condensed', 'Anton', sans-serif",
        fontWeight: 900,
        fontStyle: 'normal',
        margin: 0,
        color: canvasReady ? 'transparent' : undefined,
        userSelect: 'none',
      }}
    >
      {word !== 'second' && (
        <span
          ref={firstSpanRef}
          className="hero-name-white"
          style={canvasReady ? { color: 'transparent' } : undefined}
        >
          DIVYANK
        </span>
      )}
      {word === 'both' && ' '}
      {word !== 'first' && (
        <span
          ref={secondSpanRef}
          className="hero-name-accent"
          style={canvasReady ? { color: 'transparent' } : undefined}
        >
          PRAJAPATI
        </span>
      )}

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
