import React, { useEffect, useRef } from 'react'
import heroManImg from '../assets/hero-man.png'

interface DocRect {
  left: number
  top: number
  width: number
  height: number
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

const PortraitScrollTransition: React.FC = () => {
  const floatingRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)')

    let rafId = 0
    let startRect: DocRect | null = null
    let endRect: DocRect | null = null
    let endScroll = 600
    let smoothSy = window.scrollY

    const setSlotVisibility = (mode: 'hero' | 'moving' | 'about' | 'static') => {
      const heroSlot = document.getElementById('hero-portrait-slot')
      const heroImg = document.querySelector<HTMLElement>('#hero-portrait-slot .hero-pill-img')
      const aboutImg = document.querySelector<HTMLElement>('#about-portrait-slot .about-portrait-img')
      const floater = floatingRef.current

      if (mode === 'static') {
        if (heroSlot) heroSlot.style.opacity = '1'
        if (heroImg) heroImg.style.opacity = '1'
        if (aboutImg) aboutImg.style.opacity = '1'
        if (floater) floater.style.opacity = '0'
        return
      }

      if (heroSlot) heroSlot.style.opacity = mode === 'hero' ? '1' : '0'
      if (heroImg) heroImg.style.opacity = mode === 'hero' ? '1' : '0'
      if (aboutImg) aboutImg.style.opacity = mode === 'about' ? '1' : '0'
      if (floater) floater.style.opacity = mode === 'moving' ? '1' : '0'
    }

    const measure = () => {
      if (mq.matches || reducedMq.matches) {
        setSlotVisibility('static')
        return
      }

      const heroSlot = document.getElementById('hero-portrait-slot')
      const aboutSlot = document.getElementById('about-portrait-slot')
      if (!heroSlot || !aboutSlot) return

      const hr = heroSlot.getBoundingClientRect()
      const ar = aboutSlot.getBoundingClientRect()
      const sy = window.scrollY
      const sx = window.scrollX

      startRect = {
        left: hr.left + sx,
        top: hr.top + sy,
        width: hr.width,
        height: hr.height,
      }
      endRect = {
        left: ar.left + sx,
        top: ar.top + sy,
        width: ar.width,
        height: ar.height,
      }

      endScroll = Math.max(240, endRect.top + endRect.height / 2 - window.innerHeight / 2)

      const floater = floatingRef.current
      if (floater && endRect.width > 0 && endRect.height > 0) {
        floater.style.width = `${endRect.width}px`
        floater.style.height = `${endRect.height}px`
      }
    }

    const updateFrame = () => {
      rafId = 0
      if (mq.matches || reducedMq.matches || !startRect || !endRect) {
        setSlotVisibility('static')
        return
      }

      const targetSy = window.scrollY
      const diff = targetSy - smoothSy
      if (Math.abs(diff) > 0.35) {
        smoothSy += diff * 0.28
        rafId = requestAnimationFrame(updateFrame)
      } else {
        smoothSy = targetSy
      }

      const sy = smoothSy
      const p = clamp(sy / endScroll, 0, 1)

      if (p <= 0.002) {
        setSlotVisibility('hero')
        return
      }

      if (p >= 0.998) {
        setSlotVisibility('about')
        return
      }

      setSlotVisibility('moving')

      const floater = floatingRef.current
      if (!floater) return

      const t = p * p * (3 - 2 * p)
      const bell = Math.sin(Math.PI * p)

      const sX = startRect.left
      const sY = startRect.top - sy
      const eX = endRect.left
      const eY = endRect.top - sy

      const baseW = endRect.width
      const baseH = endRect.height

      const linearW = startRect.width + (endRect.width - startRect.width) * t
      const linearH = startRect.height + (endRect.height - startRect.height) * t

      // Scale up cleanly in the center of the viewport mid-scroll
      const curW = linearW + bell * (baseW * 0.28)
      const curH = linearH + bell * (baseH * 0.28)

      const linearX = sX + (eX - sX) * t
      const linearY = sY + (eY - sY) * t

      const centerX = (window.innerWidth - curW) / 2
      const centerY = (window.innerHeight - curH) / 2

      // At p=0.5 (bell=1), portrait reaches exact viewport center
      const curX = linearX + (centerX - linearX) * bell
      const curY = linearY + (centerY - linearY) * bell

      const scaleX = curW / baseW
      const scaleY = curH / baseH
      const tx = curX + (curW - baseW) / 2
      const ty = curY + (curH - baseH) / 2
      const deg = 360 * t
      const radiusPx = Math.round(9999 * Math.pow(1 - t, 2.5))

      floater.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scaleX}, ${scaleY}) rotateY(${deg}deg)`
      floater.style.borderRadius = `${radiusPx}px`

      const pillFade = Math.max(0, 1 - t * 1.35)
      floater.style.borderColor = `rgba(255, 85, 0, ${pillFade.toFixed(3)})`
      floater.style.background = pillFade > 0.02
        ? `radial-gradient(circle at 50% 35%, rgba(255, 85, 0, ${(0.28 * pillFade).toFixed(3)}), rgba(24, 24, 28, ${(0.92 * pillFade).toFixed(3)}))`
        : 'transparent'
      floater.style.boxShadow = pillFade > 0.02
        ? `0 16px 36px rgba(0, 0, 0, ${(0.42 * pillFade).toFixed(3)}), 0 0 28px rgba(255, 85, 0, ${(0.2 * pillFade).toFixed(3)})`
        : 'none'
    }

    const scheduleUpdate = () => {
      if (!rafId) rafId = requestAnimationFrame(updateFrame)
    }

    const handleResize = () => {
      measure()
      scheduleUpdate()
    }

    measure()
    updateFrame()

    // Re-measure once fonts/layout settle
    const settleTimer = window.setTimeout(handleResize, 350)
    document.fonts?.ready.then(handleResize)

    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', handleResize)
    mq.addEventListener('change', handleResize)
    reducedMq.addEventListener('change', handleResize)

    return () => {
      window.clearTimeout(settleTimer)
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', handleResize)
      mq.removeEventListener('change', handleResize)
      reducedMq.removeEventListener('change', handleResize)
      setSlotVisibility('static')
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 40,
        pointerEvents: 'none',
        perspective: '1200px',
        transformStyle: 'preserve-3d',
      }}
    >
      <div
        ref={floatingRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          transformOrigin: 'center center',
          transformStyle: 'preserve-3d',
          backfaceVisibility: 'visible',
          willChange: 'transform, border-radius, opacity',
          border: '1.5px solid #ff5500',
          opacity: 0,
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
        }}
      >
        <span
          style={{
            position: 'absolute',
            inset: '12% 10% 4%',
            borderRadius: '28px',
            background: 'radial-gradient(circle at 55% 45%, rgba(255, 90, 31, 0.32), transparent 72%)',
            filter: 'blur(18px)',
            zIndex: 1,
            backfaceVisibility: 'visible',
          }}
        />
        <img
          src={heroManImg}
          alt=""
          style={{
            position: 'relative',
            zIndex: 2,
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'bottom center',
            backfaceVisibility: 'visible',
            filter: 'contrast(1.05) drop-shadow(0 16px 32px rgba(0, 0, 0, 0.45))',
          }}
        />
      </div>
    </div>
  )
}

export default PortraitScrollTransition
