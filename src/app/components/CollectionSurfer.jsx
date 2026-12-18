'use client'
import Image from 'next/image'

import React, { useLayoutEffect, useRef } from 'react'
import Link from 'next/link'
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { PROJECTS } from '../../data/projects'
import { sound } from '../../utils/audio'
import { useLanguage } from '../context/LanguageContext'

let savedCard = null

export default function CollectionSurfer({ items = PROJECTS, limit = 6, variant = 'magnetic' }) {
  const sectionRef = useRef(null)
  const mobileTrack = useRef(null)
  useLayoutEffect(()=>{
    const track=mobileTrack.current
    if (savedCard===null || !track?.clientWidth) return
    const card=track.children[savedCard]
    if(!card) return
    const frame=requestAnimationFrame(()=>{
      track.scrollTo({left:card.offsetLeft-track.children[0].offsetLeft,behavior:'instant'})
      savedCard=null
    })
    return ()=>cancelAnimationFrame(frame)
  },[])
  const stepMobile = (step) => {
    const track = mobileTrack.current
    if (!track || track.children.length < 2) return
    const stride = track.children[1].offsetLeft - track.children[0].offsetLeft
    track.scrollBy({ left: step * stride })
  }
  const { isFa } = useLanguage()
  const displayedItems = limit ? items.slice(0, limit) : items

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    mass: 0.1,
    stiffness: 100,
    damping: 20,
  })

  // Step vector for the diagonal 3D perspective track
  const stepX = 240
  const stepY = -84
  const stepZ = -288
  const count = Math.max(0, displayedItems.length - 1)
  const trackItems = [...displayedItems, ...displayedItems]

  const x = useTransform(smoothProgress, [0, 1], [0, -count * stepX])
  const y = useTransform(smoothProgress, [0, 1], [0, -count * stepY])
  const z = useTransform(smoothProgress, [0, 1], [0, -count * stepZ])

  const mouseX = useMotionValue(-10000)
  const mouseY = useMotionValue(-10000)

  const handleMouseMove = (e) => {
    if (variant === 'simple') return
    mouseX.set(e.clientX)
    mouseY.set(e.clientY)
  }

  const handleMouseLeave = () => {
    if (variant === 'simple') return
    mouseX.set(-10000)
    mouseY.set(-10000)
  }

  return (
    <section
      id="works-index"
      ref={sectionRef}
      aria-label={isFa ? 'گالری پروژه‌ها' : 'Project gallery'}
      className="relative z-20 w-full bg-[#101b21] text-[#f1ede3] border-b border-[#f1ede3]/10"
    >
      {/* Desktop 3D Sticky Scroll Gallery */}
      <div
        className="gallery-motion hidden md:block relative w-full"
        style={{ height: `${Math.max(240, displayedItems.length * 65)}vh` }}
      >
        <div
          className="sticky top-0 h-dvh w-full overflow-hidden flex items-center justify-center"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {/* Subtle ambient radial glow matching site palette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 70% 60% at 60% 50%, rgba(10, 46, 47, 0.75) 0%, rgba(3, 11, 13, 0.95) 75%)',
            }}
          />

          {/* Top-Left Section Header Overlay (always fixed on left, no layout jump) */}
          <div className="absolute top-24 left-8 lg:left-14 text-left z-40 max-w-xs lg:max-w-sm pointer-events-auto">
            
            <h2
              
              className={`font-syne font-black text-[clamp(1.75rem,3.6vw,3.5rem)] leading-[0.95] text-[#f1ede3] break-words ${
                isFa ? 'fa-text' : 'uppercase tracking-tight'
              }`}
            >
              {isFa ? 'پروژه‌ها' : 'Projects'}
              <span dir="ltr" className="text-[0.42em] align-top relative top-[0.35em] mx-2 font-mono tabular-nums text-[#3ed9c8]">
                ({String(displayedItems.length).padStart(2, '0')})
              </span>
            </h2>
            <p
              
              className={`mt-3 text-xs lg:text-sm text-[#b8c9c4] font-sans font-light leading-relaxed ${
                isFa ? 'fa-text' : ''
              }`}
            >
              {isFa
                ? 'فروشگاه‌های اینترنتی، پنل‌های مدیریت و وب‌سایت‌های تعاملی اجراشده با کد اختصاصی.'
                : 'High-impact production systems, storefronts, and interactive builds.'}
            </p>
            <Link
              href="/works"
              onClick={() => sound.playClick()}
              
              className={`mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-none bg-[#172d30] hover:bg-[#3ed9c8] text-[#f1ede3] hover:text-[#172d30] border border-[#f1ede3]/20 hover:border-[#3ed9c8] text-xs font-mono transition-all duration-300 shadow-lg ${
                isFa ? 'fa-text' : 'uppercase tracking-widest'
              }`}
            >
              <span>{isFa ? 'مشاهده همه پروژه‌ها' : 'All projects'}</span>
              <ArrowRight className={`w-3.5 h-3.5 ${isFa ? 'rotate-180' : ''}`} aria-hidden="true" />
            </Link>
          </div>

          {/* Bottom-Right Scroll Hint (always fixed on right) */}
          <div
            
            className={`absolute bottom-8 right-8 lg:right-14 z-40 font-mono text-[10px] lg:text-[11px] text-[#b8c9c4] pointer-events-none ${
              isFa ? 'fa-text' : 'tracking-[0.2em] uppercase'
            }`}
          >
            {isFa ? 'اسکرول کنید • روی هر پروژه کلیک کنید' : 'Scroll to browse • Click any project'}
          </div>

          {/* 3D Perspective Stage */}
          <div
            dir="ltr"
            className="absolute inset-0 flex items-center justify-center"
            style={{
              perspective: '2000px',
              perspectiveOrigin: '10% 10%',
            }}
          >
            <motion.div
              className="relative w-0 h-0"
              style={{
                x,
                y,
                z,
                transformStyle: 'preserve-3d',
              }}
            >
              {trackItems.map((item, i) => (
                <Card
                  key={`${item.slug}-${i}`}
                  item={item}
                  duplicate={i >= displayedItems.length}
                  number={i % displayedItems.length + 1}
                  i={i}
                  stepX={stepX}
                  stepY={stepY}
                  stepZ={stepZ}
                  mouseX={mouseX}
                  mouseY={mouseY}
                  scrollSpring={smoothProgress}
                  variant={variant}
                  isFa={isFa}
                />
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile Clean Card List */}
      <div className="gallery-list md:hidden px-5 py-16 max-w-2xl mx-auto">
        <div className="mb-10">
          
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-syne font-black text-2xl sm:text-4xl uppercase tracking-tight text-[#f1ede3] break-words">
              {isFa ? 'پروژه‌ها' : 'Projects'}{' '}
              <span className="text-[#3ed9c8] font-mono text-base sm:text-lg">
                ({String(displayedItems.length).padStart(2, '0')})
              </span>
            </h2>
            <Link
              href="/works"
              onClick={() => sound.playClick()}
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#3ed9c8] hover:text-[#f1ede3] shrink-0"
            >
              <span>{isFa ? 'همه' : 'All'}</span>
              <ArrowRight className={`w-3.5 h-3.5 ${isFa ? 'rotate-180' : ''}`} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="gallery-mobile-controls" aria-label={isFa ? 'مرور پروژه‌ها' : 'Browse projects'}>
          <button type="button" aria-label={isFa ? 'پروژهٔ قبلی' : 'Previous project'} onClick={() => stepMobile(-1)}>←</button>
          <button type="button" aria-label={isFa ? 'پروژهٔ بعدی' : 'Next project'} onClick={() => stepMobile(1)}>→</button>
        </div>
        <div ref={mobileTrack} className="gallery-mobile-track">
          {displayedItems.map((item, i) => (
            <Link
              key={item.slug}
              onNavigate={()=>{savedCard=i}}
              href={item.slug === 'kazhro' ? '/works/kazhro' : `/works/${item.slug}`}
              onClick={() => sound.playClick()}
              className="group block min-w-0 rounded-none overflow-hidden bg-[#172d30] border border-[#f1ede3]/15 hover:border-[#3ed9c8]/50 transition-colors shadow-xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101b21]">
                <Image fill sizes="(max-width:767px) 85vw, 340px"
                  src={item.imageSrc}
                  style={item.slug === 'kazhro' ? { filter: 'blur(18px)' } : undefined}
                  alt={isFa ? (item.faTitle || item.title) : item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101b21]/85 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-none bg-[#101b21]/85 border border-[#f1ede3]/15 font-mono text-[10px] uppercase tracking-wider text-[#3ed9c8]">
                  {String(i + 1).padStart(2, '0')} &bull; {isFa ? (item.faCategory || item.category) : item.category}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-syne font-bold text-base sm:text-lg text-[#f1ede3] group-hover:text-[#3ed9c8] transition-colors break-words">
                    {isFa ? (item.faTitle || item.title) : item.title}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 text-[#b8c9c4] shrink-0 mt-1" aria-hidden="true" />
                </div>
                <p className="mt-2 text-xs sm:text-sm text-[#b8c9c4] font-light leading-relaxed line-clamp-2">
                  {isFa ? (item.faShortDesc || item.shortDesc) : item.shortDesc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function Card({
  item,
  duplicate,
  number,
  i,
  stepX,
  stepY,
  stepZ,
  mouseX,
  mouseY,
  scrollSpring,
  variant,
  isFa,
}) {
  const ref = useRef(null)

  const distance = useTransform([mouseX, mouseY, scrollSpring], ([x, y]) => {
    if (!ref.current || variant === 'simple') return 400
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    return Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2))
  })

  const targetScale = useTransform(distance, [0, 400], [1.28, 1])
  const springScale = useSpring(targetScale, {
    mass: 0.5,
    stiffness: 300,
    damping: 20,
  })

  const targetUplift = useTransform(distance, [0, 400], [-80, 0])
  const springUplift = useSpring(targetUplift, {
    mass: 0.5,
    stiffness: 300,
    damping: 20,
  })

  const transform = useTransform([springScale, springUplift], ([s, u]) => {
    let scaleValue = 1
    let upliftValue = 0

    if (variant === 'magnetic') {
      scaleValue = Number(s)
    } else if (variant === 'uplift') {
      upliftValue = Number(u)
    }

    const baseX = i * stepX
    const baseY = i * stepY
    const baseZ = i * stepZ

    return `translate3d(${baseX}px, ${baseY + upliftValue}px, ${baseZ}px) rotateY(-50deg) scale(${scaleValue})`
  })

  return (
    <motion.div
      ref={ref}
      inert={duplicate || undefined}
      className="absolute -left-[140px] lg:-left-[165px] -top-[185px] lg:-top-[215px] w-[280px] lg:w-[330px] h-[370px] lg:h-[430px] rounded-none bg-[#172d30] border border-[#f1ede3]/15 hover:border-[#3ed9c8]/60 overflow-hidden shadow-2xl transition-colors duration-300 group"
      style={{
        transform,
        transformStyle: 'preserve-3d',
      }}
    >
      <Link
        href={item.slug === 'kazhro' ? '/works/kazhro' : `/works/${item.slug}`}
        onClick={() => sound.playClick()}
        tabIndex={duplicate ? -1 : undefined}
        onMouseEnter={() => sound.playHoverTick()}
        className="relative block w-full h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3ed9c8]"
      >
        {/* Index badge */}
        <div className="absolute top-3.5 left-3.5 z-20 px-2.5 py-1 rounded-none bg-[#101b21]/85 backdrop-blur-md border border-[#f1ede3]/15 font-mono text-[10px] tracking-widest text-[#f1ede3] group-hover:text-[#3ed9c8] transition-colors">
          {String(number).padStart(2, '0')}
        </div>

        {/* Category badge */}
        <div
          
          className={`absolute top-3.5 right-3.5 z-20 px-2.5 py-1 rounded-none bg-[#101b21]/85 backdrop-blur-md border border-[#f1ede3]/15 font-mono text-[10px] text-[#b8c9c4] ${
            isFa ? 'fa-text' : 'uppercase tracking-wider'
          }`}
        >
          {isFa ? (item.faCategory || item.category) : item.category}
        </div>

        {/* Project image */}
        <div className="relative w-full h-full brightness-85 group-hover:brightness-100 transition-all duration-300">
          <Image fill sizes="(max-width:767px) 85vw, 340px"
            src={item.imageSrc}
                  style={item.slug === 'kazhro' ? { filter: 'blur(18px)' } : undefined}
            alt={isFa ? (item.faTitle || item.title) : item.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Bottom gradient + readable project title */}
        <div
          
          className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#101b21] via-[#101b21]/85 to-transparent pt-16 pb-5 px-5"
        >
          <div className="flex items-end justify-between gap-2">
            <div className="min-w-0">
              <h3
                className={`font-syne font-bold text-sm lg:text-base text-[#f1ede3] leading-snug line-clamp-2 break-words group-hover:text-[#3ed9c8] transition-colors ${
                  isFa ? 'fa-text' : ''
                }`}
              >
                {isFa ? (item.faTitle || item.title) : item.title}
              </h3>
              <p
                className={`mt-1 font-mono text-[10px] text-[#b8c9c4] ${
                  isFa ? 'fa-text' : 'uppercase tracking-wider'
                }`}
              >
                {item.year && item.year + ' • '} {isFa ? 'مشاهده جزئیات' : 'View details'}
              </p>
            </div>
            <ArrowUpRight
              className="w-4 h-4 text-[#3ed9c8] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
