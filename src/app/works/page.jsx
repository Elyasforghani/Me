'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react'
import Header from '../components/Header'
import ContactSection from '../components/ContactSection'
import { useLanguage } from '../context/LanguageContext'
import { PROJECTS } from '../../data/projects'

export default function Works() {
  const { isFa } = useLanguage()
  const [view, setView] = useState('gallery')
  const [category, setCategory] = useState('ALL')

  const categories = useMemo(() => {
    const map = new Map()
    PROJECTS.forEach((p) => {
      if (p.category && !map.has(p.category)) {
        map.set(p.category, p.faCategory || p.category)
      }
    })
    return Array.from(map.entries())
  }, [])

  const filtered = useMemo(() => {
    if (category === 'ALL') return PROJECTS
    return PROJECTS.filter((p) => p.category === category)
  }, [category])

  return (
    <div className="min-h-screen bg-[#f5f4f0] text-[#0d0d0d]">
      <Header />

      <main
        id="main-content"
        className="bg-[#f5f4f0] text-[#0d0d0d] pt-10 sm:pt-16 pb-14 sm:pb-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Header & Controls */}
          <section className="pb-8 sm:pb-10 mb-8 sm:mb-12 border-b border-[#e2e0da]">
            <div
              dir={isFa ? 'rtl' : 'ltr'}
              className={`flex flex-col md:flex-row md:items-end justify-between gap-6 ${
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
                    {isFa ? '۰۱ / آرشیو پروژه‌ها' : '01 / WORK ARCHIVE'}
                  </span>
                </div>

                <h1
                  className={`font-display font-black tracking-[-0.03em] text-[#0d0d0d] flex items-start gap-2 ${
                    isFa
                      ? 'fa-text text-3xl sm:text-5xl leading-[1.15]'
                      : 'uppercase text-4xl sm:text-6xl leading-[0.94]'
                  }`}
                >
                  <span>{isFa ? 'پروژه‌های منتخب' : 'SELECTED WORK'}</span>
                  <sup
                    dir="ltr"
                    className="font-mono text-sm sm:text-base font-semibold text-[#ff5b00] mt-1 sm:mt-2"
                  >
                    ({String(filtered.length).padStart(2, '0')})
                  </sup>
                </h1>
              </div>

              {/* Gallery / Index Switcher */}
              <div
                role="group"
                aria-label={isFa ? 'تغییر حالت نمایش' : 'Switch view mode'}
                className="inline-flex border border-[#e2e0da] bg-white p-1 self-start md:self-end shrink-0"
              >
                <button
                  type="button"
                  aria-pressed={view === 'gallery'}
                  onClick={() => setView('gallery')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                    view === 'gallery'
                      ? 'bg-[#0d0d0d] text-white'
                      : 'text-[#55534e] hover:text-[#0d0d0d]'
                  } ${isFa ? 'fa-text' : ''}`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isFa ? 'گالری' : 'Gallery'}</span>
                </button>
                <button
                  type="button"
                  aria-pressed={view === 'index'}
                  onClick={() => setView('index')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                    view === 'index'
                      ? 'bg-[#0d0d0d] text-white'
                      : 'text-[#55534e] hover:text-[#0d0d0d]'
                  } ${isFa ? 'fa-text' : ''}`}
                >
                  <List className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isFa ? 'فهرست' : 'Index'}</span>
                </button>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div
              role="group"
              aria-label={isFa ? 'فیلتر دسته‌بندی' : 'Filter by category'}
              className={`mt-6 flex flex-wrap gap-2 ${isFa ? 'justify-end sm:justify-start' : ''}`}
            >
              <button
                type="button"
                aria-pressed={category === 'ALL'}
                onClick={() => setCategory('ALL')}
                className={`px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                  category === 'ALL'
                    ? 'bg-[#ff5b00] border-[#ff5b00] text-white'
                    : 'bg-white border-[#e2e0da] text-[#55534e] hover:border-[#0d0d0d] hover:text-[#0d0d0d]'
                } ${isFa ? 'fa-text' : ''}`}
              >
                {isFa ? 'همه' : 'All'}
              </button>
              {categories.map(([enCat, faCat]) => (
                <button
                  key={enCat}
                  type="button"
                  aria-pressed={category === enCat}
                  onClick={() => setCategory(enCat)}
                  className={`px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                    category === enCat
                      ? 'bg-[#ff5b00] border-[#ff5b00] text-white'
                      : 'bg-white border-[#e2e0da] text-[#55534e] hover:border-[#0d0d0d] hover:text-[#0d0d0d]'
                  } ${isFa ? 'fa-text' : ''}`}
                >
                  {isFa ? faCat : enCat}
                </button>
              ))}
            </div>
          </section>

          {/* Gallery View */}
          {view === 'gallery' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {filtered.map((project, i) => {
                const isSoon = project.slug === 'kazhro'
                const idx = String(i + 1).padStart(2, '0')
                return (
                  <article
                    key={project.slug}
                    className="bg-white border border-[#e2e0da] hover:border-[#0d0d0d] transition-all duration-300 overflow-hidden group flex flex-col"
                  >
                    <Link
                      href={`/works/${project.slug}`}
                      className="flex flex-col h-full"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121212] border-b border-[#e2e0da]">
                        <Image
                          src={project.imageSrc}
                          alt={isFa ? project.faTitle : project.title}
                          fill
                          priority={i < 2}
                          sizes="(max-width: 768px) 96vw, 48vw"
                          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />

                        <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#f5f4f0]/92 backdrop-blur-sm text-[#0d0d0d] border border-[#0d0d0d]/10 text-[10px] font-mono font-semibold">
                          {idx}
                        </span>

                        {isSoon && (
                          <span
                            className={`absolute top-3 right-3 px-3 py-1 bg-[#0d0d0d]/85 backdrop-blur-sm text-white border border-white/15 text-[10px] font-mono uppercase tracking-widest font-semibold ${
                              isFa ? 'fa-text' : ''
                            }`}
                          >
                            {isFa ? 'به‌زودی' : 'COMING SOON'}
                          </span>
                        )}
                      </div>

                      <div
                        dir={isFa ? 'rtl' : 'ltr'}
                        className={`p-5 sm:p-6 flex flex-col flex-1 justify-between gap-5 ${
                          isFa ? 'fa-text' : ''
                        }`}
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.1em] text-[#66645e]">
                            <span>{isFa ? project.faCategory || project.category : project.category}</span>
                            {project.year && <span dir="ltr">{project.year}</span>}
                          </div>

                          <h2 className="font-display font-bold text-xl sm:text-2xl text-[#0d0d0d] group-hover:text-[#ff5b00] transition-colors">
                            {isFa ? project.faTitle : project.title}
                          </h2>

                          <p className="text-sm text-[#55534e] leading-relaxed">
                            {isFa ? project.faShortDesc : project.shortDesc}
                          </p>
                        </div>

                        <div className="space-y-4">
                          {project.tech?.length > 0 && (
                            <ul dir="ltr" className="flex flex-wrap gap-1.5">
                              {project.tech.slice(0, 4).map((t) => (
                                <li
                                  key={t}
                                  className="text-[10px] sm:text-[11px] font-mono bg-[#f5f4f0] text-[#0d0d0d] px-2.5 py-1 border border-[#e2e0da]"
                                >
                                  {t}
                                </li>
                              ))}
                            </ul>
                          )}

                          <div className="pt-3 border-t border-[#e2e0da] flex items-center justify-between text-xs sm:text-sm font-medium text-[#0d0d0d] group-hover:text-[#ff5b00] transition-colors">
                            <span>
                              {isFa ? 'بررسی پروژه' : 'View Case Study'}
                            </span>
                            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </article>
                )
              })}
            </div>
          ) : (
            /* Index View */
            <div className="bg-white border border-[#e2e0da] divide-y divide-[#e2e0da]">
              {filtered.map((project, i) => {
                const idx = String(i + 1).padStart(2, '0')
                const isSoon = project.slug === 'kazhro'
                return (
                  <Link
                    key={project.slug}
                    href={`/works/${project.slug}`}
                    className="group flex items-center gap-4 sm:gap-6 p-4 sm:p-5 hover:bg-[#faf9f6] transition-colors"
                  >
                    <span className="font-mono text-xs text-[#ff5b00] font-semibold w-6 shrink-0">
                      {idx}
                    </span>

                    <div className="hidden sm:block relative w-24 h-14 shrink-0 overflow-hidden bg-[#121212] border border-[#e2e0da]">
                      <Image
                        src={project.imageSrc}
                        alt=""
                        fill
                        sizes="96px"
                        className="object-cover object-top"
                      />
                    </div>

                    <div
                      dir={isFa ? 'rtl' : 'ltr'}
                      className={`flex-1 min-w-0 ${isFa ? 'fa-text' : ''}`}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-display font-bold text-base sm:text-lg text-[#0d0d0d] group-hover:text-[#ff5b00] transition-colors truncate">
                          {isFa ? project.faTitle : project.title}
                        </h2>
                        {isSoon && (
                          <span className="px-2 py-0.5 bg-[#0d0d0d] text-white text-[9px] font-mono uppercase tracking-wider">
                            {isFa ? 'به‌زودی' : 'SOON'}
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-[#55534e] truncate mt-0.5">
                        {isFa ? project.faShortDesc : project.shortDesc}
                      </p>
                    </div>

                    <div className="hidden md:flex flex-col items-end shrink-0 text-[11px] font-mono uppercase tracking-wider text-[#66645e]">
                      <span>{isFa ? project.faCategory || project.category : project.category}</span>
                      {project.year && <span className="mt-0.5">{project.year}</span>}
                    </div>

                    <ArrowUpRight
                      className="w-4 h-4 sm:w-5 sm:h-5 text-[#66645e] group-hover:text-[#ff5b00] shrink-0 transition-colors"
                      aria-hidden="true"
                    />
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </main>

      <ContactSection />
    </div>
  )
}
