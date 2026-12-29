'use client'

import React, { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { PROJECTS } from '../../data/projects'

gsap.registerPlugin(ScrollTrigger)

const FEATURED_WORK = [
  {
    index: '01',
    slug: 'gpm-studio',
    badgeEn: 'LIVE PRODUCTION',
    badgeFa: 'پروژهٔ زنده',
    bgAccent: '#120b1f',
    titleEn: 'GPM Studio',
    titleFa: 'فروشگاه GPM Studio',
    subtitleEn: 'Custom Next.js E-Commerce Storefront & Admin',
    subtitleFa: 'فروشگاه اختصاصی کارت و دکور گیمینگ',
    descEn:
      'Collectibles storefront built end to end — dynamic catalogs, cart flow, OTP login, and an operations admin panel.',
    descFa:
      'فروشگاه اینترنتی کامل از ویترین محصولات و دسته‌بندی تا ورود پیامکی و پنل مدیریت سفارش‌ها و فروش.',
    tech: ['Next.js', 'E-Commerce', 'Admin Panel', 'Persian RTL'],
    liveUrl: 'https://gpm-studio.com',
    isSoon: false,
    screens: [
      { key: 'store', en: 'Storefront', fa: 'فروشگاه', src: '/images/projects/gpm-latest.jpg' },
      { key: 'admin', en: 'Admin Panel', fa: 'پنل مدیریت', src: '/images/projects/gpm-admin-blurred.jpg' },
      { key: 'catalog', en: 'Catalog', fa: 'دسته‌بندی', src: '/images/projects/gpm-categories.jpg' },
      { key: 'artwork', en: 'Artwork', fa: 'کاراکترها', src: '/images/projects/gpm-leon-ada.jpg' },
    ],
  },
  {
    index: '02',
    slug: 'bayt-mousavi',
    badgeEn: 'BILINGUAL FA / AR',
    badgeFa: 'دوزبانه فارسی و عربی',
    bgAccent: '#1c1b18',
    titleEn: 'Bayt Mousavi',
    titleFa: 'بیت موسوی',
    subtitleEn: 'Multilingual Furnished Stays Platform in Tehran',
    subtitleFa: 'پلتفرم دوزبانه معرفی اقامتگاه‌های مبله در تهران',
    descEn:
      'Refined Persian and Arabic experience built for clarity — featuring interactive OpenStreetMap neighborhood guides, guest accounts, and direct host contact.',
    descFa:
      'تجربهٔ یکپارچه فارسی و عربی با نقشه تعاملی OpenStreetMap، راهنمای محلی، حساب کاربری مهمان و ارتباط مستقیم با میزبان.',
    tech: ['Next.js', 'Persian & Arabic', 'OpenStreetMap', 'SEO'],
    liveUrl: 'https://baytmousavi.com',
    isSoon: false,
    screens: [
      { key: 'fa', en: 'Persian', fa: 'نسخه فارسی', src: '/images/projects/bayt-current.webp' },
      { key: 'ar', en: 'Arabic Hero', fa: 'نسخه عربی', src: '/images/projects/bayt-hero-ar.jpg' },
      { key: 'map', en: 'Map Guide', fa: 'نقشه منطقه', src: '/images/projects/bayt-map.jpg' },
      { key: 'auth', en: 'Guest Auth', fa: 'حساب مهمان', src: '/images/projects/bayt-auth.jpg' },
    ],
  },
  {
    index: '03',
    slug: 'kazhro',
    badgeEn: 'COMING SOON',
    badgeFa: 'به‌زودی',
    bgAccent: '#0b1512',
    titleEn: 'Kazhro',
    titleFa: 'کژرو',
    subtitleEn: 'Full-Stack Travel & Local Stays Platform',
    subtitleFa: 'پلتفرم جامع گردشگری و رزرو اقامتگاه در کردستان',
    descEn:
      'Multi-role booking ecosystem for accommodations, tours, and local drivers across Kurdistan & Hawraman — powered by PostgreSQL, Prisma, Redis, and OTP auth.',
    descFa:
      'اکوسیستم چندنقشه رزرو اقامتگاه، تور و راننده محلی با PostgreSQL، Prisma، Redis، پنل میزبان و ورود امن.',
    tech: ['Next.js', 'PostgreSQL', 'Prisma', 'Redis', 'Android'],
    liveUrl: null,
    isSoon: true,
    screens: [
      { key: 'hero', en: 'Hero', fa: 'صفحه اصلی', src: '/images/projects/kazhro-hero.jpg' },
      { key: 'host', en: 'Host Dashboard', fa: 'پنل میزبان', src: '/images/projects/kazhro-dashboard.jpg' },
      { key: 'otp', en: 'OTP Login', fa: 'ورود پیامکی', src: '/images/projects/kazhro-login.jpg' },
    ],
  },
]

const STICKY_TOPS = ['lg:top-20', 'lg:top-24', 'lg:top-28']

function WorkCard({ project, cardIdx, isFa, reduce }) {
  const [screenIdx, setScreenIdx] = useState(0)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const [cursor, setCursor] = useState({ x: 0, y: 0, active: false })
  const mediaRef = useRef(null)

  const screen = project.screens[screenIdx] || project.screens[0]

  const handleMove = (e) => {
    if (reduce || !mediaRef.current) return
    const rect = mediaRef.current.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({
      ry: (px - 0.5) * 6,
      rx: -(py - 0.5) * 5,
    })
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    })
  }

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0 })
    setCursor((prev) => ({ ...prev, active: false }))
  }

  return (
    <article
      className={`js-work-card lg:sticky ${STICKY_TOPS[cardIdx] || 'lg:top-24'} origin-top will-change-transform`}
      style={{ zIndex: cardIdx + 1 }}
    >
      <div className="bg-white border border-[#e2e0da] shadow-[0_24px_60px_-30px_rgba(13,13,13,0.18)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Info Column */}
        <div
          dir={isFa ? 'rtl' : 'ltr'}
          className={`order-2 lg:order-1 lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 relative overflow-hidden ${
            isFa ? 'fa-text' : ''
          }`}
        >
          {/* Oversized architectural background numeral */}
          <span
            aria-hidden="true"
            dir="ltr"
            className={`pointer-events-none select-none absolute -top-2 font-display font-black text-[6.5rem] sm:text-[7.5rem] leading-none text-[#f0eee8] ${
              isFa ? 'left-4' : 'right-4'
            }`}
          >
            {project.index}
          </span>

          <div className="relative z-10 space-y-5">
            {/* Top Meta Bar */}
            <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.12em]">
              <span className="w-2 h-2 rounded-full bg-[#ff5b00] shrink-0" aria-hidden="true" />
              <span dir="ltr" className="text-[#55534e] font-semibold">
                {project.index}
              </span>
              <span
                className={`px-2.5 py-0.5 text-[10px] font-semibold tracking-wider ${
                  project.isSoon
                    ? 'bg-[#0d0d0d] text-white'
                    : 'bg-[#ff5b00]/10 text-[#d94d00]'
                }`}
              >
                {isFa ? project.badgeFa : project.badgeEn}
              </span>
            </div>

            {/* Title & Description */}
            <div className="space-y-2">
              <h3
                className={`font-display font-extrabold tracking-tight text-[#0d0d0d] ${
                  isFa
                    ? 'text-2xl sm:text-3xl leading-[1.2]'
                    : 'text-2xl sm:text-4xl leading-[0.98]'
                }`}
              >
                {isFa ? project.titleFa : project.titleEn}
              </h3>
              <p className="text-sm font-medium text-[#ff5b00]">
                {isFa ? project.subtitleFa : project.subtitleEn}
              </p>
              <p className="text-sm text-[#55534e] leading-relaxed pt-1">
                {isFa ? project.descFa : project.descEn}
              </p>
            </div>

            {/* Tech Pills */}
            <ul dir="ltr" className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <li
                  key={t}
                  className="px-2.5 py-1 bg-[#f5f4f0] border border-[#e2e0da] text-[10px] sm:text-[11px] font-mono text-[#0d0d0d]"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative z-10 space-y-5 pt-4 border-t border-[#e2e0da]">
            {/* Interactive Screen Switcher */}
            <div
              role="tablist"
              aria-label={isFa ? 'تغییر نمای پروژه' : 'Switch project screen'}
              className="flex flex-wrap gap-1.5"
            >
              {project.screens.map((s, idx) => {
                const active = idx === screenIdx
                return (
                  <button
                    key={s.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setScreenIdx(idx)}
                    className={`px-2.5 py-1.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0d0d0d] border-[#0d0d0d] text-white'
                        : 'bg-[#faf9f6] border-[#e2e0da] text-[#55534e] hover:border-[#0d0d0d] hover:text-[#0d0d0d]'
                    } ${isFa ? 'fa-text' : ''}`}
                  >
                    {isFa ? s.fa : s.en}
                  </button>
                )
              })}
            </div>

            {/* CTA Row */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href={`/works/${project.slug}`}
                className="inline-flex items-center gap-2 bg-[#0d0d0d] hover:bg-[#ff5b00] text-white px-5 py-2.5 text-xs sm:text-sm font-medium transition-colors"
              >
                <span>{isFa ? 'بررسی کامل پروژه' : 'Explore Case Study'}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-[#55534e] hover:text-[#ff5b00] transition-colors"
                >
                  <span>{isFa ? 'نسخه زنده' : 'Live Site'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right Interactive Media Viewport */}
        <div
          className="order-1 lg:order-2 lg:col-span-7 relative p-3 sm:p-5 flex flex-col justify-center"
          style={{ backgroundColor: project.bgAccent }}
        >
          <Link
            ref={mediaRef}
            href={`/works/${project.slug}`}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            aria-label={isFa ? `مشاهده ${project.titleFa}` : `View ${project.titleEn} case study`}
            className="group relative block w-full overflow-hidden border border-white/10 bg-[#0a0a0a]"
            style={{
              transform: `perspective(1200px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
              transition: cursor.active
                ? 'transform 0.12s ease-out'
                : 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={screen.src}
                  initial={reduce ? false : { opacity: 0.25, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={screen.src}
                    alt={`${isFa ? project.titleFa : project.titleEn} — ${
                      isFa ? screen.fa : screen.en
                    }`}
                    fill
                    priority={cardIdx === 0 && screenIdx === 0}
                    sizes="(max-width: 1024px) 94vw, 56vw"
                    className="object-cover object-top"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Magnetic Floating Cursor Pill (Desktop only) */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:flex items-center gap-1.5 absolute top-0 left-0 px-3.5 py-2 rounded-full bg-[#ff5b00] text-white text-[11px] font-mono uppercase tracking-wider font-semibold shadow-xl transition-opacity duration-200"
              style={{
                opacity: cursor.active ? 1 : 0,
                transform: `translate3d(${(cursor.x - 58).toFixed(1)}px, ${(cursor.y - 18).toFixed(1)}px, 0)`,
              }}
            >
              <span>{isFa ? 'مشاهده' : 'VIEW CASE'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          {/* Minimal Bottom Caption Bar */}
          <div
            dir={isFa ? 'rtl' : 'ltr'}
            className={`mt-3 px-1 flex items-center justify-between gap-3 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] text-white/65 ${
              isFa ? 'fa-text' : ''
            }`}
          >
            <span dir="ltr">
              {String(screenIdx + 1).padStart(2, '0')} /{' '}
              {String(project.screens.length).padStart(2, '0')} &middot;{' '}
              {isFa ? screen.fa : screen.en}
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function SelectedWorkShowcase() {
  const { isFa } = useLanguage()
  const reduce = useReducedMotion()
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px)', () => {
        const cards = gsap.utils.toArray('.js-work-card')
        cards.forEach((card, idx) => {
          if (idx === cards.length - 1) return
          const nextCard = cards[idx + 1]
          gsap.fromTo(
            card,
            { scale: 1, opacity: 1 },
            {
              scale: 0.95,
              opacity: 0.88,
              ease: 'none',
              scrollTrigger: {
                trigger: nextCard,
                start: 'top 85%',
                end: 'top 25%',
                scrub: 0.4,
              },
            }
          )
        })
      })

      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  return (
    <section
      ref={sectionRef}
      id="work"
      className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-24 md:py-28"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 sm:pb-8 mb-8 sm:mb-12 border-b border-[#e2e0da]">
        <div>
          <div
            dir={isFa ? 'rtl' : 'ltr'}
            className={`flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] mb-3 text-[#66645e] ${
              isFa ? 'fa-text' : ''
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#ff5b00] shrink-0" aria-hidden="true" />
            <span>{isFa ? '۰۲ / پروژه‌های منتخب' : '02 / SELECTED WORK'}</span>
          </div>

          <h2
            dir={isFa ? 'rtl' : 'ltr'}
            className={`editorial-h2 text-3xl sm:text-5xl lg:text-[3.75rem] ${
              isFa ? 'fa-text text-3xl sm:text-5xl leading-[1.2]' : ''
            }`}
          >
            {isFa ? (
              <>
                نمونه‌کارهای <span>برگزیده.</span>
              </>
            ) : (
              <>
                FEATURED <span>PROJECTS.</span>
              </>
            )}
          </h2>
        </div>

        <Link
          href="/works"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0d0d0d] hover:text-[#ff5b00] transition-colors whitespace-nowrap self-start sm:self-end"
        >
          <span className={isFa ? 'fa-text' : ''}>
            {isFa
              ? `همهٔ پروژه‌ها (${String(PROJECTS.length).padStart(2, '0').replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d])})`
              : `View All Work (${String(PROJECTS.length).padStart(2, '0')})`}
          </span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Stacking Deck */}
      <div className="space-y-8 lg:space-y-12">
        {FEATURED_WORK.map((project, idx) => (
          <WorkCard
            key={project.slug}
            project={project}
            cardIdx={idx}
            isFa={isFa}
            reduce={reduce}
          />
        ))}
      </div>
    </section>
  )
}
