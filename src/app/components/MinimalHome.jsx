'use client'

import React, { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  ArrowDown,
  Compass,
  Code2,
  Layers,
  Rocket,
  Asterisk,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { PROJECTS } from '../../data/projects'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  {
    num: '001',
    slug: 'bayt-mousavi',
    images: [
      '/images/projects/bayt-current.webp',
      '/images/projects/bayt-arabic.webp',
    ],
    enTitle: 'WEBSITES & LANDING PAGES',
    faTitle: 'وب‌سایت‌های اختصاصی و لندینگ',
    enDesc:
      'Fast, responsive bilingual websites with sharp typography and full Persian RTL / English LTR support.',
    faDesc:
      'طراحی وب‌سایت‌های سریع، واکنش‌گرا و دوزبانه با تایپوگرافی دقیق و پشتیبانی کامل از فارسی و انگلیسی.',
    tags: [
      ['Next.js App Router', 'Next.js'],
      ['Bilingual RTL / LTR', 'دوزبانه و راست‌چین'],
      ['Technical SEO', 'سئوی فنی'],
      ['Mobile-First UI', 'ریسپانسیو موبایل'],
    ],
  },
  {
    num: '002',
    slug: 'gpm-studio',
    images: [
      '/images/projects/gpm-latest.jpg',
      '/images/projects/gpm-collections.webp',
      '/images/projects/gpm-feature.webp',
    ],
    enTitle: 'ONLINE STORES & E-COMMERCE',
    faTitle: 'فروشگاه‌های اینترنتی اختصاصی',
    enDesc:
      'Custom e-commerce storefronts built for conversion — product galleries, cart flows, and admin panels.',
    faDesc:
      'فروشگاه‌های آنلاین سریع و اختصاصی با گالری محصولات، سبد خرید و پنل مدیریت سفارش‌ها.',
    tags: [
      ['Custom Storefront', 'فروشگاه اختصاصی'],
      ['Cart & Checkout', 'سبد خرید و تسویه'],
      ['Admin Dashboard', 'پنل مدیریت'],
      ['Fast Image Loading', 'سرعت لود بالا'],
    ],
  },
  {
    num: '003',
    slug: 'nextjs-usermanagement',
    images: ['/images/projects/usermanagement.webp'],
    enTitle: 'WEB APPS & AI INTEGRATIONS',
    faTitle: 'وب‌اپلیکیشن و هوش مصنوعی',
    enDesc:
      'Dashboards connected to PostgreSQL and REST APIs, plus AI-powered search and support tools.',
    faDesc:
      'ساخت داشبوردهای متصل به دیتابیس PostgreSQL و API، به همراه ابزارهای هوشمند جست‌وجو و پشتیبانی.',
    tags: [
      ['React & TypeScript', 'React و TypeScript'],
      ['PostgreSQL & APIs', 'دیتابیس و API'],
      ['AI Workflows', 'ابزارهای هوش مصنوعی'],
      ['GSAP Motion', 'انیمیشن‌های GSAP'],
    ],
  },
]

const PROCESS_STEPS = [
  {
    icon: Compass,
    enTitle: 'DISCOVERY',
    faTitle: 'شناخت نیاز',
    enDesc:
      'Define who the website serves, key goals, and the clearest path for visitors to convert.',
    faDesc:
      'بررسی مخاطب، هدف سایت و مهم‌ترین کاری که بازدیدکننده باید در همان نگاه اول انجام دهد.',
  },
  {
    icon: Layers,
    enTitle: 'PLANNING',
    faTitle: 'طراحی ساختار',
    enDesc:
      'Map out the pages, mobile layout, visual direction, and transparent timeline & quote.',
    faDesc:
      'مشخص کردن صفحات اصلی، چیدمان موبایل، سبک بصری و اعلام زمان‌بندی و هزینهٔ شفاف.',
  },
  {
    icon: Code2,
    enTitle: 'DEVELOPMENT',
    faTitle: 'کدنویسی و توسعه',
    enDesc:
      'Build the interface in Next.js, connect databases & APIs, and tune smooth animations.',
    faDesc:
      'پیاده‌سازی رابط کاربری با Next.js، اتصال داده‌ها و تنظیم انیمیشن‌ها و تعامل‌های نرم.',
  },
  {
    icon: Rocket,
    enTitle: 'LAUNCH',
    faTitle: 'انتشار و پشتیبانی',
    enDesc:
      'Test across devices, deploy on your domain, set up SEO, and review handover together.',
    faDesc:
      'تست کامل روی نمایشگرهای مختلف، انتشار روی دامنهٔ شما و تحویل همراه با پشتیبانی.',
  },
]

const PLANS = {
  project: {
    enBadge: 'ONE-TIME PROJECT',
    faBadge: 'پروژهٔ اختصاصی',
    enTitle: 'CUSTOM WEBSITE OR STORE',
    faTitle: 'سایت یا فروشگاه اختصاصی',
    enDelivery: '2–4 Weeks',
    faDelivery: '۲ تا ۴ هفته',
    enRevisions: 'Iterative Milestones',
    faRevisions: 'بازبینی مرحله‌ای',
    enStack: 'Next.js · Source Code',
    faStack: 'Next.js · تحویل سورس‌کد',
    enPrice: 'Custom Quote',
    faPrice: 'برآورد شفاف',
    enSub: 'Tailored to your scope & features',
    faSub: 'متناسب با امکانات و نیاز کسب‌وکار',
    enItems: [
      'Custom responsive design (Desktop & Mobile)',
      'Bilingual Persian RTL & English LTR support',
      'Product catalog, cart flow or custom dashboard',
      'Technical SEO & Core Web Vitals optimization',
      'Full deployment & handover walkthrough',
    ],
    faItems: [
      'طراحی اختصاصی و کاملاً ریسپانسیو (موبایل و دسکتاپ)',
      'پشتیبانی کامل از فارسی (راست‌چین) و انگلیسی',
      'فروشگاه اینترنتی، سبد خرید یا داشبورد اختصاصی',
      'سئوی فنی و بهینه‌سازی سرعت لود صفحات',
      'استقرار روی دامنه و آموزش کامل مدیریت سایت',
    ],
  },
  retainer: {
    enBadge: 'ONGOING SUPPORT',
    faBadge: 'پشتیبانی و توسعه',
    enTitle: 'DEDICATED ENGINEERING CARE',
    faTitle: 'پشتیبانی و توسعهٔ مستمر',
    enDelivery: 'Priority SLA',
    faDelivery: 'پاسخ‌گویی سریع',
    enRevisions: 'Continuous',
    faRevisions: 'توسعهٔ مداوم',
    enStack: 'AI · APIs · Perf',
    faStack: 'هوش مصنوعی · API · سرعت',
    enPrice: 'Monthly Plan',
    faPrice: 'قرارداد ماهانه',
    enSub: 'For growing stores & live products',
    faSub: 'مناسب فروشگاه‌ها و محصولات در حال رشد',
    enItems: [
      'New landing pages, features & seasonal drops',
      'AI search, chat support & workflow integrations',
      'Database tuning, backups & uptime monitoring',
      'Ongoing UI polish & conversion improvements',
      'Direct priority channel for your team',
    ],
    faItems: [
      'افزودن صفحات جدید، امکانات و کمپین‌های فصلی',
      'اتصال ابزارهای هوش مصنوعی، جست‌وجو و پشتیبانی',
      'بهینه‌سازی دیتابیس، بکاپ و پایش پایداری سایت',
      'بهبود مداوم رابط کاربری و نرخ تبدیل مشتری',
      'ارتباط مستقیم و اولویت‌دار برای تیم شما',
    ],
  },
}

const FAQS = [
  {
    enQ: 'What do you need to quote a project?',
    faQ: 'برای برآورد هزینه چه اطلاعاتی لازم است؟',
    enA: 'Tell me who will use the site, what they should be able to do, and your target timeline. A brief outline is enough to start.',
    faA: 'بگویید مخاطب سایت کیست، چه کارهایی باید بتواند انجام دهد و چه زمانی به سایت نیاز دارید. برای شروع یک توضیح کوتاه کافی است.',
  },
  {
    enQ: 'Why custom Next.js instead of a generic template?',
    faQ: 'مزیت سایت اختصاصی Next.js نسبت به قالب‌های آماده چیست؟',
    enA: 'Custom Next.js sites load significantly faster, avoid bloated plugins, offer stronger security, and give complete freedom for bespoke design and dashboards.',
    faA: 'سایت اختصاصی Next.js سرعت لود بسیار بالاتری دارد، وابسته به افزونه‌های سنگین نیست، امنیت بالاتری دارد و برای طراحی اختصاصی و داشبوردها دست شما را کاملاً باز می‌گذارد.',
  },
  {
    enQ: 'Can you work on an existing site?',
    faQ: 'روی سایت فعلی من هم کار می‌کنید؟',
    enA: 'Yes. Send a public link and describe where customers get stuck. I will review that flow before recommending improvements.',
    faA: 'بله. لینک سایت و توضیحی دربارهٔ بخش‌هایی که نیاز به بهبود دارد بفرستید تا قبل از پیشنهاد تغییر، آن را بررسی کنم.',
  },
  {
    enQ: 'What happens at handover and after launch?',
    faQ: 'در زمان تحویل و پس از انتشار چه اتفاقی می‌افتد؟',
    enA: 'We walk through the live site, how to manage content, and deployment. Ongoing support and feature updates can be arranged as needed.',
    faA: 'با هم سایت منتشرشده و روش مدیریت بخش‌ها را مرور می‌کنیم. پشتیبانی مستمر و افزودن امکانات جدید هم در ادامه قابل انجام است.',
  },
]

function Eyebrow({ label, isFa }) {
  return (
    <div
      dir={isFa ? 'rtl' : 'ltr'}
      className={`flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#767676] mb-3 ${
        isFa ? 'fa-text' : ''
      }`}
    >
      <span className="w-2 h-2 rounded-full bg-[#ff5b00] shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}

function RevealHeading({ children, className = '', dir = 'ltr' }) {
  const reduce = useReducedMotion()
  if (reduce) {
    return (
      <h2 dir={dir} className={className}>
        {children}
      </h2>
    )
  }
  return (
    <motion.h2
      dir={dir}
      initial={{ opacity: 0.25, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.h2>
  )
}

function ServiceRow({ srv, isFa }) {
  const [imgIdx, setImgIdx] = useState(0)
  const currentSrc = srv.images[imgIdx] || srv.images[0]

  return (
    <div className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Number */}
      <div className="lg:col-span-2 flex items-center gap-2 text-xs font-mono text-[#767676]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#ff5b00]" aria-hidden="true" />
        <span>{srv.num}</span>
      </div>

      {/* Center: Title + Description + Clean Borderless Tags */}
      <div
        dir={isFa ? 'rtl' : 'ltr'}
        className={`lg:col-span-5 space-y-4 ${isFa ? 'fa-text' : ''}`}
      >
        <h3 className="font-syne font-bold text-2xl sm:text-3xl tracking-tight text-[#111111]">
          {isFa ? srv.faTitle : srv.enTitle}
        </h3>
        <p className="text-sm sm:text-base text-[#767676] leading-relaxed">
          {isFa ? srv.faDesc : srv.enDesc}
        </p>
        <div className="flex flex-wrap gap-2 pt-2">
          {srv.tags.map(([enTag, faTag]) => (
            <span
              key={enTag}
              className="px-3 py-1.5 bg-[#eeeeec] text-xs font-medium text-[#111111]"
            >
              {isFa ? faTag : enTag}
            </span>
          ))}
        </div>
      </div>

      {/* Right: Clean Borderless 16:10 Project Preview with Pagination Dots */}
      <div className="lg:col-span-5">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#efeeec] group">
          <Link href={`/works/${srv.slug}`} className="block w-full h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSrc}
                initial={{ opacity: 0.45 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.45 }}
                transition={{ duration: 0.25 }}
                className="relative w-full h-full"
              >
                <Image
                  src={currentSrc}
                  fill
                  sizes="(max-width: 1024px) 92vw, 38vw"
                  alt={isFa ? srv.faTitle : srv.enTitle}
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </motion.div>
            </AnimatePresence>
          </Link>

          {srv.images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 bg-white/95 px-2.5 py-1.5 shadow-sm">
              {srv.images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  aria-label={`Preview ${i + 1}`}
                  aria-pressed={i === imgIdx}
                  onClick={() => setImgIdx(i)}
                  className={`h-2 transition-all cursor-pointer ${
                    i === imgIdx ? 'w-5 bg-[#ff5b00]' : 'w-2 bg-[#cccccc] hover:bg-[#111111]'
                  }`}
                />
              ))}
            </div>
          )}

          <Link
            href={`/works/${srv.slug}`}
            aria-label={isFa ? srv.faTitle : srv.enTitle}
            className="absolute bottom-3 right-3 z-10 w-9 h-9 bg-white text-[#111111] flex items-center justify-center hover:bg-[#ff5b00] hover:text-white transition-colors"
          >
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function MinimalHome() {
  const { isFa } = useLanguage()
  const reduce = useReducedMotion()
  const containerRef = useRef(null)
  const [planMode, setPlanMode] = useState('project')
  const activePlan = PLANS[planMode]

  const bySlug = (slug) => PROJECTS.find((p) => p.slug === slug)
  const userManagement = bySlug('nextjs-usermanagement')
  const kazhro = bySlug('kazhro')
  const secondaryProjects = [userManagement, kazhro].filter(Boolean)

  // Awwwards-grade GSAP ScrollTrigger Choreography
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      // 1. Hero scrubbed depth parallax (never touches opacity!)
      const heroTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.js-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      })
      heroTl
        .to('.js-hero-ghost', { xPercent: -6, y: 24, ease: 'none' }, 0)
        .to('.js-hero-portrait', { y: 44, ease: 'none' }, 0)
        .to('.js-hero-float-card', { y: -48, ease: 'none' }, 0)

      // 2. Editorial curtain clip-path reveals for magazine project images
      gsap.utils.toArray('.js-curtain').forEach((el) => {
        const img = el.querySelector('.js-curtain-img')
        gsap.fromTo(
          el,
          { clipPath: 'inset(10% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          }
        )
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.08 },
            {
              scale: 1,
              duration: 0.95,
              ease: 'power3.out',
              scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            }
          )
        }
      })

      // 3. Scrubbed / drawn horizontal section divider hairlines
      gsap.utils.toArray('.js-rule').forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: 'left center',
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: { trigger: rule, start: 'top 92%', once: true },
          }
        )
      })

      // 4. Staggered black process monoliths entrance + desktop scrub depth
      const processCards = gsap.utils.toArray('.js-process-card')
      if (processCards.length > 0) {
        gsap.fromTo(
          processCards,
          { y: 42 },
          {
            y: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: '.js-process-grid', start: 'top 86%', once: true },
          }
        )

        const mm = gsap.matchMedia()
        mm.add('(min-width: 1024px)', () => {
          const altCards = processCards.filter((_, i) => i % 2 === 1)
          gsap.to(altCards, {
            y: -20,
            ease: 'none',
            scrollTrigger: {
              trigger: '.js-process-grid',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          })
        })
      }
    },
    { scope: containerRef }
  )

  return (
    <div ref={containerRef}>
      {/* =====================================================================
          01 / SEAMLESS #ff5b00 ORANGE HERO (Scrubbed Depth Parallax)
          ===================================================================== */}
      <section className="js-hero relative overflow-hidden bg-[#ff5b00] text-white min-h-[82svh] md:min-h-[calc(100vh-4rem)] flex flex-col justify-between">
        {/* Giant faint ghosted background wordmark */}
        <div
          aria-hidden="true"
          className="js-hero-ghost pointer-events-none select-none absolute inset-x-0 top-2 sm:top-4 flex justify-center overflow-hidden z-0"
        >
          <span className="font-syne font-black uppercase tracking-tighter text-[22vw] leading-[0.82] text-white/[0.08] whitespace-nowrap">
            ELYAS
          </span>
        </div>

        {/* Dramatic Full-Height Studio Portrait — grounded flush at bottom on mobile & desktop */}
        <div className="js-hero-portrait hero-portrait-enter pointer-events-none absolute inset-x-0 bottom-0 flex justify-center items-end z-10">
          <Image
            src="/images/elyas-studio.png"
            width={1254}
            height={1254}
            priority
            sizes="(max-width: 768px) 100vw, 60vw"
            alt={isFa ? 'الیاس فرقانی' : 'Elyas Forghani'}
            className="w-[88vw] max-w-[380px] h-auto md:w-auto md:max-w-none md:h-[90vh] object-contain object-bottom"
          />
        </div>

        {/* Continuous 4x3 white architectural grid */}
        <div
          aria-hidden="true"
          className="hero-grid-overlay pointer-events-none absolute inset-0 z-15"
        />

        {/* Mobile bottom gradient scrim for legible white text over portrait */}
        <div
          aria-hidden="true"
          className="md:hidden pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#ff5b00]/90 via-[#ff5b00]/35 to-transparent z-[15]"
        />

        {/* Foreground Content Grid */}
        <div className="relative z-20 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-8 pb-6 md:py-12 flex-1 flex flex-col justify-between gap-6">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-2 md:pt-14">
            <p
              dir={isFa ? 'rtl' : 'ltr'}
              className={`max-w-[270px] text-xs sm:text-sm font-medium uppercase leading-relaxed tracking-wide text-white drop-shadow-sm ${
                isFa ? 'fa-text text-sm sm:text-base' : ''
              }`}
            >
              {isFa
                ? 'توسعه‌دهندهٔ فول‌استک و متخصص هوش مصنوعی؛ طراحی سایت دوزبانه، فروشگاه و وب‌اپلیکیشن.'
                : 'I BUILD BILINGUAL WEBSITES, ONLINE STORES & AI-POWERED WEB APPS.'}
            </p>

            {/* Right Floating White Featured Card (Newest GPM Studio shot) */}
            <Link
              href="/works/gpm-studio"
              className="js-hero-float-card hidden md:block crosshair-card w-56 lg:w-64 bg-white text-[#111111] p-2.5 shadow-2xl hover:-translate-y-1.5 transition-transform duration-300"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#110a1a]">
                <Image
                  src="/images/projects/gpm-latest.jpg"
                  fill
                  sizes="260px"
                  alt="GPM Studio"
                  className="object-cover"
                />
              </div>
              <div className="pt-2.5 pb-0.5 flex items-center justify-between text-[11px] font-mono">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#111111]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff5b00]" aria-hidden="true" />
                  GPM STUDIO
                </span>
                <span className="text-[#767676]">/E-Commerce</span>
              </div>
            </Link>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div dir={isFa ? 'rtl' : 'ltr'} className={isFa ? 'fa-text' : ''}>
              <span dir="ltr" className="inline-block text-xs font-mono text-white/90 mb-1">
                &copy;2026
              </span>
              <h1
                className={`font-syne font-black uppercase tracking-[-0.04em] leading-[0.84] text-white ${
                  isFa
                    ? 'fa-text text-[clamp(3.8rem,9.5vw,8.5rem)] leading-[0.95]'
                    : 'text-[clamp(4.2rem,11.5vw,11rem)]'
                }`}
              >
                {isFa ? 'الیاس' : 'ELYAS'}
              </h1>
            </div>

            <a
              href="#contact"
              dir={isFa ? 'rtl' : 'ltr'}
              className={`group flex items-center justify-between gap-4 bg-[#0e0e0e] text-white p-2.5 pr-3.5 shadow-2xl border border-white/10 hover:border-white/40 transition-colors w-full sm:w-auto sm:max-w-sm ${
                isFa ? 'fa-text' : ''
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-12 h-12 shrink-0 overflow-hidden bg-[#1c1c1c]">
                  <Image
                    src="/images/me.jpg"
                    fill
                    sizes="48px"
                    alt={isFa ? 'الیاس فرقانی' : 'Elyas Forghani'}
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-white/60">
                    {isFa ? 'شروع همکاری' : "Let's Talk"}
                  </span>
                  <span className="block text-sm font-semibold text-white truncate">
                    {isFa ? 'الیاس فرقانی' : 'Elyas Forghani'}
                  </span>
                  <span className="block text-[11px] text-white/70 truncate">
                    {isFa ? 'فول‌استک و هوش مصنوعی' : 'Full-Stack & AI'}
                  </span>
                </div>
              </div>
              <span className="w-8 h-8 bg-white text-[#0e0e0e] flex items-center justify-center shrink-0 group-hover:bg-[#ff5b00] group-hover:text-white transition-colors">
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          02 / IMPACT / ABOUT BAND
          ===================================================================== */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7">
            <Eyebrow
              label={isFa ? 'تجربه‌های دیجیتال دقیق' : 'BETTER DIGITAL EXPERIENCES'}
              isFa={isFa}
            />
            <RevealHeading
              dir={isFa ? 'rtl' : 'ltr'}
              className={`editorial-h2 text-[1.85rem] sm:text-5xl lg:text-[3.75rem] ${
                isFa ? 'fa-text text-3xl sm:text-5xl leading-[1.2]' : ''
              }`}
            >
              {isFa ? (
                <>
                  تأثیر من از طریق <span>مهندسی تمیز</span>
                </>
              ) : (
                <>
                  MY IMPACT THROUGH <span>CLEAN ENGINEERING</span>
                </>
              )}
            </RevealHeading>
          </div>

          <div className="lg:col-span-5 flex items-center justify-between lg:justify-end gap-8">
            <motion.div
              aria-hidden="true"
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
              className="hidden sm:flex items-center justify-center text-[#d4d4d2]"
            >
              <Asterisk className="w-16 h-16 stroke-[1.25]" />
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mt-14">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] max-w-sm overflow-hidden bg-[#efeeec]">
              <Image
                src="/images/elyas-stand.jpg"
                fill
                sizes="(max-width: 1024px) 90vw, 35vw"
                alt={isFa ? 'الیاس فرقانی در حال کار' : 'Elyas Forghani'}
                className="object-cover"
              />
            </div>
          </div>

          <div
            dir={isFa ? 'rtl' : 'ltr'}
            className={`lg:col-span-7 space-y-10 ${isFa ? 'fa-text' : ''}`}
          >
            <div className="space-y-4">
              <p className="text-base sm:text-xl text-[#111111] font-medium leading-relaxed max-w-2xl">
                {isFa
                  ? 'از جست‌وجوی یک اقامتگاه تا انتخاب یک کارت کلکسیونی، رابط‌هایی می‌سازم که قدم بعدی کاربر را کاملاً واضح و ساده کند.'
                  : 'From finding a place to stay to picking a collectible card, I build interfaces that make the user’s next step clear and effortless.'}
              </p>
              <a
                download
                href={isFa ? '/elyas-forghani-fa.pdf' : '/elyas-forghani-en.pdf'}
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#111111] border-b border-[#111111] pb-1 hover:text-[#ff5b00] hover:border-[#ff5b00] transition-colors"
              >
                <span>{isFa ? 'دانلود رزومه (PDF)' : 'Download Résumé (PDF)'}</span>
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#e5e5e3]">
              <div>
                <span className="block font-syne font-extrabold text-5xl sm:text-6xl text-[#111111]" dir="ltr">
                  100%
                </span>
                <p className="mt-2 text-xs font-mono uppercase tracking-wider text-[#767676]">
                  {isFa ? 'کدنویسی اختصاصی و بدون قالب' : 'Custom Next.js Code'}
                </p>
              </div>
              <div>
                <span className="block font-syne font-extrabold text-4xl sm:text-5xl whitespace-nowrap text-[#111111]">
                  EN / FA
                </span>
                <p className="mt-2 text-xs font-mono uppercase tracking-wider text-[#767676]">
                  {isFa ? 'تخصص در سایت‌های دوزبانه و RTL' : 'Bilingual RTL & LTR Architecture'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="js-rule max-w-7xl mx-auto h-px bg-[#e5e5e3]" aria-hidden="true" />

      {/* =====================================================================
          03 / NUMBERED SERVICES
          ===================================================================== */}
      <section id="services" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20 md:py-28">
        <Eyebrow label={isFa ? 'خدمات من' : 'OUR SERVICES'} isFa={isFa} />
        <RevealHeading
          dir={isFa ? 'rtl' : 'ltr'}
          className={`editorial-h2 text-[1.85rem] sm:text-5xl lg:text-[4rem] max-w-4xl mb-14 ${
            isFa ? 'fa-text text-3xl sm:text-5xl leading-[1.2]' : ''
          }`}
        >
          {isFa ? (
            <>
              خدمات قدرتمند <span>برای برند شما</span>
            </>
          ) : (
            <>
              POWERFUL SERVICES <span>FOR YOUR BRAND</span>
            </>
          )}
        </RevealHeading>

        <div className="divide-y divide-[#e5e5e3] border-t border-b border-[#e5e5e3]">
          {SERVICES.map((srv) => (
            <ServiceRow key={srv.num} srv={srv} isFa={isFa} />
          ))}
        </div>
      </section>

      <div className="js-rule max-w-7xl mx-auto h-px bg-[#e5e5e3]" aria-hidden="true" />

      {/* =====================================================================
          04 / EDITORIAL MAGAZINE PROJECTS SPREAD (Curtain Reveals)
          ===================================================================== */}
      <section id="work" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20 md:py-28">
        <Eyebrow label={isFa ? 'نمونه‌کارها' : 'PORTFOLIO'} isFa={isFa} />
        <RevealHeading
          dir={isFa ? 'rtl' : 'ltr'}
          className={`editorial-h2 text-3xl sm:text-5xl lg:text-[4rem] mb-14 ${
            isFa ? 'fa-text text-3xl sm:text-5xl leading-[1.2]' : ''
          }`}
        >
          {isFa ? (
            <>
              پروژه‌های <span>منتخب.</span>
            </>
          ) : (
            <>
              SELECTED <span>PROJECTS.</span>
            </>
          )}
        </RevealHeading>

        {/* SPREAD 1: GPM Studio — 3-Up Horizontal Photo Strip (newest hero first) */}
        <article className="pb-16 mb-16 border-b border-[#e5e5e3]">
          <Link href="/works/gpm-studio" className="group block">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {[
                '/images/projects/gpm-latest.jpg',
                '/images/projects/gpm-collections.webp',
                '/images/projects/gpm-feature.webp',
              ].map((src, idx) => (
                <div
                  key={src}
                  className="js-curtain relative aspect-[16/10] w-full overflow-hidden bg-[#110a1a]"
                >
                  <Image
                    src={src}
                    fill
                    sizes="(max-width: 768px) 92vw, 31vw"
                    alt={`GPM Studio view ${idx + 1}`}
                    className="js-curtain-img object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              ))}
            </div>

            <div
              dir={isFa ? 'rtl' : 'ltr'}
              className={`grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline ${isFa ? 'fa-text' : ''}`}
            >
              <div className="md:col-span-4">
                <h3 className="font-syne font-bold text-xl sm:text-2xl text-[#111111] group-hover:text-[#ff5b00] transition-colors">
                  {isFa ? 'فروشگاه اینترنتی GPM Studio' : 'GPM Studio'}
                </h3>
                <span className="text-xs font-mono text-[#767676]">
                  {isFa ? 'فروشگاه آنلاین · Next.js' : 'E-Commerce · gpm-studio.com'}
                </span>
              </div>
              <p className="md:col-span-6 text-sm text-[#555555] leading-relaxed">
                {isFa
                  ? 'فروشگاه اینترنتی فارسی برای کارت‌های کلکسیونی، پوستر گیمینگ و دکور اتاق با گالری محصولات و سبد خرید.'
                  : 'A live Persian e-commerce storefront for collectible trading cards, gaming posters, and room decor with collections and cart flow.'}
              </p>
              <div className="md:col-span-2 md:text-right">
                <span className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-[#111111] group-hover:text-[#ff5b00]">
                  {isFa ? 'بررسی پروژه' : 'Case study'}
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </Link>
        </article>

        {/* SPREAD 2: Bayt Mousavi — Asymmetric Curved-Corner Spread */}
        <article className="pb-16 mb-16 border-b border-[#e5e5e3]">
          <Link href="/works/bayt-mousavi" className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="js-curtain relative aspect-[16/10] w-full overflow-hidden bg-[#efeeec] rounded-br-[64px]">
                <Image
                  src="/images/projects/bayt-current.webp"
                  fill
                  sizes="(max-width: 1024px) 92vw, 55vw"
                  alt="Bayt Mousavi"
                  className="js-curtain-img object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="js-curtain relative aspect-[16/9] w-full overflow-hidden bg-[#efeeec] rounded-tl-[48px]">
                <Image
                  src="/images/projects/bayt-arabic.webp"
                  fill
                  sizes="(max-width: 1024px) 92vw, 38vw"
                  alt="Bayt Mousavi Arabic"
                  className="js-curtain-img object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div dir={isFa ? 'rtl' : 'ltr'} className={isFa ? 'fa-text' : ''}>
                <h3 className="font-syne font-bold text-xl sm:text-2xl text-[#111111] group-hover:text-[#ff5b00] transition-colors">
                  {isFa ? 'بیت موسوی' : 'Bayt Mousavi'}
                </h3>
                <span className="block text-xs font-mono text-[#767676] mb-2">
                  {isFa ? 'وب‌سایت چندزبانه · فارسی و عربی' : 'Multilingual Website · Persian & Arabic'}
                </span>
                <p className="text-sm text-[#555555] leading-relaxed mb-3">
                  {isFa
                    ? 'وب‌سایتی چندزبانه برای معرفی اقامتگاه‌های مبله در تهران با ناوبری یکپارچه و تجربهٔ روان در دو زبان.'
                    : 'A multilingual website presenting furnished accommodation in Tehran with localized Persian and Arabic experiences.'}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-[#111111] group-hover:text-[#ff5b00]">
                  {isFa ? 'بررسی پروژه' : 'Case study'}
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </Link>
        </article>

        {/* SPREAD 3: Remaining Projects Grid + Framed Stat Box */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-14">
          {secondaryProjects.map((p) => {
            const isComingSoon = p.slug === 'kazhro'
            return (
              <Link key={p.slug} href={`/works/${p.slug}`} className="group block">
                <div className="js-curtain relative aspect-[16/10] w-full overflow-hidden bg-[#efeeec]">
                  <Image
                    src={p.imageSrc}
                    fill
                    sizes="(max-width: 768px) 92vw, 45vw"
                    alt={isFa ? p.faTitle || p.title : p.title}
                    className={`js-curtain-img object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] ${
                      isComingSoon ? 'blur-md scale-105' : ''
                    }`}
                  />
                  {isComingSoon && (
                    <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1.5 bg-white text-[#111111] text-xs font-mono uppercase tracking-wider">
                      {isFa ? 'به‌زودی' : 'Coming soon'}
                    </span>
                  )}
                </div>

                <div
                  dir={isFa ? 'rtl' : 'ltr'}
                  className={`mt-4 flex items-baseline justify-between gap-4 ${isFa ? 'fa-text' : ''}`}
                >
                  <div>
                    <h3 className="font-syne font-bold text-lg text-[#111111] group-hover:text-[#ff5b00] transition-colors">
                      {isFa ? p.faTitle || p.title : p.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#767676] line-clamp-2">
                      {isFa ? p.faShortDesc || p.shortDesc : p.shortDesc}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#767676] group-hover:text-[#ff5b00] shrink-0" aria-hidden="true" />
                </div>
              </Link>
            )
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-4">
          <Link href="/works" className="btn-accent">
            <span className={isFa ? 'fa-text' : ''}>{isFa ? 'همهٔ پروژه‌ها' : 'ALL PROJECTS'}</span>
            <span className="btn-accent-sq">
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </Link>

          <div
            dir={isFa ? 'rtl' : 'ltr'}
            className={`inline-flex items-center gap-4 px-5 py-3 border border-[#111111] bg-white ${
              isFa ? 'fa-text' : ''
            }`}
          >
            <span className="font-syne font-extrabold text-3xl text-[#111111]" dir="ltr">
              &lt; 24h
            </span>
            <span className="h-8 w-px bg-[#e5e5e3]" aria-hidden="true" />
            <span className="text-xs font-mono uppercase tracking-wider text-[#111111] leading-tight">
              {isFa ? (
                <>
                  پاسخ‌گویی زیر ۲۴ ساعت <br /> و بررسی رایگان
                </>
              ) : (
                <>
                  DIRECT RESPONSE <br /> &amp; SCOPE REVIEW
                </>
              )}
            </span>
          </div>
        </div>
      </section>

      <div className="js-rule max-w-7xl mx-auto h-px bg-[#e5e5e3]" aria-hidden="true" />

      {/* =====================================================================
          05 / PROCESS: 4 SCULPTURAL STAGGERED BLACK MONOLITHS (GSAP Scrub)
          ===================================================================== */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20 md:py-28">
        <Eyebrow label={isFa ? 'روند انجام پروژه' : 'MY WORK PROCESS'} isFa={isFa} />
        <RevealHeading
          dir={isFa ? 'rtl' : 'ltr'}
          className={`editorial-h2 text-[1.85rem] sm:text-5xl lg:text-[3.85rem] max-w-4xl mb-14 ${
            isFa ? 'fa-text text-3xl sm:text-5xl leading-[1.2]' : ''
          }`}
        >
          {isFa ? (
            <>
              فرآیند کاری <span>که نتیجه می‌دهد</span>
            </>
          ) : (
            <>
              DEVELOPMENT PROCESS <span>THAT WORKS</span>
            </>
          )}
        </RevealHeading>

        <div className="js-process-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
          {PROCESS_STEPS.map((st, idx) => {
            const Icon = st.icon
            const staggered = idx % 2 === 1 ? 'lg:mt-12' : ''
            return (
              <div
                key={st.enTitle}
                dir={isFa ? 'rtl' : 'ltr'}
                className={`js-process-card bg-[#0d0d0d] text-white p-7 sm:p-8 min-h-[210px] sm:min-h-[260px] lg:min-h-[330px] flex flex-col justify-between ${staggered} ${
                  isFa ? 'fa-text' : ''
                }`}
              >
                <div>
                  <div className="w-10 h-10 flex items-center justify-center text-[#ff5b00] mb-6 lg:mb-12">
                    <Icon className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="font-syne font-bold text-xl uppercase tracking-tight text-white">
                    {isFa ? st.faTitle : st.enTitle}
                  </h3>
                </div>
                <p className="mt-6 text-xs sm:text-sm text-white/70 leading-relaxed">
                  {isFa ? st.faDesc : st.enDesc}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      <div className="js-rule max-w-7xl mx-auto h-px bg-[#e5e5e3]" aria-hidden="true" />

      {/* =====================================================================
          06 / SIMPLE PLANS FOR EVERY NEED
          ===================================================================== */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <Eyebrow label={isFa ? 'مدل همکاری' : 'ENGAGEMENT'} isFa={isFa} />
            <RevealHeading
              dir={isFa ? 'rtl' : 'ltr'}
              className={`editorial-h2 text-[1.85rem] sm:text-5xl lg:text-[3.85rem] ${
                isFa ? 'fa-text text-3xl sm:text-5xl leading-[1.2]' : ''
              }`}
            >
              {isFa ? (
                <>
                  مسیرهای شفاف <span>برای هر نیاز</span>
                </>
              ) : (
                <>
                  SIMPLE PLANS <span>FOR EVERY NEED</span>
                </>
              )}
            </RevealHeading>
          </div>

          <div
            role="group"
            aria-label={isFa ? 'انتخاب مدل همکاری' : 'Select plan type'}
            className="inline-flex border border-[#e5e5e3] bg-white p-1 self-start w-full sm:w-auto"
          >
            <button
              type="button"
              aria-pressed={planMode === 'project'}
              onClick={() => setPlanMode('project')}
              className={`flex-1 sm:flex-none px-4 py-2 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                planMode === 'project'
                  ? 'bg-[#0d0d0d] text-white'
                  : 'text-[#767676] hover:text-[#111111]'
              } ${isFa ? 'fa-text' : ''}`}
            >
              {isFa ? 'پروژه‌ای' : 'PROJECT BASED'}
            </button>
            <button
              type="button"
              aria-pressed={planMode === 'retainer'}
              onClick={() => setPlanMode('retainer')}
              className={`flex-1 sm:flex-none px-4 py-2 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                planMode === 'retainer'
                  ? 'bg-[#0d0d0d] text-white'
                  : 'text-[#767676] hover:text-[#111111]'
              } ${isFa ? 'fa-text' : ''}`}
            >
              {isFa ? 'پشتیبانی مستمر' : 'ONGOING SUPPORT'}
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={planMode}
            initial={reduce ? false : { opacity: 0.3, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0.3, y: -6 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-5"
          >
            <div
              dir={isFa ? 'rtl' : 'ltr'}
              className={`lg:col-span-4 bg-[#0d0d0d] text-white p-7 sm:p-9 flex flex-col justify-between gap-10 ${
                isFa ? 'fa-text' : ''
              }`}
            >
              <div>
                <span className="inline-block px-3 py-1 bg-white text-[#0d0d0d] text-[10px] font-mono uppercase tracking-wider font-semibold mb-4">
                  {isFa ? activePlan.faBadge : activePlan.enBadge}
                </span>
                <h3 className="font-syne font-bold text-2xl sm:text-3xl text-white leading-tight">
                  {isFa ? activePlan.faTitle : activePlan.enTitle}
                </h3>
              </div>

              <div className="space-y-3 border-t border-white/15 pt-5 text-xs font-mono">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-white/55">{isFa ? 'زمان تحویل' : 'DELIVERY TIME'}</span>
                  <span className="text-white">{isFa ? activePlan.faDelivery : activePlan.enDelivery}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-white/55">{isFa ? 'بازبینی' : 'REVISIONS'}</span>
                  <span className="text-white">{isFa ? activePlan.faRevisions : activePlan.enRevisions}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-white/55">{isFa ? 'خروجی' : 'DELIVERABLE'}</span>
                  <span className="text-white" dir={isFa ? 'rtl' : 'ltr'}>
                    {isFa ? activePlan.faStack : activePlan.enStack}
                  </span>
                </div>
              </div>
            </div>

            <div
              dir={isFa ? 'rtl' : 'ltr'}
              className={`lg:col-span-8 bg-[#0d0d0d] text-white p-7 sm:p-9 flex flex-col justify-between gap-8 ${
                isFa ? 'fa-text' : ''
              }`}
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-5">
                  <span className="inline-block px-3 py-1 bg-white text-[#0d0d0d] text-[10px] font-mono uppercase tracking-wider font-semibold mb-4">
                    {isFa ? 'شروع همکاری' : 'TRANSPARENT SCOPE'}
                  </span>
                  <p className="font-syne font-extrabold text-3xl sm:text-4xl text-white">
                    {isFa ? activePlan.faPrice : activePlan.enPrice}
                  </p>
                  <p className="mt-2 text-xs text-white/65">
                    {isFa ? activePlan.faSub : activePlan.enSub}
                  </p>
                </div>

                <ul className="md:col-span-7 space-y-3 text-sm text-white/85">
                  {(isFa ? activePlan.faItems : activePlan.enItems).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <ArrowUpRight
                        className="w-4 h-4 text-[#ff5b00] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                className="w-full bg-white text-[#0d0d0d] hover:bg-[#f2f1ef] transition-colors flex items-center justify-between px-5 py-2.5 text-xs font-mono uppercase tracking-wider font-semibold"
              >
                <span>{isFa ? 'شروع کنید' : 'GET STARTED'}</span>
                <span className="w-8 h-8 bg-[#ff5b00] text-white flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      <div className="js-rule max-w-7xl mx-auto h-px bg-[#e5e5e3]" aria-hidden="true" />

      {/* =====================================================================
          07 / FAQ ACCORDION
          ===================================================================== */}
      <section id="faq" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <Eyebrow label={isFa ? 'سوالات رایج' : 'FAQ'} isFa={isFa} />
            <RevealHeading
              dir={isFa ? 'rtl' : 'ltr'}
              className={`editorial-h2 text-4xl sm:text-5xl ${
                isFa ? 'fa-text text-3xl sm:text-4xl leading-[1.25]' : ''
              }`}
            >
              {isFa ? (
                <>
                  پرسش‌های <span>متداول</span>
                </>
              ) : (
                <>
                  FREQUENT <span>QUESTIONS</span>
                </>
              )}
            </RevealHeading>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {FAQS.map((item, idx) => (
              <details
                key={item.enQ}
                open={idx === 0}
                dir={isFa ? 'rtl' : 'ltr'}
                className={`faq-item bg-white border border-[#e5e5e3] ${isFa ? 'fa-text' : ''}`}
              >
                <summary className="px-6 py-5 flex items-center justify-between gap-4 font-medium text-sm sm:text-base text-[#111111]">
                  <span>
                    <span className="font-mono text-xs text-[#767676] mx-2">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    {isFa ? item.faQ : item.enQ}
                  </span>
                  <span className="faq-plus text-xl font-light text-[#111111] transition-transform duration-200 shrink-0">
                    +
                  </span>
                </summary>
                <p className="px-6 pb-5 pt-2 text-sm text-[#767676] leading-relaxed border-t border-[#e5e5e3]">
                  {isFa ? item.faA : item.enA}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
