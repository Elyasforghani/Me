'use client'

import React, { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  Compass,
  Code2,
  Layers,
  Rocket,
  Plus,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import OrbitHero from './OrbitHero'
import SelectedWorkShowcase from './SelectedWorkShowcase'
import CapabilityBlueprintCard from './CapabilityBlueprintCard'
import CapabilitiesWebGL from './CapabilitiesWebGL'
import VideoScrollReel from './VideoScrollReel'

gsap.registerPlugin(ScrollTrigger)

const CAPABILITIES = [
  {
    num: '01',
    slug: 'bayt-mousavi',
    image: '/images/projects/bayt-current.webp',
    enTitle: 'Bilingual Websites & Landing Pages',
    faTitle: 'وب‌سایت‌های دوزبانه و لندینگ‌پیج',
    enDesc:
      'Fast, responsive Persian RTL and English LTR websites engineered with crisp Swiss typography, technical SEO, and effortless scannability.',
    faDesc:
      'وب‌سایت‌های سریع و واکنش‌گرا با پشتیبانی کامل فارسی و انگلیسی، تایپوگرافی دقیق و سئوی فنی.',
    enMeta: 'NEXT.JS · BILINGUAL RTL/LTR · SEO',
    faMeta: 'Next.js · دوزبانه و راست‌چین · سئو',
    tags: [
      ['Next.js App Router', 'Next.js'],
      ['RTL / LTR Systems', 'دوزبانه و راست‌چین'],
      ['Technical SEO', 'سئوی فنی'],
    ],
  },
  {
    num: '02',
    slug: 'gpm-studio',
    image: '/images/projects/gpm-latest.jpg',
    enTitle: 'Custom Online Stores & Admin Panels',
    faTitle: 'فروشگاه‌های اختصاصی و پنل مدیریت',
    enDesc:
      'Custom storefronts with fast product catalogs, cart & checkout, OTP login, and real-time order management.',
    faDesc:
      'فروشگاه‌های اینترنتی اختصاصی با سبد خرید، فرآیند تسویه، سرعت لود بالا و پنل مدیریت سفارش‌ها.',
    enMeta: 'GPM STUDIO · E-COMMERCE · LIVE',
    faMeta: 'GPM Studio · فروشگاه زنده',
    tags: [
      ['Next.js', 'Next.js'],
      ['Cart Flow', 'سبد خرید و تسویه'],
      ['Admin Panel', 'پنل مدیریت'],
    ],
  },
  {
    num: '03',
    slug: 'kazhro',
    image: '/images/projects/kazhro-dashboard.jpg',
    enTitle: 'Full-Stack Web Apps, Auth & Dashboards',
    faTitle: 'وب‌اپلیکیشن، پنل کاربری و سیستم ورود',
    enDesc:
      'Production dashboards, OTP/biometric authentication flows, PostgreSQL/Prisma APIs, and AI workflows engineered for desktop & mobile.',
    faDesc:
      'داشبوردهای عملیاتی، صفحات ورود ریسپانسیو (OTP و اثر انگشت)، APIهای متصل به PostgreSQL و ابزارهای هوش مصنوعی.',
    enMeta: 'KAZHRO · HOST DASHBOARD & AUTH FLOWS',
    faMeta: 'کژرو · پنل میزبان و سیستم ورود',
    tags: [
      ['Host & Admin UI', 'پنل مدیریت و میزبان'],
      ['OTP & Auth UX', 'ورود ریسپانسیو و OTP'],
      ['PostgreSQL & AI', 'دیتابیس و هوش مصنوعی'],
    ],
  },
]

const PROCESS_STEPS = [
  {
    num: '01',
    icon: Compass,
    enTime: 'Day 1–2',
    faTime: 'روز ۱ تا ۲',
    enTitle: 'Discovery',
    faTitle: 'شناخت نیاز',
    enDesc: 'We define who the site is for, what they need to do, and the clearest path to launch.',
    faDesc: 'بررسی هدف کسب‌وکار، مخاطب سایت و کوتاه‌ترین مسیر برای تبدیل بازدیدکننده به مشتری.',
  },
  {
    num: '02',
    icon: Layers,
    enTime: 'Week 1',
    faTime: 'هفتهٔ اول',
    enTitle: 'Architecture & UI',
    faTitle: 'ساختار و رابط کاربری',
    enDesc: 'Wireframes, mobile layouts, database schema, and a clear scope before writing code.',
    faDesc: 'طراحی ساختار صفحات، نسخهٔ موبایل، مدل داده و اعلام زمان‌بندی و هزینهٔ شفاف.',
  },
  {
    num: '03',
    icon: Code2,
    enTime: 'Week 2–3',
    faTime: 'هفتهٔ ۲ تا ۳',
    enTitle: 'Next.js & AI Build',
    faTitle: 'کدنویسی و هوش مصنوعی',
    enDesc: 'Clean Next.js code, PostgreSQL APIs, custom dashboards, and purposeful motion.',
    faDesc: 'پیاده‌سازی با Next.js، اتصال دیتابیس و API و افزودن انیمیشن‌های دقیق و روان.',
  },
  {
    num: '04',
    icon: Rocket,
    enTime: 'Launch',
    faTime: 'انتشار',
    enTitle: 'Launch & Handover',
    faTitle: 'انتشار و تحویل',
    enDesc: 'Cross-device testing, live deployment, SEO setup, and clean handover documentation.',
    faDesc: 'تست روی دستگاه‌های مختلف، دیپلوی روی دامنه، تنظیم سئو و تحویل مستند.',
  },
]

const PLANS = {
  project: {
    enBadge: 'ONE-TIME PROJECT',
    faBadge: 'پروژهٔ اختصاصی',
    enTitle: 'Custom Website or Store',
    faTitle: 'سایت یا فروشگاه اختصاصی',
    enDelivery: '2–4 Weeks',
    faDelivery: '۲ تا ۴ هفته',
    enCode: 'Full Next.js Ownership',
    faCode: 'تحویل کامل سورس‌کد Next.js',
    enItems: [
      'Responsive bilingual UI (Persian RTL & English LTR)',
      'Storefront, cart flow & custom admin dashboard',
      'Technical SEO & Core Web Vitals optimization',
      'PostgreSQL, REST APIs & payment integrations',
      'Full deployment, handover & documentation',
    ],
    faItems: [
      'رابط کاربری اختصاصی و دوزبانه (فارسی و انگلیسی)',
      'فروشگاه اینترنتی، سبد خرید و پنل مدیریت سفارش',
      'سئوی فنی و بهینه‌سازی سرعت لود صفحات',
      'اتصال دیتابیس، API و درگاه‌های پرداخت',
      'استقرار روی دامنه و تحویل همراه با آموزش',
    ],
  },
  care: {
    enBadge: 'ONGOING CARE',
    faBadge: 'پشتیبانی و توسعه',
    enTitle: 'Dedicated Engineering Support',
    faTitle: 'پشتیبانی و توسعهٔ مستمر',
    enDelivery: 'Priority SLA',
    faDelivery: 'پاسخ‌گویی سریع',
    enCode: 'Monthly Retainer',
    faCode: 'همکاری ماهانه',
    enItems: [
      'New landing pages, product flows & seasonal drops',
      'AI search, smart support & workflow automation',
      'Database tuning, backups & uptime monitoring',
      'Ongoing UI polish & conversion improvements',
      'Direct priority channel for your team',
    ],
    faItems: [
      'اضافه کردن صفحات جدید، امکانات و کمپین‌های فصلی',
      'اتصال جست‌وجوی هوشمند و ابزارهای هوش مصنوعی',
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
    enA: 'Share your business goals, core pages or store features, and desired launch window. I respond within 24 hours with a clear scope, timeline, and quote.',
    faA: 'هدف سایت، صفحات یا امکانات مورد نیاز و زمان‌بندی تقریبی را بنویسید. ظرف کمتر از ۲۴ ساعت با پیشنهاد دقیق و شفاف پاسخ می‌دهم.',
  },
  {
    enQ: 'Why custom Next.js instead of templates?',
    faQ: 'مزیت سایت اختصاصی Next.js نسبت به قالب‌های آماده چیست؟',
    enA: 'Custom Next.js sites load significantly faster, skip bloated plugins, offer stronger security, and give complete freedom for bespoke UI and backend logic.',
    faA: 'سرعت لود بسیار بالاتر، امنیت بهتر، نبود وابستگی به افزونه‌های سنگین و آزادی کامل برای طراحی اختصاصی و داشبوردها.',
  },
  {
    enQ: 'Can you redesign or optimize an existing site?',
    faQ: 'روی سایت فعلی من هم کار می‌کنید؟',
    enA: 'Yes. Send a public link and tell me where visitors get stuck. I will review performance, UX, and architecture before recommending improvements.',
    faA: 'بله. لینک سایت را بفرستید تا سرعت، تجربه کاربری و نقاط اصطکاک مشتری را بررسی و پیشنهاد اصلاح ارائه کنم.',
  },
  {
    enQ: 'What happens at handover and after launch?',
    faQ: 'در زمان تحویل و پس از انتشار چه اتفاقی می‌افتد؟',
    enA: 'We walk through the live site, admin workflows, and deployment setup together. Ongoing feature work and maintenance can be added anytime.',
    faA: 'با هم سایت منتشرشده و نحوه مدیریت محتوا را مرور می‌کنیم. پشتیبانی مستمر و افزودن امکانات جدید هم هر زمان قابل هماهنگی است.',
  },
]

function Eyebrow({ label, isFa, dark = false }) {
  return (
    <div
      dir={isFa ? 'rtl' : 'ltr'}
      className={`flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] mb-3 ${
        dark ? 'text-white/65' : 'text-[#66645e]'
      } ${isFa ? 'fa-text' : ''}`}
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
      initial={{ opacity: 0.2, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.h2>
  )
}

export default function MinimalHome() {
  const { isFa } = useLanguage()
  const reduce = useReducedMotion()
  const containerRef = useRef(null)
  const [activeCap, setActiveCap] = useState(0)
  const [planMode, setPlanMode] = useState('project')
  const activePlan = PLANS[planMode]

  // GSAP ScrollTrigger Choreography
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      // Scrubbed horizontal orange progress rail across Process cards
      const rail = containerRef.current?.querySelector('.js-process-rail')
      if (rail) {
        gsap.fromTo(
          rail,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: 'left center',
            ease: 'none',
            scrollTrigger: {
              trigger: '.js-process-grid',
              start: 'top 80%',
              end: 'bottom 55%',
              scrub: 0.5,
            },
          }
        )
      }

      // 5. Staggered rise on Process cards
      gsap.fromTo(
        '.js-process-card',
        { y: 26 },
        {
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.js-process-grid', start: 'top 86%', once: true },
        }
      )
    },
    { scope: containerRef }
  )

  return (
    <div ref={containerRef} className="bg-[#f5f4f0] text-[#0d0d0d]">
      {/* =====================================================================
          01 / 3D CYLINDRICAL ORBIT HERO (Desktop 3D Ring + Crisp Mobile Hero)
          ===================================================================== */}
      <OrbitHero />

      {/* =====================================================================
          02 / SELECTED WORK — INTERACTIVE AWWWARDS STACKING SHOWCASE
          ===================================================================== */}
      <SelectedWorkShowcase />

      {/* =====================================================================
          02.5 / GSAP SCROLLTRIGGER PINNED VIDEO REEL
          ===================================================================== */}
      <VideoScrollReel />

      {/* =====================================================================
          03 / DARK OBSIDIAN CAPABILITIES BAND + THREE.JS WEBGL SCENE
          ===================================================================== */}
      <section
        id="services"
        className="relative overflow-hidden bg-[#0d0d0d] text-white py-14 sm:py-24 md:py-32"
      >
        <CapabilitiesWebGL activeIdx={activeCap} />

        {/* Subtle legibility vignette over WebGL */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0d0d0d]/85 via-[#0d0d0d]/55 to-transparent"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="mb-8 sm:mb-14">
            <Eyebrow label={isFa ? '۰۳ / تخصص‌ها و خدمات' : '03 / CAPABILITIES'} isFa={isFa} dark />
            <RevealHeading
              dir={isFa ? 'rtl' : 'ltr'}
              className={`editorial-h2 editorial-h2-dark text-[1.9rem] sm:text-5xl lg:text-[3.75rem] max-w-4xl ${
                isFa ? 'fa-text text-3xl sm:text-5xl leading-[1.2]' : ''
              }`}
            >
              {isFa ? (
                <>
                  خدماتی که <span>ارائه می‌دهم.</span>
                </>
              ) : (
                <>
                  SERVICES &amp; <span>CAPABILITIES.</span>
                </>
              )}
            </RevealHeading>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left 6 cols: Interactive Capability Rows */}
            <div className="lg:col-span-6 border-t border-b border-[#262626] divide-y divide-[#262626]">
              {CAPABILITIES.map((cap, idx) => {
                const isActive = idx === activeCap
                return (
                  <button
                    key={cap.num}
                    type="button"
                    onClick={() => setActiveCap(idx)}
                    aria-pressed={isActive}
                    dir={isFa ? 'rtl' : 'ltr'}
                    className={`relative w-full text-left py-5 sm:py-7 px-4 sm:px-5 transition-colors cursor-pointer ${
                      isActive ? 'bg-white/[0.03]' : 'hover:bg-white/[0.02]'
                    } ${isFa ? 'text-right fa-text' : ''}`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="cap-accent-bar"
                        aria-hidden="true"
                        className={`absolute top-0 bottom-0 w-[3px] bg-[#ff5b00] ${
                          isFa ? 'right-0' : 'left-0'
                        }`}
                      />
                    )}

                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span
                          dir="ltr"
                          className={`text-xs font-mono shrink-0 ${
                            isActive ? 'text-[#ff5b00]' : 'text-white/40'
                          }`}
                        >
                          {cap.num}
                        </span>
                        <h3
                          className={`font-syne font-bold text-lg sm:text-xl transition-colors ${
                            isActive ? 'text-white' : 'text-white/65'
                          }`}
                        >
                          {isFa ? cap.faTitle : cap.enTitle}
                        </h3>
                      </div>

                      <ArrowUpRight
                        className={`w-4 h-4 shrink-0 mt-1 transition-colors ${
                          isActive ? 'text-[#ff5b00]' : 'text-white/35'
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={reduce ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.24 }}
                          className="overflow-hidden"
                        >
                          <p className="mt-3 text-sm text-white/65 leading-relaxed ps-6 sm:ps-8">
                            {isFa ? cap.faDesc : cap.enDesc}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2 ps-6 sm:ps-8">
                            {cap.tags.map(([enTag, faTag]) => (
                              <span
                                key={enTag}
                                className="px-2.5 py-1 border border-white/15 bg-white/[0.04] text-[11px] font-mono text-white/80"
                              >
                                {isFa ? faTag : enTag}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                )
              })}
            </div>

            {/* Right 6 cols: Interactive Engineering Blueprint Card */}
            <div className="lg:col-span-6">
              <CapabilityBlueprintCard activeCap={activeCap} isFa={isFa} />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          04 / ENGINEERING PROCESS (SCRUBBED RAIL) & TRUST STRIP
          ===================================================================== */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-24 md:py-28">
        <div className="mb-8 sm:mb-14">
          <Eyebrow label={isFa ? '۰۴ / روند انجام کار' : '04 / PROCESS'} isFa={isFa} />
          <RevealHeading
            dir={isFa ? 'rtl' : 'ltr'}
            className={`editorial-h2 text-[1.9rem] sm:text-5xl lg:text-[3.5rem] max-w-3xl ${
              isFa ? 'fa-text text-3xl sm:text-5xl leading-[1.2]' : ''
            }`}
          >
            {isFa ? (
              <>
                مسیر تبدیل ایده <span>به محصول زنده.</span>
              </>
            ) : (
              <>
                HOW PROJECTS GO <span>FROM IDEA TO LIVE.</span>
              </>
            )}
          </RevealHeading>
        </div>

        <div className="js-process-grid relative">
          {/* Desktop scrubbed top timeline rail aligned over the 4 cards */}
          <div className="hidden lg:grid grid-cols-4 gap-5 mb-5 relative">
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-[#e2e0da]"
            >
              <div className="js-process-rail h-full w-full bg-[#ff5b00] origin-left scale-x-0" />
            </div>
            {PROCESS_STEPS.map((st) => (
              <div key={st.num} className="relative z-10 flex items-center">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full bg-[#ff5b00] ring-4 ring-[#f5f4f0]"
                />
              </div>
            ))}
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 border-l-2 border-[#ff5b00]/30 pl-4 lg:border-l-0 lg:pl-0">
            {PROCESS_STEPS.map((st) => {
              const Icon = st.icon
              return (
                <div
                  key={st.num}
                  dir={isFa ? 'rtl' : 'ltr'}
                  className={`js-process-card relative overflow-hidden bg-white border border-[#e2e0da] p-5 sm:p-7 flex flex-col justify-between min-h-[175px] sm:min-h-[245px] hover:border-[#0d0d0d] hover:-translate-y-1 hover:shadow-[0_14px_30px_-18px_rgba(13,13,13,0.18)] transition-all duration-300 ${
                    isFa ? 'fa-text' : ''
                  }`}
                >
                  <span
                    aria-hidden="true"
                    dir="ltr"
                    className={`pointer-events-none select-none absolute -top-2 font-display font-black text-[5rem] leading-none text-[#f3f1eb] ${
                      isFa ? 'left-3' : 'right-3'
                    }`}
                  >
                    {st.num}
                  </span>

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="font-mono text-xs text-[#ff5b00] font-semibold" dir="ltr">
                        {st.num}
                      </span>
                      <span className="px-2 py-0.5 bg-[#f5f4f0] border border-[#e2e0da] text-[10px] font-mono uppercase tracking-wider text-[#55534e]">
                        {isFa ? st.faTime : st.enTime}
                      </span>
                    </div>
                    <Icon className="w-6 h-6 text-[#0d0d0d] stroke-[1.6] mb-4" aria-hidden="true" />
                    <h3 className="font-syne font-bold text-lg text-[#0d0d0d]">
                      {isFa ? st.faTitle : st.enTitle}
                    </h3>
                  </div>
                  <p className="relative z-10 mt-3 text-xs sm:text-sm text-[#66645e] leading-relaxed">
                    {isFa ? st.faDesc : st.enDesc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Architectural 3-Column Trust Metrics Strip */}
        <div className="mt-10 sm:mt-14 border-t border-b border-[#e2e0da] grid grid-cols-3 divide-x divide-[#e2e0da]">
          {[
            ['100%', 'Custom Next.js Code', 'کدنویسی اختصاصی'],
            ['EN / FA', 'Native RTL & LTR', 'دوزبانه واقعی'],
            ['< 24h', 'Direct Reply', 'پاسخ زیر ۲۴ ساعت'],
          ].map(([metric, enLabel, faLabel]) => (
            <div key={metric} className="py-5 sm:py-8 px-2 sm:px-4 text-center">
              <span
                dir="ltr"
                className="block font-syne font-extrabold text-2xl sm:text-4xl text-[#0d0d0d]"
              >
                {metric}
              </span>
              <p
                dir={isFa ? 'rtl' : 'ltr'}
                className={`mt-1 text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#66645e] ${
                  isFa ? 'fa-text' : ''
                }`}
              >
                {isFa ? faLabel : enLabel}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          05 / ENGAGEMENT PLANS & FAQ SIDE-BY-SIDE
          ===================================================================== */}
      <section
        id="faq"
        className="max-w-7xl mx-auto px-5 sm:px-8 pt-2 sm:pt-4 pb-14 sm:pb-24 md:pb-28"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8 mb-8 sm:mb-12">
          <div>
            <Eyebrow label={isFa ? '۰۵ / مدل همکاری' : '05 / ENGAGEMENT'} isFa={isFa} />
            <RevealHeading
              dir={isFa ? 'rtl' : 'ltr'}
              className={`editorial-h2 text-[1.9rem] sm:text-5xl lg:text-[3.5rem] max-w-2xl ${
                isFa ? 'fa-text text-3xl sm:text-5xl leading-[1.2]' : ''
              }`}
            >
              {isFa ? (
                <>
                  مسیرهای ساده <span>برای شروع همکاری</span>
                </>
              ) : (
                <>
                  SIMPLE WAYS <span>TO WORK TOGETHER</span>
                </>
              )}
            </RevealHeading>
          </div>

          <div
            role="group"
            aria-label={isFa ? 'انتخاب مدل همکاری' : 'Select plan type'}
            className="inline-flex border border-[#e2e0da] bg-white p-1 self-start w-full sm:w-auto"
          >
            <button
              type="button"
              aria-pressed={planMode === 'project'}
              onClick={() => setPlanMode('project')}
              className={`flex-1 sm:flex-none px-4 py-2 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                planMode === 'project'
                  ? 'bg-[#0d0d0d] text-white'
                  : 'text-[#66645e] hover:text-[#0d0d0d]'
              } ${isFa ? 'fa-text' : ''}`}
            >
              {isFa ? 'پروژه‌ای' : 'PROJECT BASED'}
            </button>
            <button
              type="button"
              aria-pressed={planMode === 'care'}
              onClick={() => setPlanMode('care')}
              className={`flex-1 sm:flex-none px-4 py-2 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                planMode === 'care'
                  ? 'bg-[#0d0d0d] text-white'
                  : 'text-[#66645e] hover:text-[#0d0d0d]'
              } ${isFa ? 'fa-text' : ''}`}
            >
              {isFa ? 'پشتیبانی مستمر' : 'ONGOING CARE'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 5 cols: Sculptural Obsidian Plan Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={planMode}
              initial={reduce ? false : { opacity: 0.35, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.35, y: -6 }}
              transition={{ duration: 0.22 }}
              dir={isFa ? 'rtl' : 'ltr'}
              className={`lg:col-span-5 bg-[#0d0d0d] text-white p-7 sm:p-9 space-y-6 ${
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

              <div className="divide-y divide-white/15 border-t border-b border-white/15 text-xs font-mono">
                <div className="py-3 flex items-center justify-between gap-3">
                  <span className="text-white/55">{isFa ? 'زمان تحویل' : 'TIMELINE'}</span>
                  <span className="text-white">
                    {isFa ? activePlan.faDelivery : activePlan.enDelivery}
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between gap-3">
                  <span className="text-white/55">{isFa ? 'مالکیت کد' : 'CODE'}</span>
                  <span className="text-white" dir={isFa ? 'rtl' : 'ltr'}>
                    {isFa ? activePlan.faCode : activePlan.enCode}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 text-sm text-white/85">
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

              <a
                href="#contact"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#ff5b00] hover:bg-[#ff6e20] text-white py-3.5 px-5 text-sm font-medium transition-colors"
              >
                <span>{isFa ? 'شروع پروژه' : 'Start Your Project'}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </motion.div>
          </AnimatePresence>

          {/* Right 7 cols: Pure White FAQ Accordion */}
          <div className="lg:col-span-7 bg-white border border-[#e2e0da] divide-y divide-[#e2e0da]">
            {FAQS.map((item, idx) => (
              <details
                key={item.enQ}
                open={idx === 0}
                dir={isFa ? 'rtl' : 'ltr'}
                className={`faq-item ${isFa ? 'fa-text' : ''}`}
              >
                <summary className="px-6 py-5 flex items-center justify-between gap-4 font-medium text-sm sm:text-base text-[#0d0d0d] hover:bg-[#faf9f6] transition-colors">
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#66645e] shrink-0" dir="ltr">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{isFa ? item.faQ : item.enQ}</span>
                  </span>
                  <Plus
                    className="faq-plus w-4 h-4 text-[#0d0d0d] transition-transform duration-200 shrink-0"
                    aria-hidden="true"
                  />
                </summary>
                <p className="px-6 pb-5 pt-1 text-sm text-[#55534e] leading-relaxed">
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
