'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Copy, Check } from 'lucide-react'
import { Brief } from './Studio'
import { useLanguage } from '../context/LanguageContext'

export default function ContactSection({ children }) {
  const { isFa } = useLanguage()
  const [status, setStatus] = useState('')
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

  return (
    <>
      {children}

      {/* Dark Atmospheric Contact Banner + White Inquiry Card (Video Frames 01:02 - 01:05) */}
      <section id="contact" aria-label={isFa ? 'تماس' : 'Contact'} className="max-w-7xl mx-auto px-5 sm:px-8 pb-16">
        <div
          className="relative overflow-hidden bg-[#0e0e0e] text-white p-6 sm:p-10 lg:p-14"
          style={{
            backgroundImage:
              'radial-gradient(circle at 75% 30%, rgba(255, 91, 0, 0.42) 0%, rgba(14, 14, 14, 0.96) 62%)',
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Crisp White Brief Card */}
            <div className="lg:col-span-5 bg-white text-[#111111] shadow-2xl">
              <div className="bg-[#ff5b00] text-white px-6 py-4 flex items-center justify-between">
                <span className={`font-bold text-sm ${isFa ? 'fa-text' : ''}`}>
                  {isFa ? 'الیاس®' : 'Elyas®'}
                </span>
                <span className="text-[11px] font-mono uppercase tracking-wider text-white/90">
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
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-white/75">
                <span className="w-2 h-2 rounded-full bg-[#ff5b00]" aria-hidden="true" />
                <span>{isFa ? 'شروع همکاری' : 'START A PROJECT'}</span>
              </div>

              <h2
                className={`font-syne font-extrabold uppercase tracking-tight leading-[0.98] text-white ${
                  isFa ? 'fa-text text-3xl sm:text-5xl leading-[1.2]' : 'text-4xl sm:text-6xl'
                }`}
              >
                {isFa ? 'بیایید با هم بسازیم' : "LET'S CREATE TOGETHER"}
              </h2>

              <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-lg">
                {isFa
                  ? 'برای سفارش طراحی سایت، فروشگاه اینترنتی یا همکاری، فرم را پر کنید یا مستقیم ایمیل بزنید. معمولاً کمتر از ۲۴ ساعت پاسخ می‌دهم.'
                  : 'Tell me about your website, online store, or product idea. Fill out the brief or reach out directly — I usually reply within 24 hours.'}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`mailto:${email}`}
                  dir="ltr"
                  className="inline-flex items-center gap-2 bg-[#ff5b00] hover:bg-[#ff7326] text-white px-5 py-3 text-xs sm:text-sm font-mono transition-colors"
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

              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-white/70">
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

      {/* Clean Light Footer with Giant Wordmark (Video Frames 01:06 - 01:08) */}
      <footer className="bg-[#f4f4f2] text-[#111111] border-t border-[#e5e5e3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div
              dir={isFa ? 'rtl' : 'ltr'}
              className={`lg:col-span-4 space-y-4 ${isFa ? 'fa-text' : ''}`}
            >
              <p className="text-sm text-[#555555] leading-relaxed max-w-xs">
                {isFa
                  ? 'توسعه‌دهندهٔ فول‌استک و متخصص هوش مصنوعی؛ ساخت وب‌سایت‌ها و فروشگاه‌های سریع و ماندگار.'
                  : 'Full-stack developer & AI specialist crafting fast, bilingual websites and online stores.'}
              </p>
              <a
                href={`mailto:${email}`}
                dir="ltr"
                className="inline-block text-sm font-semibold text-[#111111] hover:text-[#ff5b00] transition-colors"
              >
                {email}
              </a>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 gap-8 text-sm">
              <div
                dir={isFa ? 'rtl' : 'ltr'}
                className={`space-y-2 ${isFa ? 'fa-text' : ''}`}
              >
                <span className="block text-xs font-mono uppercase tracking-wider text-[#767676] mb-3">
                  {isFa ? 'صفحات' : 'Navigation'}
                </span>
                <Link href="/" className="block hover:text-[#ff5b00] transition-colors">
                  {isFa ? 'خانه' : 'Home'}
                </Link>
                <Link href="/works" className="block hover:text-[#ff5b00] transition-colors">
                  {isFa ? 'پروژه‌ها' : 'Work'}
                </Link>
                <Link href="/about" className="block hover:text-[#ff5b00] transition-colors">
                  {isFa ? 'درباره' : 'About'}
                </Link>
                <Link href="/#contact" className="block hover:text-[#ff5b00] transition-colors">
                  {isFa ? 'تماس' : 'Contact'}
                </Link>
              </div>

              <div
                dir={isFa ? 'rtl' : 'ltr'}
                className={`space-y-2 ${isFa ? 'fa-text' : ''}`}
              >
                <span className="block text-xs font-mono uppercase tracking-wider text-[#767676] mb-3">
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

            <div className="lg:col-span-4 lg:text-right">
              <a
                href="#main-content"
                aria-label={isFa ? 'بازگشت به بالا' : 'Back to top'}
                className="inline-block font-syne font-black tracking-tighter text-5xl sm:text-6xl lg:text-7xl text-[#111111] hover:text-[#ff5b00] transition-colors"
              >
                Elyas<sup className="text-2xl sm:text-3xl font-bold">&reg;</sup>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Thin Black Bar */}
        <div className="bg-[#0e0e0e] text-white/70 text-xs py-3.5 px-5 sm:px-8">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
            <span dir={isFa ? 'rtl' : 'ltr'} className={isFa ? 'fa-text' : ''}>
              &copy; {new Date().getFullYear()} {isFa ? 'الیاس فرقانی' : 'Elyas Forghani'}
            </span>
            <a href="#main-content" className="hover:text-white transition-colors">
              {isFa ? 'بازگشت به بالا ↑' : 'Back to top ↑'}
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
