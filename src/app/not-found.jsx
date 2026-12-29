'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Info } from 'lucide-react'
import Header from './components/Header'
import { useLanguage } from './context/LanguageContext'

const easeCurve = [0.43, 0.13, 0.23, 0.96]

const containerVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: easeCurve,
      delayChildren: 0.08,
      staggerChildren: 0.09,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeCurve },
  },
}

const numberVariants = {
  hidden: (direction) => ({
    opacity: 0,
    x: direction * 44,
    y: 16,
    rotate: direction * 6,
  }),
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    rotate: 0,
    transition: { duration: 0.8, ease: easeCurve },
  },
}

function EditorialGhost({ isSpooked, reduced }) {
  return (
    <svg
      viewBox="0 0 120 132"
      className="w-[88px] h-[96px] sm:w-[120px] sm:h-[132px] md:w-[144px] md:h-[158px] overflow-visible select-none"
      role="img"
      aria-label="Ghost illustration"
    >
      {/* Ghost body */}
      <path
        d="M60 10C32.4 10 14 30.8 14 59v52c0 4.2 5.2 6.2 8 3l9.2-10.2c2.2-2.4 6-2.4 8.2 0l6.8 7.5c2.4 2.6 6.4 2.6 8.8 0l5-5.5 5 5.5c2.4 2.6 6.4 2.6 8.8 0l6.8-7.5c2.2-2.4 6-2.4 8.2 0l9.2 10.2c2.8 3.2 8 1.2 8-3V59C106 30.8 87.6 10 60 10Z"
        fill="#ffffff"
        stroke="#0d0d0d"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />

      {/* Subtle architectural highlight stripe */}
      <path
        d="M30 44c2.8-13.5 11.4-22 23.5-24"
        fill="none"
        stroke="#e2e0da"
        strokeWidth="3"
        strokeLinecap="square"
      />

      {/* Editorial orange tag dot on top right */}
      <rect x="82" y="20" width="8" height="8" fill="#ff5b00" />

      {/* Eyes — shift expression on click */}
      <motion.g
        animate={reduced ? undefined : { scaleY: isSpooked ? 1.25 : 1 }}
        transition={{ duration: 0.2 }}
        style={{ transformOrigin: '60px 58px' }}
      >
        <ellipse
          cx="44"
          cy="58"
          rx={isSpooked ? '6.5' : '5.5'}
          ry={isSpooked ? '9' : '7.5'}
          fill="#0d0d0d"
        />
        <ellipse
          cx="76"
          cy="58"
          rx={isSpooked ? '6.5' : '5.5'}
          ry={isSpooked ? '9' : '7.5'}
          fill="#0d0d0d"
        />
        <rect x="41.5" y="53" width="3" height="3" fill="#ffffff" />
        <rect x="73.5" y="53" width="3" height="3" fill="#ffffff" />
      </motion.g>

      {/* Cheeks */}
      <rect x="30" y="69" width="8" height="4" fill="#ff5b00" opacity="0.28" />
      <rect x="82" y="69" width="8" height="4" fill="#ff5b00" opacity="0.28" />

      {/* Mouth */}
      {isSpooked ? (
        <ellipse cx="60" cy="79" rx="6" ry="8" fill="#ff5b00" />
      ) : (
        <path
          d="M52 76c2.2 4 5 5.6 8 5.6s5.8-1.6 8-5.6"
          fill="none"
          stroke="#0d0d0d"
          strokeWidth="3"
          strokeLinecap="round"
        />
      )}
    </svg>
  )
}

export default function NotFound() {
  const { isFa } = useLanguage()
  const shouldReduceMotion = useReducedMotion()
  const [showInfo, setShowInfo] = useState(false)
  const [isSpooked, setIsSpooked] = useState(false)
  const [spookCount, setSpookCount] = useState(0)
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleGhostClick = () => {
    setIsSpooked(true)
    setSpookCount((c) => c + 1)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setIsSpooked(false), 1100)
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f4f0] text-[#0d0d0d]">
      <Header />

      <main
        id="main-content"
        className="relative flex-1 flex flex-col items-center justify-center px-5 sm:px-8 py-14 sm:py-20 overflow-hidden"
      >
        {/* Subtle architectural grid backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(13,13,13,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(13,13,13,0.045) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage:
              'radial-gradient(circle at center, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 72%)',
            WebkitMaskImage:
              'radial-gradient(circle at center, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 72%)',
          }}
        />

        <motion.div
          className="relative z-10 w-full max-w-2xl text-center"
          variants={containerVariants}
          initial={shouldReduceMotion ? 'visible' : 'hidden'}
          animate="visible"
        >
          {/* Eyebrow */}
          <motion.div
            variants={itemVariants}
            dir={isFa ? 'rtl' : 'ltr'}
            className={`inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#55534e] mb-8 ${
              isFa ? 'fa-text' : ''
            }`}
          >
            <span
              className="w-2 h-2 bg-[#ff5b00] shrink-0"
              aria-hidden="true"
            />
            <span>{isFa ? '۴۰۴ / صفحه پیدا نشد' : '404 / SIGNAL LOST'}</span>
          </motion.div>

          {/* 4 [Ghost] 4 Centerpiece — always LTR so numerals never flip */}
          <div
            dir="ltr"
            className="flex items-center justify-center gap-3 sm:gap-6 md:gap-8 mb-8 sm:mb-10"
          >
            <motion.span
              className="font-display font-black text-[88px] sm:text-[136px] md:text-[168px] leading-none tracking-[-0.05em] text-[#0d0d0d] select-none"
              variants={numberVariants}
              custom={-1}
            >
              4
            </motion.span>

            <div className="relative flex flex-col items-center">
              <AnimatePresence>
                {isSpooked && (
                  <motion.div
                    key={spookCount}
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: -8, scale: 1 }}
                    exit={{ opacity: 0, y: -18, scale: 0.92 }}
                    transition={{ duration: 0.28, ease: easeCurve }}
                    dir={isFa ? 'rtl' : 'ltr'}
                    className={`pointer-events-none absolute -top-9 sm:-top-11 bg-[#ff5b00] text-white px-2.5 py-1 text-[11px] font-mono uppercase tracking-[0.08em] font-semibold whitespace-nowrap ${
                      isFa ? 'fa-text' : ''
                    }`}
                  >
                    {isFa ? 'بوو!' : 'BOO!'}
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                type="button"
                onClick={handleGhostClick}
                aria-label={isFa ? 'ضربه بزن به روح' : 'Tap the ghost'}
                className="relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff5b00] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f5f4f0]"
                initial={
                  shouldReduceMotion
                    ? { scale: 1, opacity: 1, y: 0, rotate: 0 }
                    : { scale: 0.8, opacity: 0, y: 16, rotate: -6 }
                }
                animate={
                  shouldReduceMotion
                    ? { scale: 1, opacity: 1, y: 0, rotate: 0 }
                    : {
                        scale: 1,
                        opacity: 1,
                        y: [-6, 6],
                        rotate: isSpooked ? [0, -8, 8, -4, 0] : 0,
                        transition: {
                          scale: { duration: 0.6, ease: easeCurve },
                          opacity: { duration: 0.6, ease: easeCurve },
                          y: {
                            duration: 2.2,
                            ease: 'easeInOut',
                            repeat: Infinity,
                            repeatType: 'reverse',
                          },
                          rotate: isSpooked
                            ? { duration: 0.45, ease: 'easeInOut' }
                            : { duration: 0.3 },
                        },
                      }
                }
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                        scale: 1.08,
                        rotate: [0, -5, 5, -3, 0],
                        transition: {
                          scale: { duration: 0.25, ease: easeCurve },
                          rotate: {
                            duration: 1.6,
                            ease: 'easeInOut',
                            repeat: Infinity,
                            repeatType: 'reverse',
                          },
                        },
                      }
                }
                whileTap={{ scale: 0.94 }}
              >
                <EditorialGhost
                  isSpooked={isSpooked}
                  reduced={!!shouldReduceMotion}
                />
              </motion.button>

              {/* Soft animated floor shadow */}
              <motion.div
                aria-hidden="true"
                className="w-16 sm:w-24 h-2.5 bg-[#0d0d0d]/15 mt-2 blur-[3px]"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : {
                        scaleX: [1.06, 0.8],
                        opacity: [0.22, 0.1],
                        transition: {
                          duration: 2.2,
                          ease: 'easeInOut',
                          repeat: Infinity,
                          repeatType: 'reverse',
                        },
                      }
                }
              />
            </div>

            <motion.span
              className="font-display font-black text-[88px] sm:text-[136px] md:text-[168px] leading-none tracking-[-0.05em] text-[#0d0d0d] select-none"
              variants={numberVariants}
              custom={1}
            >
              4
            </motion.span>
          </div>

          {/* Headline & Copy */}
          <motion.div
            variants={itemVariants}
            dir={isFa ? 'rtl' : 'ltr'}
            className={isFa ? 'fa-text' : ''}
          >
            <h1
              className={`font-display font-black tracking-[-0.03em] text-[#0d0d0d] mb-3 sm:mb-4 ${
                isFa
                  ? 'text-3xl sm:text-5xl leading-[1.2]'
                  : 'uppercase text-3xl sm:text-5xl leading-[0.98]'
              }`}
            >
              {isFa ? 'بوو! این صفحه غیبش زده.' : 'Boo! Page missing.'}
            </h1>

            <p className="text-base sm:text-lg text-[#55534e] leading-relaxed max-w-lg mx-auto mb-8 sm:mb-10">
              {isFa
                ? 'به نظر می‌رسد این صفحه مثل روح ناپدید شده است — آدرس را دوباره بررسی کن یا به بخش‌های اصلی برگرد.'
                : "Whoops! This page must be a ghost — it moved, was deleted, or never existed in the first place."}
            </p>
          </motion.div>

          {/* Actions — sharp rectangular editorial buttons */}
          <motion.div
            variants={itemVariants}
            dir={isFa ? 'rtl' : 'ltr'}
            className={`flex flex-wrap items-center justify-center gap-3 ${
              isFa ? 'fa-text' : ''
            }`}
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-[#0d0d0d] hover:bg-[#ff5b00] text-white px-6 py-3.5 text-sm font-medium transition-colors"
            >
              <ArrowLeft
                className={`w-4 h-4 ${isFa ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
              <span>{isFa ? 'بازگشت به خانه' : 'Back to home'}</span>
            </Link>

            <Link
              href="/works"
              className="inline-flex items-center gap-2 bg-white border border-[#d6d3cb] hover:border-[#0d0d0d] text-[#0d0d0d] px-6 py-3.5 text-sm font-medium transition-colors"
            >
              <span>{isFa ? 'مشاهدهٔ پروژه‌ها' : 'Explore projects'}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </motion.div>

          {/* Interactive "What does 404 mean?" reveal */}
          <motion.div variants={itemVariants} className="mt-10 sm:mt-12">
            <button
              type="button"
              onClick={() => setShowInfo((v) => !v)}
              aria-expanded={showInfo}
              dir={isFa ? 'rtl' : 'ltr'}
              className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono text-[#55534e] hover:text-[#0d0d0d] underline underline-offset-4 decoration-[#d6d3cb] hover:decoration-[#ff5b00] transition-colors cursor-pointer ${
                isFa ? 'fa-text' : ''
              }`}
            >
              <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {isFa ? 'خطای ۴۰۴ یعنی چه؟' : 'What does 404 mean?'}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {showInfo && (
                <motion.div
                  initial={{ opacity: 0, y: 10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: 6, height: 0 }}
                  transition={{ duration: 0.3, ease: easeCurve }}
                  className="overflow-hidden"
                >
                  <div
                    dir={isFa ? 'rtl' : 'ltr'}
                    className={`mt-4 mx-auto max-w-md bg-white border border-[#e2e0da] p-5 text-sm text-[#44423e] leading-relaxed ${
                      isFa ? 'fa-text text-right' : 'text-left'
                    }`}
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#ff5b00] mb-1.5">
                      {isFa ? 'کد وضعیت HTTP' : 'HTTP STATUS CODE'}
                    </p>
                    <p>
                      {isFa
                        ? 'کد ۴۰۴ یعنی سرور پاسخ می‌دهد، اما در این آدرس صفحه‌ای وجود ندارد. معمولاً به دلیل تایپ اشتباه لینک یا جابه‌جایی صفحه اتفاق می‌افتد.'
                        : 'HTTP 404 means the server is online and reachable, but no page exists at this URL — usually from a mistyped link or a page that was moved.'}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </main>

      {/* Minimal editorial footer strip */}
      <footer
        id="contact"
        className="border-t border-[#e2e0da] px-5 sm:px-8 py-5 text-xs font-mono text-[#55534e]"
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <a
            href="mailto:elyasfgidev@gmail.com"
            className="hover:text-[#ff5b00] transition-colors"
          >
            elyasfgidev@gmail.com
          </a>
          <div className="flex items-center gap-5">
            <Link href="/about" className="hover:text-[#0d0d0d] transition-colors">
              {isFa ? 'دربارهٔ من' : 'About'}
            </Link>
            <Link href="/works" className="hover:text-[#0d0d0d] transition-colors">
              {isFa ? 'پروژه‌ها' : 'Works'}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
