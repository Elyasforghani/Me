'use client'

import React, { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { useLanguage } from '../context/LanguageContext'

gsap.registerPlugin(ScrollTrigger)

export default function VideoScrollReel() {
  const { isFa } = useLanguage()
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const mm = gsap.matchMedia()
      mm.add(
        {
          isDesktop: '(min-width: 768px)',
          isMobile: '(max-width: 767px)',
        },
        (context) => {
          const { isDesktop } = context.conditions

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: isDesktop ? '+=135%' : '+=85%',
              pin: true,
              scrub: 0.7,
              anticipatePin: 1,
            },
          })

          // 0% -> 35%: Both display lines glide in from opposite edges while video settles
          tl.fromTo(
            '.js-reel-frame',
            { scale: 1.06, yPercent: 0, borderRadius: '0px', opacity: 1 },
            { scale: 1, duration: 0.35, ease: 'none' },
            0
          )
            .fromTo(
              '.js-reel-line-1',
              { xPercent: -32, opacity: 0.12 },
              { xPercent: 0, opacity: 1, duration: 0.35, ease: 'power2.out' },
              0
            )
            .fromTo(
              '.js-reel-line-2',
              { xPercent: 32, opacity: 0.12 },
              { xPercent: 0, opacity: 1, duration: 0.35, ease: 'power2.out' },
              0
            )
            .fromTo(
              '.js-reel-meta',
              { opacity: 0, y: 12 },
              { opacity: 1, y: 0, duration: 0.18, ease: 'power2.out' },
              0.2
            )

            // 42% -> 68%: Both lines sweep out past opposite edges
            .to(
              '.js-reel-line-1',
              { xPercent: 38, opacity: 0, duration: 0.26, ease: 'power2.in' },
              0.42
            )
            .to(
              '.js-reel-line-2',
              { xPercent: -38, opacity: 0, duration: 0.26, ease: 'power2.in' },
              0.42
            )
            .to(
              '.js-reel-meta',
              { opacity: 0, y: -12, duration: 0.18, ease: 'power2.in' },
              0.46
            )

            // 68% -> 100%: Video pulls back and glides out cleanly without black clipping
            .to(
              '.js-reel-frame',
              {
                scale: 0.88,
                yPercent: -8,
                borderRadius: '20px',
                opacity: 0.35,
                duration: 0.32,
                ease: 'power2.inOut',
              },
              0.68
            )
        }
      )

      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  return (
    <section
      ref={sectionRef}
      aria-label={isFa ? 'نمایش ویدئویی' : 'Showreel'}
      className="relative w-full h-[100svh] min-h-[500px] bg-[#0d0d0d] overflow-hidden flex items-center justify-center"
    >
      {/* Full-bleed video stage */}
      <div className="js-reel-frame absolute inset-0 w-full h-full overflow-hidden will-change-transform">
        <video
          src="/videos/me.webm"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="w-full h-full object-cover"
        />
        {/* Crisp editorial vignette for high headline contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d]/65 via-[#0d0d0d]/20 to-[#0d0d0d]/45"
        />
      </div>

      {/* Subtle corner index */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-6 left-5 sm:left-8 z-20 flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-white/70"
      >
        <span className="w-2 h-2 rounded-full bg-[#ff5b00]" />
        <span>{isFa ? 'نمایش حرکت' : 'IN MOTION'}</span>
      </div>

      {/* Two sweeping kinetic display lines */}
      <div
        dir={isFa ? 'rtl' : 'ltr'}
        className={`pointer-events-none relative z-20 max-w-7xl w-full px-5 sm:px-8 text-center select-none ${
          isFa ? 'fa-text' : ''
        }`}
      >
        <p
          className={`js-reel-line-1 font-display font-black tracking-[-0.04em] text-white drop-shadow-[0_12px_40px_rgba(0,0,0,0.65)] ${
            isFa
              ? 'fa-display text-5xl sm:text-7xl lg:text-[6.5rem] leading-[1.1]'
              : 'uppercase text-[clamp(2.4rem,8.5vw,7.5rem)] leading-[0.9]'
          }`}
        >
          {isFa ? 'طراحی دقیق،' : 'DESIGNED TO'}
        </p>

        <p
          className={`js-reel-line-2 font-display font-black tracking-[-0.04em] text-white drop-shadow-[0_12px_40px_rgba(0,0,0,0.65)] ${
            isFa
              ? 'fa-display text-5xl sm:text-7xl lg:text-[6.5rem] leading-[1.1]'
              : 'uppercase text-[clamp(2.4rem,8.5vw,7.5rem)] leading-[0.9]'
          }`}
        >
          {isFa ? (
            <>
              اجرای <span className="text-[#ff5b00]">سریع.</span>
            </>
          ) : (
            <>
              SHIP &amp; <span className="text-[#ff5b00]">SCALE.</span>
            </>
          )}
        </p>

        <p className="js-reel-meta mt-6 text-[11px] sm:text-xs font-mono uppercase tracking-[0.18em] text-white/80">
          NEXT.JS &middot; POSTGRESQL &middot; GSAP &middot; THREE.JS &middot; AI
        </p>
      </div>
    </section>
  )
}
