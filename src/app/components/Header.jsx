'use client'

import React, { useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { useLanguage } from '../context/LanguageContext'

gsap.registerPlugin(ScrollTrigger)

export default function Header() {
  const pathname = usePathname()
  const { isFa, toggleLang } = useLanguage()
  const dialogRef = useRef(null)
  const progressRef = useRef(null)

  useGSAP(() => {
    const bar = progressRef.current
    if (!bar) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(bar, { scaleX: 0 })
      return
    }

    gsap.fromTo(
      bar,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.15,
        },
      }
    )
  }, [pathname])

  const links = [
    { href: '/works', en: 'Work', fa: 'پروژه‌ها' },
    { href: '/#services', en: 'Services', fa: 'خدمات' },
    { href: '/about', en: 'About', fa: 'درباره' },
    { href: '/#contact', en: 'Contact', fa: 'تماس' },
  ]

  const closeMenu = () => dialogRef.current?.close()

  return (
    <>
      <a href="#main-content" className="visually-hidden skip-link">
        {isFa ? 'رفتن به محتوا' : 'Skip to content'}
      </a>

      <header className="sticky top-0 z-40 bg-[#f5f4f0]/92 backdrop-blur-md text-[#0d0d0d] border-b border-[#e2e0da]">
        {/* Top 2px Scroll-Scrubbed Progress Hairline */}
        <div
          ref={progressRef}
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#ff5b00] origin-left scale-x-0 pointer-events-none"
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left Wordmark */}
          <Link
            href="/"
            dir={isFa ? 'rtl' : 'ltr'}
            className={`font-syne text-lg font-black uppercase tracking-tight text-[#0d0d0d] hover:text-[#ff5b00] transition-colors whitespace-nowrap ${
              isFa ? 'fa-text' : ''
            }`}
          >
            {isFa ? 'الیاس®' : 'ELYAS®'}
          </Link>

          {/* Center Navigation (Desktop) */}
          <nav
            aria-label={isFa ? 'منوی اصلی' : 'Main navigation'}
            className="hidden md:flex items-center gap-8"
          >
            {links.map((item) => {
              const isActive =
                !item.href.startsWith('/#') && pathname.startsWith(item.href)

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  dir={isFa ? 'rtl' : 'ltr'}
                  className={`text-xs sm:text-[13px] transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#0d0d0d] font-semibold underline decoration-[#ff5b00] underline-offset-4'
                      : 'text-[#55534e] hover:text-[#0d0d0d]'
                  } ${isFa ? 'fa-text' : ''}`}
                >
                  {isFa ? item.fa : item.en}
                </Link>
              )
            })}
          </nav>

          {/* Right Controls: Language Switch + Let's Talk + Mobile Menu */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={isFa ? 'Switch to English' : 'تغییر زبان به فارسی'}
              className="px-3 py-1.5 border border-[#e2e0da] bg-white hover:border-[#0d0d0d] text-[#0d0d0d] text-xs font-mono transition-colors cursor-pointer whitespace-nowrap"
            >
              {isFa ? 'EN / فا' : 'EN / FA'}
            </button>

            <Link
              href="/#contact"
              className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0d0d0d] hover:bg-[#ff5b00] text-white text-xs font-medium transition-colors whitespace-nowrap ${
                isFa ? 'fa-text' : ''
              }`}
            >
              <span>{isFa ? 'شروع همکاری' : "Let's Talk"}</span>
            </Link>

            <button
              type="button"
              onClick={() => dialogRef.current?.showModal()}
              aria-haspopup="dialog"
              aria-label={isFa ? 'باز کردن منو' : 'Open menu'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#0d0d0d] hover:bg-black/5 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Full-Screen Dark Slide-Over Menu */}
        <dialog
          ref={dialogRef}
          aria-label={isFa ? 'منوی سایت' : 'Site menu'}
          className="m-0 p-0 max-w-none max-h-none w-full h-dvh bg-[#120d0b] text-white border-0"
        >
          <div className="min-h-dvh max-w-7xl mx-auto px-6 sm:px-10 py-6 flex flex-col justify-between">
            <div className="flex items-center justify-between h-12 border-b border-white/10 pb-4">
              <Link
                href="/"
                onClick={closeMenu}
                className={`text-lg font-bold tracking-tight text-white ${isFa ? 'fa-text' : ''}`}
              >
                {isFa ? 'الیاس®' : 'Elyas®'}
              </Link>
              <button
                type="button"
                onClick={closeMenu}
                aria-label={isFa ? 'بستن منو' : 'Close menu'}
                className="inline-flex items-center justify-center w-11 h-11 text-white hover:text-[#ff5b00] transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-10 my-auto items-center">
              <nav aria-label={isFa ? 'منوی تمام‌صفحه' : 'Full-screen navigation'} className="lg:col-span-7 flex flex-col">
                {links.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    dir={isFa ? 'rtl' : 'ltr'}
                    className={`group flex items-center justify-between py-4 border-b border-white/10 text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white hover:text-[#ff5b00] transition-colors ${
                      isFa ? 'fa-text' : ''
                    }`}
                  >
                    <span>{isFa ? item.fa : item.en}</span>
                    <span className="text-2xl font-light text-white/50 group-hover:text-[#ff5b00] transition-colors">
                      +
                    </span>
                  </Link>
                ))}
              </nav>

              <div
                dir={isFa ? 'rtl' : 'ltr'}
                className={`lg:col-span-5 space-y-8 border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-0 lg:pl-12 ${
                  isFa ? 'fa-text' : ''
                }`}
              >
                <div>
                  <p className="text-xs font-mono uppercase tracking-widest text-white/50 mb-2">
                    {isFa ? 'ایمیل مستقیم' : 'Contact Email'}
                  </p>
                  <a
                    href="mailto:elyasfgidev@gmail.com"
                    dir="ltr"
                    className="text-lg sm:text-xl font-medium text-white hover:text-[#ff5b00] transition-colors"
                  >
                    elyasfgidev@gmail.com
                  </a>
                </div>

                <div>
                  <p className="text-xs font-mono uppercase tracking-widest text-white/50 mb-2">
                    {isFa ? 'وضعیت همکاری' : 'Availability'}
                  </p>
                  <p className="text-base text-white/90">
                    {isFa
                      ? 'آمادهٔ پذیرش پروژه‌های وب و همکاری تمام‌وقت'
                      : 'Available for freelance projects & full-time roles'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-2 text-sm text-white/75">
                  <a
                    href="https://github.com/Elyasforghani"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#ff5b00] transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/elyas-forghani-b4746b263/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#ff5b00] transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.instagram.com/elyasforghani.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#ff5b00] transition-colors"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 text-xs text-white/50 flex items-center justify-between">
              <span>&copy; {new Date().getFullYear()} Elyas Forghani</span>
              <span>Next.js &bull; TypeScript &bull; AI</span>
            </div>
          </div>
        </dialog>
      </header>
    </>
  )
}
