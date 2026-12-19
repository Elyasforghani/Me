'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { PROJECTS } from '../../data/projects'
import Header from './Header'
import ContactSection from './ContactSection'
import { useLanguage } from '../context/LanguageContext'

const caseStudies = {
  atelier: {
    en: 'Two languages, one layout',
    fa: 'دو زبان، یک چیدمان',
  },
  weather: {
    en: 'A forecast at a glance',
    fa: 'هوا در یک نگاه',
  },
  'hopechurch-tailwind': {
    en: 'Planning a first visit',
    fa: 'برنامه‌ریزی برای اولین بازدید',
  },
  'parallax-portfolio': {
    en: 'Keeping the foreground readable',
    fa: 'خوانایی لایهٔ جلو',
  },
  'gpm-studio': {
    en: 'From character to catalog',
    fa: 'از شخصیت تا مجموعه',
  },
  'bayt-mousavi': {
    en: 'One site, two languages',
    fa: 'یک وب‌سایت، دو زبان',
  },
}

const decisions = {
  'bayt-mousavi': [
    [
      'Travelers need to compare stays before contacting a host.',
      'I organized the Persian and Arabic pages around the same two actions, browsing stays and contacting the host.',
      'Switch languages and compare the navigation and booking links below.',
    ],
    [
      'مسافر پیش از تماس با میزبان باید بتواند اقامتگاه‌ها را مقایسه کند.',
      'صفحات فارسی و عربی را حول دو کار اصلی چیدم، دیدن اقامتگاه‌ها و تماس با میزبان.',
      'جای منو و پیوند اقامتگاه‌ها را در دو نسخه مقایسه کنید.',
    ],
  ],
  'gpm-studio': [
    [
      'Some collectors search by character. Others come for a particular kind of card.',
      'I connected the character showcase and category catalog to the same shopping flow.',
      'Switch from the storefront to the catalog to see both entry points.',
    ],
    [
      'بعضی خریداران شخصیت محبوبشان را می‌شناسند و بعضی نوع کارت را.',
      'معرفی شخصیت‌ها و دسته‌بندی محصولات را به مسیر خرید مشترکی وصل کردم.',
      'بین ویترین و دسته‌بندی‌ها جابه‌جا شوید و دو مسیر را ببینید.',
    ],
  ],
  weather: [
    [
      'A new city brings a different set of readings.',
      'I separated the asynchronous request from the cards that display the response.',
      'Search for two cities and compare the temperature, humidity and wind.',
    ],
    [
      'با تغییر شهر، همهٔ داده‌های هواشناسی تغییر می‌کنند.',
      'دریافت داده را از کارت‌های نمایش نتیجه جدا کردم.',
      'دو شهر را جست‌وجو کنید و دما، رطوبت و باد را مقایسه کنید.',
    ],
  ],
  'hopechurch-tailwind': [
    [
      'Visitors on their phones need directions as well as meeting times.',
      'I used Tailwind breakpoints to reflow the schedule, sermon library and map.',
      'Compare the service schedule at phone and desktop widths.',
    ],
    [
      'بازدیدکننده روی موبایل هم زمان مراسم را می‌خواهد و هم مسیر رسیدن را.',
      'با تنظیم چیدمان در اندازه‌های مختلف، برنامه، سخنرانی‌ها و نقشه را برای موبایل آماده کردم.',
      'برنامهٔ مراسم را در موبایل و دسکتاپ مقایسه کنید.',
    ],
  ],
  'parallax-portfolio': [
    [
      'Scrolling has to control motion without losing the reading position.',
      'I tied layer movement to scroll progress using GSAP and Lenis.',
      'Scroll slowly and then reverse direction to follow the layers.',
    ],
    [
      'هنگام حرکت لایه‌ها نباید جای متن گم شود.',
      'با استفاده از GSAP و Lenis حرکت لایه‌ها را به میزان اسکرول پیوند دادم.',
      'آهسته اسکرول کنید و جهت را تغییر دهید تا حرکت لایه‌ها را ببینید.',
    ],
  ],
  atelier: [
    [
      'Long labels need room when visitors switch languages.',
      'I kept navigation in place and tuned the Persian headings separately using Vazirmatn.',
      'Switch languages and try the service selector on a phone.',
    ],
    [
      'طول متن با تغییر زبان عوض می‌شود.',
      'جای منو را ثابت نگه داشتم و اندازهٔ تیترهای فارسی را با فونت وزیرمتن تنظیم کردم.',
      'زبان سایت را عوض کنید و بخش خدمات را روی موبایل امتحان کنید.',
    ],
  ],
}

export default function ProjectDetail({ project: p }) {
  const { isFa } = useLanguage()
  const i = PROJECTS.findIndex((item) => item.slug === p.slug)
  const next = PROJECTS[(i + 1) % PROJECTS.length]
  const study = caseStudies[p.slug]?.[isFa ? 'fa' : 'en']
  const steps = decisions[p.slug]?.[isFa ? 1 : 0]
  const stepLabels = isFa
    ? ['مسئله', 'نقش من', 'امتحان کنید']
    : ['Challenge', 'My contribution', 'Try it']
  const soon = p.slug === 'kazhro'
  const title = isFa ? p.faTitle : p.title
  const idx = String(Math.max(i, 0) + 1).padStart(2, '0')

  return (
    <div className="min-h-screen bg-[#f5f4f0] text-[#0d0d0d]">
      <Header />

      <main
        id="main-content"
        className="bg-[#f5f4f0] text-[#0d0d0d] pt-8 sm:pt-14 pb-14 sm:pb-24"
      >
        {/* Hero Case Poster */}
        <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-12 sm:pb-16 border-b border-[#e2e0da]">
          <Link
            href="/works"
            className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono text-[#55534e] hover:text-[#ff5b00] transition-colors mb-8 ${
              isFa ? 'fa-text' : ''
            }`}
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isFa ? 'همهٔ پروژه‌ها' : 'All projects'}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div
              dir={isFa ? 'rtl' : 'ltr'}
              className={`lg:col-span-5 space-y-6 ${isFa ? 'fa-text' : ''}`}
            >
              <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.12em] text-[#55534e]">
                <span className="w-2 h-2 rounded-full bg-[#ff5b00] shrink-0" aria-hidden="true" />
                <span dir="ltr">{idx}</span>
                <span>/</span>
                <span>{isFa ? p.faCategory || p.category : p.category}</span>
                {p.year && (
                  <>
                    <span>·</span>
                    <span dir="ltr">{p.year}</span>
                  </>
                )}
              </div>

              {soon && (
                <span className="inline-block px-3 py-1 bg-[#0d0d0d] text-white text-[10px] font-mono uppercase tracking-widest font-semibold">
                  {isFa ? 'به‌زودی' : 'COMING SOON'}
                </span>
              )}

              <h1
                className={`font-display font-black tracking-[-0.03em] text-[#0d0d0d] ${
                  isFa
                    ? 'fa-text text-3xl sm:text-4xl lg:text-5xl leading-[1.2]'
                    : 'text-3xl sm:text-5xl leading-[0.98]'
                }`}
              >
                {title}
              </h1>

              <p className="text-sm sm:text-base text-[#44423e] leading-relaxed">
                {isFa ? p.faShortDesc : p.longDesc || p.shortDesc}
              </p>

              {p.tech?.length > 0 && (
                <ul dir="ltr" className="flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <li
                      key={t}
                      className="text-[11px] font-mono bg-white text-[#0d0d0d] px-2.5 py-1 border border-[#e2e0da]"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              )}

              {!soon && (p.liveUrl || p.githubUrl) && (
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#0d0d0d] hover:bg-[#ff5b00] text-white px-5 py-3 text-sm font-medium transition-colors"
                    >
                      <span>{isFa ? 'دیدن وب‌سایت زنده' : 'Visit Live Site'}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                  {p.githubUrl && (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-white border border-[#d6d3cb] hover:border-[#0d0d0d] text-[#0d0d0d] px-5 py-3 text-sm font-medium transition-colors"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121212] border border-[#e2e0da] shadow-[0_24px_50px_-24px_rgba(13,13,13,0.2)]">
                <Image
                  src={p.imageSrc}
                  alt={title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 96vw, 58vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Gallery Switcher */}
        {p.gallery?.length > 0 && <Screens project={p} isFa={isFa} />}

        {/* Case Study Notes & Architecture */}
        {(study || steps || p.architecture?.length > 0) && (
          <section className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16 border-b border-[#e2e0da] space-y-10">
            {(study || steps) && (
              <div className="space-y-8">
                {study && (
                  <div
                    dir={isFa ? 'rtl' : 'ltr'}
                    className={`space-y-2 ${isFa ? 'fa-text' : ''}`}
                  >
                    <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#ff5b00]">
                      {isFa ? `بررسی پروژه / ${idx}` : `CASE STUDY / ${idx}`}
                    </p>
                    <h2
                      className={`font-display font-extrabold tracking-tight text-[#0d0d0d] ${
                        isFa
                          ? 'fa-text text-2xl sm:text-4xl leading-[1.2]'
                          : 'uppercase text-2xl sm:text-4xl leading-[1]'
                      }`}
                    >
                      {study}
                    </h2>
                  </div>
                )}

                {steps && (
                  <dl className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {steps.map((step, stepIdx) => (
                      <div
                        key={stepIdx}
                        dir={isFa ? 'rtl' : 'ltr'}
                        className={`bg-white border border-[#e2e0da] p-6 space-y-3 ${
                          isFa ? 'fa-text' : ''
                        }`}
                      >
                        <dt className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#ff5b00] font-semibold">
                          <span dir="ltr">0{stepIdx + 1}</span>
                          <span>·</span>
                          <span>{stepLabels[stepIdx]}</span>
                        </dt>
                        <dd className="text-sm sm:text-base text-[#44423e] leading-relaxed">
                          {step}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            )}

            {p.architecture?.length > 0 && (
              <div className="space-y-5">
                <p
                  dir={isFa ? 'rtl' : 'ltr'}
                  className={`text-[11px] font-mono uppercase tracking-[0.14em] text-[#55534e] ${
                    isFa ? 'fa-text' : ''
                  }`}
                >
                  {isFa ? 'معماری فنی' : 'TECHNICAL ARCHITECTURE'}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {p.architecture.map((row) => (
                    <div
                      key={row.layer}
                      className="bg-white border border-[#e2e0da] p-5 flex flex-col gap-1.5"
                    >
                      <span className="text-xs font-mono uppercase tracking-wider text-[#ff5b00] font-semibold">
                        {row.layer}
                      </span>
                      <p className="text-sm text-[#44423e] leading-relaxed">
                        {row.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Next Project Banner */}
        <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16">
          <Link
            href={`/works/${next.slug}`}
            className="group bg-[#0d0d0d] hover:bg-[#ff5b00] text-white p-6 sm:p-10 transition-colors flex items-center justify-between gap-4"
          >
            <div dir={isFa ? 'rtl' : 'ltr'} className={isFa ? 'fa-text' : ''}>
              <span className="block text-[11px] font-mono uppercase tracking-[0.14em] text-white/65 group-hover:text-white/90 mb-2">
                {isFa ? 'پروژهٔ بعدی' : 'NEXT PROJECT'}
              </span>
              <span className="font-display font-extrabold text-2xl sm:text-4xl text-white">
                {isFa ? next.faTitle : next.title}
              </span>
            </div>
            <ArrowUpRight
              className="w-7 h-7 sm:w-9 sm:h-9 text-white shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              aria-hidden="true"
            />
          </Link>
        </section>
      </main>

      <ContactSection />
    </div>
  )
}

function Screens({ project, isFa }) {
  const [index, setIndex] = useState(0)
  const shots = [
    { src: project.imageSrc, caption: 'Overview', faCaption: 'نمای اصلی' },
    ...project.gallery.filter((item) => item.src !== project.imageSrc),
  ]
  const translations = {
    'Product collections': 'دسته‌بندی محصولات',
    'Featured collection': 'مجموعهٔ منتخب',
    'Arabic version': 'نسخهٔ عربی',
  }
  const shot = shots[index] || shots[0]

  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16 border-b border-[#e2e0da] space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p
          dir={isFa ? 'rtl' : 'ltr'}
          className={`text-[11px] font-mono uppercase tracking-[0.14em] text-[#55534e] ${
            isFa ? 'fa-text' : ''
          }`}
        >
          {isFa ? 'گالری تصاویر پروژه' : 'PROJECT SCREENS'}
        </p>

        <div
          role="tablist"
          aria-label={isFa ? 'تصاویر پروژه' : 'Project screenshots'}
          className="flex flex-wrap gap-2"
        >
          {shots.map((item, idx) => {
            const label = isFa
              ? item.faCaption || translations[item.caption] || item.caption
              : item.caption
            return (
              <button
                key={item.src}
                type="button"
                role="tab"
                aria-selected={index === idx}
                onClick={() => setIndex(idx)}
                className={`px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                  index === idx
                    ? 'bg-[#0d0d0d] border-[#0d0d0d] text-white'
                    : 'bg-white border-[#e2e0da] text-[#55534e] hover:border-[#0d0d0d] hover:text-[#0d0d0d]'
                } ${isFa ? 'fa-text' : ''}`}
              >
                {label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="bg-white border border-[#e2e0da] p-2 sm:p-3">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121212]">
          <Image
            key={shot.src}
            src={shot.src}
            alt={isFa ? project.faTitle : project.title}
            fill
            sizes="(max-width: 1024px) 96vw, 88vw"
            className="object-cover object-top"
          />
        </div>
        <div
          dir={isFa ? 'rtl' : 'ltr'}
          className={`px-2 pt-3 pb-1 flex items-center justify-between text-xs font-mono text-[#66645e] ${
            isFa ? 'fa-text' : ''
          }`}
        >
          <span>
            {isFa
              ? shot.faCaption || translations[shot.caption] || shot.caption
              : shot.caption}
          </span>
          <span dir="ltr">
            {String(index + 1).padStart(2, '0')} / {String(shots.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    </section>
  )
}
