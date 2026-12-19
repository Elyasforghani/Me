'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import Header from '../components/Header'
import ContactSection from '../components/ContactSection'
import { useLanguage } from '../context/LanguageContext'
import { PROJECTS } from '../../data/projects'

const CAPABILITIES = [
  {
    index: '01',
    title: 'Frontend & UI',
    faTitle: 'فرانت‌اند و رابط کاربری',
    summary:
      'Responsive interfaces with crisp typography, accessible landmarks, and clean bilingual EN/FA support.',
    faSummary:
      'رابط‌های واکنش‌گرا با تایپوگرافی دقیق، دسترس‌پذیری استاندارد و پشتیبانی دوزبانهٔ فارسی و انگلیسی.',
    items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    index: '02',
    title: 'Backend & Data',
    faTitle: 'بک‌اند و دیتابیس',
    summary:
      'Reliable APIs, relational data modeling, authentication flows, and custom admin dashboards built for production.',
    faSummary:
      'پیاده‌سازی APIهای پایدار، پایگاه دادهٔ رابطه‌ای، احراز هویت امن و پنل‌های مدیریت اختصاصی.',
    items: ['Node.js', 'PostgreSQL', 'Prisma', 'REST & Auth'],
  },
  {
    index: '03',
    title: 'Motion & 3D',
    faTitle: 'موشن و سه‌بعدی',
    summary:
      'Scroll-driven storytelling and lightweight interactive scenes that elevate brand personality without hurting speed.',
    faSummary:
      'انیمیشن‌های هماهنگ با اسکرول و صحنه‌های تعاملی سبک برای متمایز کردن تجربهٔ کاربری بدون افت سرعت.',
    items: ['GSAP ScrollTrigger', 'Three.js', 'Framer Motion', 'Canvas'],
  },
  {
    index: '04',
    title: 'AI & Automation',
    faTitle: 'هوش مصنوعی و اتوماسیون',
    summary:
      'Practical LLM integrations, intelligent workflows, and tailored internal tools that remove repetitive manual work.',
    faSummary:
      'یکپارچه‌سازی کاربردی مدل‌های زبانی، جریان‌های هوشمند و ابزارهای داخلی برای کاهش کارهای تکراری.',
    items: ['LLM Workflows', 'Python', 'RAG / Agents', 'Bilingual UX'],
  },
]

export default function About() {
  const { isFa } = useLanguage()
  const hopeChurch = PROJECTS.find((p) => p.slug === 'hopechurch-tailwind')

  return (
    <div className="min-h-screen bg-[#f5f4f0] text-[#0d0d0d]">
      <Header />

      <main
        id="main-content"
        className="bg-[#f5f4f0] text-[#0d0d0d] pt-10 sm:pt-16 pb-16 sm:pb-24"
      >
        {/* 01 / Hero Bio Band */}
        <section
          aria-label={isFa ? 'معرفی' : 'Introduction'}
          className="max-w-7xl mx-auto px-5 sm:px-8 pb-16 sm:pb-20 border-b border-[#e2e0da]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div
              dir={isFa ? 'rtl' : 'ltr'}
              className={`lg:col-span-7 space-y-6 ${isFa ? 'fa-text' : ''}`}
            >
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#55534e]">
                <span
                  className="w-2 h-2 rounded-full bg-[#ff5b00] shrink-0"
                  aria-hidden="true"
                />
                <span>{isFa ? '۰۱ / دربارهٔ من' : '01 / ABOUT'}</span>
              </div>

              <div className="space-y-3">
                <h1
                  className={`font-display font-black tracking-[-0.03em] text-[#0d0d0d] ${
                    isFa
                      ? 'fa-text text-4xl sm:text-5xl lg:text-6xl leading-[1.15]'
                      : 'uppercase text-4xl sm:text-6xl lg:text-[4.25rem] leading-[0.94]'
                  }`}
                >
                  {isFa ? 'الیاس فرقانی' : 'Elyas Forghani'}
                </h1>
                <p
                  className={`text-lg sm:text-xl font-medium text-[#ff5b00] ${
                    isFa ? 'fa-text' : ''
                  }`}
                >
                  {isFa
                    ? 'توسعه‌دهندهٔ فول‌استک و متخصص هوش مصنوعی'
                    : 'Full-Stack & AI Engineer'}
                </p>
              </div>

              <p className="text-base sm:text-lg text-[#44423e] leading-relaxed max-w-2xl">
                {isFa
                  ? 'وب‌سایت‌های اختصاصی، فروشگاه‌های اینترنتی، داشبوردهای مدیریتی و اپلیکیشن‌های فول‌استک می‌سازم؛ از رابط کاربری که مشتری می‌بیند تا دیتابیس، احراز هویت و ابزارهایی که تیم شما برای مدیریت کسب‌وکار نیاز دارد.'
                  : 'I build custom websites, e-commerce stores, admin dashboards, and full-stack web applications — from the interfaces customers interact with to the databases, authentication systems, and internal tools your team relies on.'}
              </p>

              {/* Quick Metrics Row */}
              <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-2 border-t border-[#e2e0da] max-w-xl">
                <div>
                  <p className="font-mono text-xs sm:text-sm font-semibold text-[#0d0d0d]">
                    Next.js / React
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#66645e] mt-0.5">
                    {isFa ? 'معماری مدرن وب' : 'Modern web stack'}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs sm:text-sm font-semibold text-[#0d0d0d]">
                    Full-Stack &amp; AI
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#66645e] mt-0.5">
                    {isFa ? 'از طراحی تا دیپلوی' : 'End-to-end delivery'}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs sm:text-sm font-semibold text-[#0d0d0d]">
                    EN / FA
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#66645e] mt-0.5">
                    {isFa ? 'تجربهٔ دوزبانه' : 'Bilingual UX'}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-[#0d0d0d] hover:bg-[#ff5b00] text-white px-6 py-3.5 text-sm font-medium transition-colors"
                >
                  <span>{isFa ? 'تماس با من' : 'Get in touch'}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  download
                  href={isFa ? '/elyas-forghani-fa.pdf' : '/elyas-forghani-en.pdf'}
                  className="inline-flex items-center gap-2 bg-white hover:border-[#0d0d0d] border border-[#d6d3cb] text-[#0d0d0d] px-6 py-3.5 text-sm font-medium transition-colors"
                >
                  <span>
                    {isFa ? 'دانلود رزومه (PDF)' : 'Download Résumé (PDF)'}
                  </span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Framed Editorial Studio Portrait */}
            <div className="lg:col-span-5">
              <div className="relative bg-[#ff5b00] border border-[#0d0d0d]/10 overflow-hidden aspect-[4/5] max-w-md mx-auto lg:ml-auto lg:mr-0">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.45) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                  }}
                />
                <div className="relative z-10 w-full h-full flex items-end justify-center pt-6">
                  <Image
                    src="/images/elyas-cutout.png"
                    alt={isFa ? 'الیاس فرقانی' : 'Elyas Forghani'}
                    width={900}
                    height={1125}
                    priority
                    className="w-full h-full object-contain object-bottom drop-shadow-2xl"
                  />
                </div>
                <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.12em] text-white/95">
                  <span>{isFa ? 'الیاس®' : 'ELYAS®'}</span>
                  <span>{isFa ? 'آمادهٔ همکاری' : 'OPEN TO WORK'}</span>
                </div>
                <div className="absolute bottom-0 inset-x-0 z-20 bg-gradient-to-t from-[#0d0d0d]/85 via-[#0d0d0d]/40 to-transparent px-4 py-3.5 text-[11px] font-mono text-white/95">
                  {isFa
                    ? 'تهران / ریموت — آمادهٔ همکاری'
                    : 'Tehran / Remote — Available for projects'}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 / Core Capabilities & Tech Stack Grid */}
        <section
          aria-label={isFa ? 'مهارت‌ها و تکنولوژی‌ها' : 'Capabilities and stack'}
          className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20 border-b border-[#e2e0da]"
        >
          <div
            dir={isFa ? 'rtl' : 'ltr'}
            className={`mb-10 space-y-3 ${isFa ? 'fa-text' : ''}`}
          >
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#55534e]">
              <span
                className="w-2 h-2 rounded-full bg-[#ff5b00] shrink-0"
                aria-hidden="true"
              />
              <span>
                {isFa ? '۰۲ / مهارت‌ها و تکنولوژی‌ها' : '02 / CAPABILITIES & STACK'}
              </span>
            </div>
            <h2
              className={`font-display font-extrabold tracking-tight text-[#0d0d0d] ${
                isFa
                  ? 'fa-text text-2xl sm:text-4xl leading-[1.2]'
                  : 'uppercase text-3xl sm:text-4xl leading-[0.98]'
              }`}
            >
              {isFa
                ? 'ابزارها و حوزه‌های تخصصی'
                : 'Engineering across the full stack.'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CAPABILITIES.map((cap) => (
              <article
                key={cap.index}
                dir={isFa ? 'rtl' : 'ltr'}
                className={`bg-white border border-[#e2e0da] p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-[#0d0d0d] transition-colors ${
                  isFa ? 'fa-text' : ''
                }`}
              >
                <div className="space-y-3">
                  <span className="inline-block font-mono text-xs text-[#ff5b00] font-semibold">
                    {cap.index}
                  </span>
                  <h3 className="font-display font-bold text-xl text-[#0d0d0d]">
                    {isFa ? cap.faTitle : cap.title}
                  </h3>
                  <p className="text-sm text-[#55534e] leading-relaxed">
                    {isFa ? cap.faSummary : cap.summary}
                  </p>
                </div>

                <ul
                  dir="ltr"
                  className="flex flex-wrap gap-1.5 pt-4 border-t border-[#e2e0da]"
                >
                  {cap.items.map((item) => (
                    <li
                      key={item}
                      className="text-[11px] font-mono bg-[#f5f4f0] text-[#0d0d0d] px-2.5 py-1 border border-[#e2e0da]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* 03 / Featured Community & Archive Highlight — Hope Church */}
        {hopeChurch && (
          <section
            aria-label={
              isFa ? 'پروژهٔ منتخب و آرشیو' : 'Community and archive highlight'
            }
            className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-20"
          >
            <div
              dir={isFa ? 'rtl' : 'ltr'}
              className={`mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 ${
                isFa ? 'fa-text' : ''
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#55534e]">
                  <span
                    className="w-2 h-2 rounded-full bg-[#ff5b00] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {isFa
                      ? '۰۳ / پروژهٔ منتخب و آرشیو'
                      : '03 / COMMUNITY & ARCHIVE HIGHLIGHT'}
                  </span>
                </div>
                <h2
                  className={`font-display font-extrabold tracking-tight text-[#0d0d0d] ${
                    isFa
                      ? 'fa-text text-2xl sm:text-4xl leading-[1.2]'
                      : 'uppercase text-3xl sm:text-4xl leading-[0.98]'
                  }`}
                >
                  {isFa ? hopeChurch.faTitle : hopeChurch.title}
                </h2>
              </div>

              <Link
                href="/works"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0d0d0d] hover:text-[#ff5b00] transition-colors shrink-0"
              >
                <span>{isFa ? 'مشاهدهٔ همهٔ پروژه‌ها' : 'Browse all work'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <article className="bg-white border border-[#e2e0da] grid grid-cols-1 lg:grid-cols-12 overflow-hidden group">
              <div className="lg:col-span-7 relative bg-[#e8e6e0] aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden">
                <Image
                  src={hopeChurch.imageSrc}
                  alt={isFa ? hopeChurch.faTitle : hopeChurch.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div
                dir={isFa ? 'rtl' : 'ltr'}
                className={`lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8 ${
                  isFa ? 'fa-text' : ''
                }`}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-[0.1em]">
                    <span className="bg-[#ff5b00]/10 text-[#d94d00] px-2.5 py-1 font-semibold">
                      {isFa ? 'بازطراحی وب‌سایت اجتماعی' : 'COMMUNITY REDESIGN'}
                    </span>
                    {hopeChurch.year && (
                      <span className="text-[#66645e]">{hopeChurch.year}</span>
                    )}
                  </div>

                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#0d0d0d]">
                    {isFa ? hopeChurch.faTitle : hopeChurch.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#55534e] leading-relaxed">
                    {isFa ? hopeChurch.faShortDesc : hopeChurch.shortDesc}
                  </p>

                  {hopeChurch.tech?.length > 0 && (
                    <ul dir="ltr" className="flex flex-wrap gap-1.5 pt-2">
                      {hopeChurch.tech.map((t) => (
                        <li
                          key={t}
                          className="text-[11px] font-mono bg-[#f5f4f0] text-[#0d0d0d] px-2.5 py-1 border border-[#e2e0da]"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#e2e0da]">
                  <Link
                    href={`/works/${hopeChurch.slug}`}
                    className="inline-flex items-center gap-2 bg-[#0d0d0d] hover:bg-[#ff5b00] text-white px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors"
                  >
                    <span>{isFa ? 'مشاهدهٔ جزئیات' : 'View Case Study'}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>

                  {hopeChurch.liveUrl && (
                    <a
                      href={hopeChurch.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-[#d6d3cb] hover:border-[#0d0d0d] text-[#0d0d0d] px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors"
                    >
                      <span>{isFa ? 'دموی زنده' : 'Live Demo'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {hopeChurch.githubUrl && (
                    <a
                      href={hopeChurch.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#55534e] hover:text-[#ff5b00] transition-colors px-2 py-2"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </section>
        )}
      </main>

      <ContactSection />
    </div>
  )
}
