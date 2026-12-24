import React, { useEffect, useRef } from 'react'
import heroManImg from '../assets/hero-portrait.jpg'

interface DocRect {
  left: number
  top: number
  width: number
  height: number
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

const PortraitScrollTransition: React.FC = () => {
  const floatingRef = useRef<HTMLDivElement | null>(null)
  const floatingImgRef = useRef<HTMLImageElement | null>(null)

  useEffect(() => {
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)')

    let rafId = 0
    let startRect: DocRect | null = null
    let endRect: DocRect | null = null
    let endScroll = 600
    let smoothSy = window.scrollY
    let isMobile = window.innerWidth < 768

    const getVisibleHeroSlot = () =>
      Array.from(document.querySelectorAll<HTMLElement>('.hero-pill-portrait')).find(
        el => el.getBoundingClientRect().width > 0,
      ) ?? null

    const setSlotVisibility = (mode: 'hero' | 'moving' | 'about' | 'static', mobileFade = 1) => {
      const heroSlot = getVisibleHeroSlot()
      const heroImg = heroSlot?.querySelector<HTMLElement>('.hero-pill-img') ?? null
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
      if (aboutImg) aboutImg.style.opacity = !isMobile && mode === 'about' ? '1' : '0'
      if (floater) {
        floater.style.opacity = mode === 'moving' ? String(mobileFade) : '0'
      }
    }

    const measure = () => {
      isMobile = window.innerWidth < 768
      if (reducedMq.matches) {
        setSlotVisibility('static')
        return
      }

      const heroSlot = getVisibleHeroSlot()
      const aboutSlot = document.getElementById('about-portrait-slot')
      const aboutSection = document.getElementById('about')
      if (!heroSlot) return

      const hr = heroSlot.getBoundingClientRect()
      const sy = window.scrollY
      const sx = window.scrollX

      startRect = {
        left: hr.left + sx,
        top: hr.top + sy,
        width: hr.width,
        height: hr.height,
      }

      if (isMobile) {
        const mobW = Math.min(window.innerWidth * 0.62, 230)
        const mobH = Math.round(mobW * 1.28)
        const aboutTop = aboutSection ? aboutSection.getBoundingClientRect().top + sy : window.innerHeight
        endRect = {
          left: (window.innerWidth - mobW) / 2,
          top: aboutTop - window.innerHeight * 0.35,
          width: mobW,
          height: mobH,
        }
        endScroll = Math.max(240, aboutTop - window.innerHeight * 0.25)
      } else if (aboutSlot) {
        const ar = aboutSlot.getBoundingClientRect()
        endRect = {
          left: ar.left + sx,
          top: ar.top + sy,
          width: ar.width,
          height: ar.height,
        }
        endScroll = Math.max(240, endRect.top + endRect.height / 2 - window.innerHeight / 2)
      }

      const floater = floatingRef.current
      if (floater && endRect && endRect.width > 0 && endRect.height > 0) {
        floater.style.width = `${endRect.width}px`
        floater.style.height = `${endRect.height}px`
      }
    }

    const updateFrame = () => {
      rafId = 0
      if (reducedMq.matches || !startRect || !endRect) {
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

      if (p >= 0.992) {
        setSlotVisibility('about')
        return
      }

      const mobileFade = isMobile ? clamp(1 - Math.max(0, p - 0.68) / 0.3, 0, 1) : 1
      setSlotVisibility('moving', mobileFade)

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
      const boost = isMobile ? 0.14 : 0.28
      const curW = linearW + bell * (baseW * boost)
      const curH = linearH + bell * (baseH * boost)

      const linearX = sX + (eX - sX) * t
      const linearY = sY + (eY - sY) * t

      const centerX = (window.innerWidth - curW) / 2
      const centerY = (window.innerHeight - curH) / 2

      // Smoothly interpolate from start slot to viewport center on mobile (zero snap)
      const mobileT = clamp(p * 2.0, 0, 1)
      const mobileEase = mobileT * mobileT * (3 - 2 * mobileT)
      const curX = isMobile
        ? sX + (centerX - sX) * mobileEase
        : linearX + (centerX - linearX) * bell
      const curY = isMobile
        ? sY + (centerY - sY) * mobileEase
        : linearY + (centerY - linearY) * bell

      const scaleX = curW / baseW
      const scaleY = curH / baseH
      const tx = curX + (curW - baseW) / 2
      const ty = curY + (curH - baseH) / 2
      const deg = 360 * t
      const radiusPx = Math.round(18 + (9999 - 18) * Math.pow(1 - t, 2.5))

      floater.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scaleX}, ${scaleY}) rotateY(${deg}deg)`
      floater.style.borderRadius = `${radiusPx}px`
      if (floatingImgRef.current) {
        const imgScale = 1.32 - 0.17 * t
        floatingImgRef.current.style.transform = `scale(${imgScale.toFixed(3)})`
      }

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
    reducedMq.addEventListener('change', handleResize)

    return () => {
      window.clearTimeout(settleTimer)
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', handleResize)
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
          ref={floatingImgRef}
          src={heroManImg}
          alt=""
          style={{
            position: 'relative',
            zIndex: 2,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '42% 18%',
            transform: 'scale(1.32)',
            transformOrigin: '42% 18%',
            backfaceVisibility: 'visible',
            filter: 'contrast(1.04) drop-shadow(0 16px 32px rgba(0, 0, 0, 0.45))',
          }}
        />
      </div>
    </div>
  )
}

export default PortraitScrollTransition
