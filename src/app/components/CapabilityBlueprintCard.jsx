'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Globe, ShoppingBag, Database, Cpu, ShieldCheck, Layers } from 'lucide-react'

const COMMERCE_STEPS = [
  ['01', 'Catalog', 'دسته‌بندی'],
  ['02', 'Cart', 'سبد خرید'],
  ['03', 'OTP Auth', 'ورود پیامکی'],
  ['04', 'Admin CMS', 'پنل مدیریت'],
]

const STACK_LAYERS = [
  {
    icon: Layers,
    layer: 'Client UI',
    faLayer: 'رابط کاربری',
    detail: 'Next.js 16 & React 19',
    tag: 'RSC / SSR',
  },
  {
    icon: ShieldCheck,
    layer: 'API & Auth',
    faLayer: 'امنیت و API',
    detail: 'OTP, Sessions & Rate Limits',
    tag: 'REST / Auth',
  },
  {
    icon: Database,
    layer: 'Data Layer',
    faLayer: 'پایگاه داده',
    detail: 'PostgreSQL, Prisma & Redis',
    tag: 'ACID SQL',
  },
  {
    icon: Cpu,
    layer: 'AI Workflows',
    faLayer: 'هوش مصنوعی',
    detail: 'LLM Pipelines & Automation',
    tag: 'Streaming',
  },
]

function BilingualBlueprint({ isFa }) {
  const [dirMode, setDirMode] = useState(isFa ? 'fa' : 'en')
  const rtl = dirMode === 'fa'

  return (
    <div className="space-y-4">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-white/65">
          <Globe className="w-3.5 h-3.5 text-[#ff5b00]" aria-hidden="true" />
          <span>{isFa ? '۰۱ / معماری دوزبانه' : '01 / BILINGUAL ARCHITECTURE'}</span>
        </span>

        <div
          role="group"
          aria-label="Preview direction"
          className="inline-flex border border-white/15 bg-[#0a0a0a] p-0.5"
        >
          <button
            type="button"
            aria-pressed={!rtl}
            onClick={() => setDirMode('en')}
            className={`px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
              !rtl ? 'bg-[#ff5b00] text-white' : 'text-white/60 hover:text-white'
            }`}
          >
            EN &middot; LTR
          </button>
          <button
            type="button"
            aria-pressed={rtl}
            onClick={() => setDirMode('fa')}
            className={`px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
              rtl ? 'bg-[#ff5b00] text-white' : 'text-white/60 hover:text-white'
            }`}
          >
            FA &middot; RTL
          </button>
        </div>
      </div>

      {/* Live Mini Browser Preview */}
      <div className="bg-[#0a0a0a] border border-white/10 overflow-hidden">
        <div className="px-3.5 py-2 border-b border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-[#ff5b00]/80" />
          </div>
          <span dir="ltr" className="text-[10px] font-mono text-white/45">
            {rtl ? 'dir="rtl" · Estedad Variable' : 'dir="ltr" · Inter Variable'}
          </span>
        </div>

        <div
          dir={rtl ? 'rtl' : 'ltr'}
          className={`p-4 sm:p-5 space-y-5 transition-all ${rtl ? 'fa-text' : ''}`}
        >
          {/* Mini Nav */}
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10 text-xs">
            <span className="font-bold text-white">
              {rtl ? 'بیت®' : 'Brand®'}
            </span>
            <div className="flex items-center gap-4 text-[11px] text-white/60">
              <span>{rtl ? 'فروشگاه' : 'Storefront'}</span>
              <span>{rtl ? 'درباره' : 'About'}</span>
              <span>{rtl ? 'تماس' : 'Contact'}</span>
            </div>
          </div>

          {/* Mini Content */}
          <div className="space-y-2.5 max-w-md">
            <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#ff5b00]">
              {rtl ? 'چیدمان بومی راست‌چین' : 'NATIVE LTR / RTL SYSTEM'}
            </p>
            <h4 className="text-lg sm:text-xl font-bold text-white leading-snug">
              {rtl
                ? 'یک سیستم طراحی واحد، خوانا در فارسی و انگلیسی.'
                : 'One design system, equally sharp in English and Persian.'}
            </h4>
            <p className="text-xs text-white/55 leading-relaxed">
              {rtl
                ? 'تنظیم خودکار جهت، فاصله حروف و فونت‌های محلی بدون به‌هم‌ریختگی چیدمان.'
                : 'Direction, tracking, and self-hosted fonts switch cleanly without flipping the layout.'}
            </p>
          </div>
        </div>
      </div>

      {/* 3-Column Spec Footer */}
      <div className="grid grid-cols-3 gap-2.5">
        {[
          ['SSR / SEO', 'Next.js App Router'],
          ['Fonts', 'Self-Hosted WOFF2'],
          ['Layouts', 'Mobile-First'],
        ].map(([k, v]) => (
          <div key={k} className="bg-[#0a0a0a] border border-white/10 p-3">
            <span className="block text-[10px] font-mono uppercase tracking-wider text-[#ff5b00]">
              {k}
            </span>
            <span className="block text-[11px] text-white/80 mt-0.5 leading-snug">
              {v}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom Case Study Link */}
      <div
        dir={isFa ? 'rtl' : 'ltr'}
        className={`pt-2 border-t border-white/10 flex items-center justify-between gap-3 ${
          isFa ? 'fa-text' : ''
        }`}
      >
        <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-white/50">
          {isFa ? 'نمونهٔ اجرایی: بیت موسوی' : 'LIVE EXAMPLE · BAYT MOUSAVI'}
        </span>
        <Link
          href="/works/bayt-mousavi"
          className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-[#ff5b00] hover:text-white transition-colors whitespace-nowrap"
        >
          <span>{isFa ? 'بررسی پروژه' : 'Bayt Mousavi Case Study'}</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}

function CommerceBlueprint({ isFa }) {
  return (
    <div className="space-y-4">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-white/65">
          <ShoppingBag className="w-3.5 h-3.5 text-[#ff5b00]" aria-hidden="true" />
          <span>{isFa ? '۰۲ / ساختار فروشگاه' : '02 / COMMERCE PIPELINE'}</span>
        </span>
        <span className="px-2.5 py-0.5 border border-[#ff5b00]/40 bg-[#ff5b00]/10 text-[10px] font-mono uppercase tracking-wider text-[#ff5b00]">
          END-TO-END
        </span>
      </div>

      {/* 4-Step Pipeline Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {COMMERCE_STEPS.map(([num, en, fa]) => (
          <div
            key={num}
            dir={isFa ? 'rtl' : 'ltr'}
            className={`bg-[#0a0a0a] border border-white/10 px-3 py-2.5 flex flex-col gap-1 ${
              isFa ? 'fa-text' : ''
            }`}
          >
            <span dir="ltr" className="text-[10px] font-mono text-[#ff5b00]">
              {num}
            </span>
            <span className="text-xs font-semibold text-white whitespace-nowrap">
              {isFa ? fa : en}
            </span>
          </div>
        ))}
      </div>

      {/* Behind-the-Scenes CMS Preview (not featured in Section 02) */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-[#0a0a0a]">
        <Image
          src="/images/projects/gpm-magazine-admin.jpg"
          alt={isFa ? 'پنل مدیریت مجله و محتوای GPM Studio' : 'GPM Studio Content & Magazine Admin CMS'}
          fill
          sizes="(max-width: 1024px) 92vw, 45vw"
          className="object-cover object-top"
        />
      </div>

      {/* Bottom Case Study Link */}
      <div
        dir={isFa ? 'rtl' : 'ltr'}
        className={`pt-2 border-t border-white/10 flex items-center justify-between gap-3 ${
          isFa ? 'fa-text' : ''
        }`}
      >
        <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-white/50 truncate">
          {isFa ? 'GPM STUDIO · پنل مدیریت محتوا و عملیات' : 'GPM STUDIO · CONTENT & OPERATIONS CMS'}
        </span>
        <Link
          href="/works/gpm-studio"
          className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-[#ff5b00] hover:text-white transition-colors whitespace-nowrap shrink-0"
        >
          <span>{isFa ? 'بررسی پروژه' : 'Case Study'}</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}

function SystemBlueprint({ isFa }) {
  const [view, setView] = useState('stack')

  return (
    <div className="space-y-4">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-white/65">
          <Database className="w-3.5 h-3.5 text-[#ff5b00]" aria-hidden="true" />
          <span>{isFa ? '۰۳ / معماری سیستم' : '03 / SYSTEM ARCHITECTURE'}</span>
        </span>

        <div
          role="group"
          aria-label={isFa ? 'تغییر نمای معماری' : 'Switch architecture view'}
          className="inline-flex border border-white/15 bg-[#0a0a0a] p-0.5"
        >
          <button
            type="button"
            aria-pressed={view === 'stack'}
            onClick={() => setView('stack')}
            className={`px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
              view === 'stack' ? 'bg-[#ff5b00] text-white' : 'text-white/60 hover:text-white'
            } ${isFa ? 'fa-text' : ''}`}
          >
            {isFa ? 'دیاگرام سیستم' : 'Stack Diagram'}
          </button>
          <button
            type="button"
            aria-pressed={view === 'auth'}
            onClick={() => setView('auth')}
            className={`px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
              view === 'auth' ? 'bg-[#ff5b00] text-white' : 'text-white/60 hover:text-white'
            } ${isFa ? 'fa-text' : ''}`}
          >
            {isFa ? 'صفحات ورود' : 'Auth Flows'}
          </button>
        </div>
      </div>

      {view === 'stack' ? (
        <div className="space-y-2.5 py-1">
          {STACK_LAYERS.map((row, idx) => {
            const Icon = row.icon
            return (
              <div
                key={row.layer}
                dir={isFa ? 'rtl' : 'ltr'}
                className={`bg-[#0a0a0a] border border-white/10 hover:border-[#ff5b00]/45 transition-colors px-4 py-3.5 flex items-center justify-between gap-4 ${
                  isFa ? 'fa-text' : ''
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-8 h-8 rounded bg-white/[0.04] border border-white/10 grid place-items-center shrink-0">
                    <Icon className="w-4 h-4 text-[#ff5b00]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#ff5b00]" aria-hidden="true" />
                      <span className="text-xs font-semibold text-white">
                        {isFa ? row.faLayer : row.layer}
                      </span>
                      <span dir="ltr" className="text-[10px] font-mono text-white/35">
                        L{idx + 1}
                      </span>
                    </div>
                    <p dir="ltr" className="text-[11px] font-mono text-white/55 truncate mt-0.5">
                      {row.detail}
                    </p>
                  </div>
                </div>

                <span
                  dir="ltr"
                  className="px-2 py-0.5 bg-white/[0.04] border border-white/10 text-[10px] font-mono text-white/75 shrink-0"
                >
                  {row.tag}
                </span>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <figure className="space-y-2">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-[#0a0a0a]">
              <Image
                src="/images/projects/kazhro-login.jpg"
                alt={isFa ? 'صفحه ورود کژرو' : 'Kazhro Login Flow'}
                fill
                sizes="(max-width: 640px) 90vw, 24vw"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="text-[10px] font-mono uppercase tracking-wider text-white/55">
              Kazhro &middot; Password &amp; OTP
            </figcaption>
          </figure>
          <figure className="space-y-2">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-[#0a0a0a]">
              <Image
                src="/images/projects/gpm-login.jpg"
                alt={isFa ? 'صفحه ورود GPM Studio' : 'GPM Studio OTP Login'}
                fill
                sizes="(max-width: 640px) 90vw, 24vw"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="text-[10px] font-mono uppercase tracking-wider text-white/55">
              GPM Studio &middot; SMS OTP
            </figcaption>
          </figure>
        </div>
      )}

      {/* Bottom Case Study Link */}
      <div
        dir={isFa ? 'rtl' : 'ltr'}
        className={`pt-2 border-t border-white/10 flex items-center justify-between gap-3 ${
          isFa ? 'fa-text' : ''
        }`}
      >
        <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-white/50 truncate">
          {isFa ? 'نمونهٔ اجرایی: کژرو' : 'FULL-STACK EXAMPLE · KAZHRO'}
        </span>
        <Link
          href="/works/kazhro"
          className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-[#ff5b00] hover:text-white transition-colors whitespace-nowrap shrink-0"
        >
          <span>{isFa ? 'بررسی پروژه' : 'Kazhro Case Study'}</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}

export default function CapabilityBlueprintCard({ activeCap = 0, isFa = false }) {
  const reduce = useReducedMotion()

  return (
    <div className="bg-[#141414]/90 backdrop-blur-md border border-white/10 p-4 sm:p-6 shadow-2xl">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCap}
          initial={reduce ? false : { opacity: 0.25, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0.2, y: -6 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        >
          {activeCap === 0 ? (
            <BilingualBlueprint isFa={isFa} />
          ) : activeCap === 1 ? (
            <CommerceBlueprint isFa={isFa} />
          ) : (
            <SystemBlueprint isFa={isFa} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
