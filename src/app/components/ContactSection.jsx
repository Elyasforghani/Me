'use client'

import React, { useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Copy, Check } from 'lucide-react'
import { Brief } from './Studio'
import FooterStreetLampStage from './FooterStreetLampStage'
import { useLanguage } from '../context/LanguageContext'

export default function ContactSection({ children }) {
  const { isFa } = useLanguage()
  const [status, setStatus] = useState('')
  const bannerRef = useRef(null)
  const email = 'elyasfgidev@gmail.com'

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('done')
      setTimeout(() => setStatus(''), 2500)
    } catch {
      setStatus('manual')
    }
  }

  function handleBannerPointer(e) {
    if (!bannerRef.current) return
    const rect = bannerRef.current.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    bannerRef.current.style.setProperty('--mx', `${x.toFixed(1)}%`)
    bannerRef.current.style.setProperty('--my', `${y.toFixed(1)}%`)
  }

  return (
    <>
      {children}

      {/* 06 / Dark Atmospheric Contact Banner with Pointer-Tracking Glow + White Brief Card */}
      <section
        id="contact"
        aria-label={isFa ? 'تماس' : 'Contact'}
        className="max-w-7xl mx-auto px-5 sm:px-8 pb-12 sm:pb-20"
      >
        <div
          ref={bannerRef}
          onMouseMove={handleBannerPointer}
          className="relative overflow-hidden bg-[#0d0d0d] text-white p-5 sm:p-10 lg:p-14"
          style={{
            '--mx': '82%',
            '--my': '20%',
            backgroundImage:
              'radial-gradient(circle 520px at var(--mx) var(--my), rgba(255, 91, 0, 0.38) 0%, rgba(13, 13, 13, 0.96) 72%)',
          }}
        >
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Crisp White Brief Card */}
            <div className="lg:col-span-5 bg-white text-[#0d0d0d] shadow-2xl">
              <div className="bg-[#ff5b00] text-white px-6 py-3.5 flex items-center justify-between">
                <span className={`font-syne font-black text-sm ${isFa ? 'fa-text' : ''}`}>
                  {isFa ? 'الیاس®' : 'Elyas®'}
                </span>
                <span className="text-[11px] font-mono uppercase tracking-wider text-white/95">
                  {isFa ? 'فرم سفارش پروژه' : 'Project Brief'}
                </span>
              </div>
              <div className="p-6 sm:p-7" dir={isFa ? 'rtl' : 'ltr'}>
                <Brief email={email} />
              </div>
            </div>

            {/* Right: Bold Display CTA & Direct Channels */}
            <div
              dir={isFa ? 'rtl' : 'ltr'}
              className={`lg:col-span-7 space-y-6 ${isFa ? 'fa-text' : ''}`}
            >
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-white/75">
                <span className="w-2 h-2 rounded-full bg-[#ff5b00] shrink-0" aria-hidden="true" />
                <span>{isFa ? 'شروع همکاری' : 'START A PROJECT'}</span>
              </div>

              <h2
                className={`font-syne font-extrabold tracking-tight text-white ${
                  isFa
                    ? 'fa-text text-3xl sm:text-5xl leading-[1.2]'
                    : 'uppercase text-3xl sm:text-5xl lg:text-[3.5rem] leading-[0.96]'
                }`}
              >
                {isFa ? 'دربارهٔ پروژه‌تان بنویسید.' : 'HAVE A PROJECT IN MIND?'}
              </h2>

              <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-lg">
                {isFa
                  ? 'برای سفارش وب‌سایت، فروشگاه اینترنتی، داشبورد یا همکاری فول‌استک، فرم را پر کنید یا مستقیم ایمیل بزنید. پاسخ‌گویی زیر ۲۴ ساعت.'
                  : 'Available for custom websites, e-commerce stores, full-stack web apps, and AI workflows. I reply within 24 hours.'}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`mailto:${email}`}
                  dir="ltr"
                  className="inline-flex items-center gap-2 bg-[#ff5b00] hover:bg-[#ff6e20] text-white px-5 py-3 text-xs sm:text-sm font-mono transition-colors"
                >
                  <span>{email}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  aria-live="polite"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-4 py-3 text-xs font-mono transition-colors cursor-pointer"
                >
                  {status === 'done' ? (
                    <>
                      <Check className="w-4 h-4 text-[#ff5b00]" aria-hidden="true" />
                      <span>{isFa ? 'ایمیل کپی شد' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>{isFa ? 'کپی ایمیل' : 'Copy email'}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-white/75">
                <span>{isFa ? 'یا پیام مستقیم در:' : 'Or message directly:'}</span>
                <a
                  href="https://www.linkedin.com/in/elyas-forghani-b4746b263/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white hover:text-[#ff5b00] transition-colors underline underline-offset-4"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href="https://www.instagram.com/elyasforghani.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white hover:text-[#ff5b00] transition-colors underline underline-offset-4"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Light Footer + Monumental Edge-to-Edge ELYAS® Wordmark */}
      <footer className="bg-[#f5f4f0] text-[#0d0d0d] border-t border-[#e2e0da] overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-5 sm:pt-12 sm:pb-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-10 border-b border-[#e2e0da]">
            <div
              dir={isFa ? 'rtl' : 'ltr'}
              className={`md:col-span-4 space-y-2 ${isFa ? 'fa-text' : ''}`}
            >
              <p className="text-sm text-[#55534e] leading-relaxed max-w-xs">
                {isFa
                  ? 'توسعه‌دهندهٔ فول‌استک و متخصص هوش مصنوعی؛ ساخت وب‌سایت‌ها و فروشگاه‌های سریع و ماندگار.'
                  : 'Independent full-stack & AI developer crafting fast, bilingual digital experiences.'}
              </p>
              <a
                href={`mailto:${email}`}
                dir="ltr"
                className="inline-block text-sm font-medium text-[#0d0d0d] hover:text-[#ff5b00] transition-colors"
              >
                {email}
              </a>
            </div>

            <div className="md:col-span-4 grid grid-cols-2 gap-8 text-sm">
              <div dir={isFa ? 'rtl' : 'ltr'} className={`space-y-2 ${isFa ? 'fa-text' : ''}`}>
                <span className="block text-[11px] font-mono uppercase tracking-wider text-[#66645e] mb-2">
                  {isFa ? 'صفحات' : 'Navigation'}
                </span>
                <Link href="/works" className="block hover:text-[#ff5b00] transition-colors">
                  {isFa ? 'پروژه‌ها' : 'Work'}
                </Link>
                <Link href="/#services" className="block hover:text-[#ff5b00] transition-colors">
                  {isFa ? 'خدمات' : 'Services'}
                </Link>
                <Link href="/about" className="block hover:text-[#ff5b00] transition-colors">
                  {isFa ? 'درباره' : 'About'}
                </Link>
                <Link href="/#contact" className="block hover:text-[#ff5b00] transition-colors">
                  {isFa ? 'تماس' : 'Contact'}
                </Link>
              </div>

              <div dir={isFa ? 'rtl' : 'ltr'} className={`space-y-2 ${isFa ? 'fa-text' : ''}`}>
                <span className="block text-[11px] font-mono uppercase tracking-wider text-[#66645e] mb-2">
                  {isFa ? 'شبکه‌ها' : 'Socials'}
                </span>
                <a
                  href="https://github.com/Elyasforghani"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#ff5b00] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <br />
                <a
                  href="https://www.linkedin.com/in/elyas-forghani-b4746b263/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#ff5b00] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <br />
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

            <div className="md:col-span-4 md:text-right text-xs font-mono text-[#66645e] space-y-2">
              <p dir={isFa ? 'rtl' : 'ltr'} className={isFa ? 'fa-text' : ''}>
                &copy; {new Date().getFullYear()} {isFa ? 'الیاس فرقانی' : 'Elyas Forghani'}
              </p>
              <a
                href="#main-content"
                className="inline-block text-[#0d0d0d] hover:text-[#ff5b00] transition-colors"
              >
                {isFa ? 'بازگشت به بالا ↑' : 'Back to top ↑'}
              </a>
            </div>
          </div>
        </div>

        {/* Monumental Edge-to-Edge Display Wordmark + OpenPeeps Crowd + Street Lamp */}
        <FooterStreetLampStage isFa={isFa} />
      </footer>
    </>
  )
}
