// Interaction references: Systra Tools — https://systra.tools
'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { motion, useMotionValue, useSpring, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { PROJECTS } from '../../data/projects'
import { useLanguage } from '../context/LanguageContext'

export function ProjectIndexReveal() {
  const { isFa } = useLanguage()
  const reduce = useReducedMotion()
  const [active, setActive] = useState(null)
  const ref = useRef(null)
  const rawY = useMotionValue(0)
  const y = useSpring(rawY, { stiffness: 120, damping: 24 })

  return (
    <section className="editorial-index" ref={ref} onPointerLeave={() => setActive(null)}
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse') return
        const bounds = ref.current.getBoundingClientRect()
        rawY.set(Math.max(105, Math.min(bounds.height - 105, event.clientY - bounds.top)))
      }}>
      <h2>{isFa ? 'فهرست پروژه‌ها' : 'Project index'}</h2>
      {PROJECTS.map((project, index) => (
        <Link key={project.slug} href={`/works/${project.slug}`} className="editorial-row"
          onPointerEnter={(event) => { if (event.pointerType === 'mouse') setActive(index) }}>
          <span>{isFa ? project.faTitle || project.title : project.title}</span>
          <span aria-hidden="true">↗</span>
          <img className={project.slug === 'kazhro' ? 'teaser-image' : ''} src={project.imageSrc} loading="lazy" alt="" />
        </Link>
      ))}
      {!reduce && active !== null && (
        <motion.div className="editorial-follower" style={{ y }} aria-hidden="true">
          <motion.img key={active} initial={{ y: '100%' }} animate={{ y: 0 }}
            className={PROJECTS[active].slug === 'kazhro' ? 'teaser-image' : ''}
            src={PROJECTS[active].imageSrc} alt="" />
        </motion.div>
      )}
    </section>
  )
}

export function ProjectCollage() {
  const { isFa } = useLanguage()
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const near = useTransform(scrollYProgress, [0, 1], [30, -30])
  const far = useTransform(scrollYProgress, [0, 1], [60, -60])
  return (
    <section className="editorial-collage" ref={ref}>
      <div>
        <h2>{isFa ? 'از طراحی تا ساخت' : 'From design to development'}</h2>
        <p>{isFa ? 'فروشگاه آنلاین، تجربهٔ چندزبانه و حرکت در وب، در پروژه‌های واقعی.' : 'Three examples of how I approach storefronts, multilingual websites, and motion on the web.'}</p>
        <Link href="/works">{isFa ? 'همه پروژه‌ها' : 'See all projects'} ↗</Link>
      </div>
      <div className="editorial-prints">
        {PROJECTS.filter(({ slug }) => ['bayt-mousavi', 'gpm-studio', 'parallax-portfolio'].includes(slug)).map((project, index) => (
          <motion.div key={project.slug} style={reduce ? undefined : { y: index === 1 ? far : near }}>
            <Link href={`/works/${project.slug}`}><img src={project.imageSrc} loading="lazy" alt={isFa ? project.faTitle : project.title} /></Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

const questions = [
  ['What do you build?', 'I build storefronts, multilingual sites, and interactive frontends.', 'چه پروژه‌هایی می‌سازی؟', 'فروشگاه آنلاین، وب‌سایت چندزبانه و رابط تعاملی می‌سازم.'],
  ['Can you build for Persian and Arabic?', 'Yes. Bayt Mousavi shows both languages in a right-to-left layout.', 'با فارسی و عربی کار می‌کنی؟', 'بله. وب‌سایت بیت موسوی هر دو زبان را با چیدمان راست‌به‌چپ ارائه می‌کند.'],
  ['How can I get in touch?', 'Email me with a short description of what you want to build.', 'چطور با تو تماس بگیرم؟', 'خلاصه‌ای از پروژه‌ات را برایم ایمیل کن.'],
]

export function PortfolioFaq() {
  const { isFa } = useLanguage()
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  return (
    <section className="editorial-faq">
      <h2>{isFa ? 'سؤال‌های متداول' : 'Frequently asked questions'}</h2>
      <div className="editorial-faq-grid">
        <div>{questions.map(([en, , fa], index) => (
          <button key={en} type="button" aria-pressed={index === active} aria-controls="portfolio-answer" onClick={() => setActive(index)}>
            {isFa ? fa : en}
          </button>
        ))}</div>
        <div id="portfolio-answer" aria-live="polite">
          <motion.p key={active} initial={reduce ? false : { clipPath: 'inset(0 100% 0 0)' }}
            animate={{ clipPath: 'inset(0 0% 0 0)' }} transition={{ duration: reduce ? 0 : .38 }}>
            {questions[active][isFa ? 3 : 1]}
          </motion.p>
        </div>
      </div>
    </section>
  )
}
