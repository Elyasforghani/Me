'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { PROJECTS } from '../../data/projects'
import { useLanguage } from '../context/LanguageContext'

const decisions = [
  [
    'Tailwind CSS keeps the service schedule and map readable as the layout narrows.',
    'با کلاس‌های واکنش‌گرای تیلویند، برنامهٔ مراسم و نقشه در صفحهٔ کوچک هم خوانا می‌مانند.',
  ],
  [
    'React renders the layers. GSAP ties their movement to scroll position.',
    'ری‌اکت لایه‌ها را می‌سازد و GSAP حرکت آن‌ها را با اسکرول هماهنگ می‌کند.',
  ],
  [
    'A city search triggers a request. JavaScript turns the response into temperature, wind and humidity readings.',
    'با جست‌وجوی شهر، جاوااسکریپت پاسخ سرویس هواشناسی را به دما، سرعت باد و رطوبت تبدیل می‌کند.',
  ],
  [
    'Persian and Arabic share the same controls, with room for labels of different lengths.',
    'برای متن‌های فارسی و عربی با طول متفاوت، جای دکمه‌ها را ثابت نگه داشتم.',
  ],
]

const skills = [
  {
    en: 'Frontend development',
    fa: 'توسعه فرانت‌اند',
    tools: 'Next.js · React · JavaScript · TypeScript · Tailwind CSS',
    project: 'Hope Church',
    slug: 'hopechurch-tailwind',
  },
  {
    en: 'Web animation',
    fa: 'انیمیشن وب',
    tools: 'GSAP · Framer Motion · Lenis',
    project: 'Parallax',
    slug: 'parallax-portfolio',
  },
  {
    en: 'API integration',
    fa: 'اتصال به API',
    tools: 'JavaScript · Fetch API · Async/Await',
    project: 'Weather',
    slug: 'weather',
  },
  {
    en: 'Multilingual websites',
    fa: 'وب‌سایت‌های چندزبانه',
    tools: 'Persian · Arabic · RTL · Vazirmatn',
    project: 'Bayt Mousavi',
    slug: 'bayt-mousavi',
  },
]

export default function PortfolioSkills() {
  const { isFa } = useLanguage()
  const [index, select] = useState(0)
  const skill = skills[index]
  const example = PROJECTS.find((item) => item.slug === skill.slug) || PROJECTS[0]

  return <section className="skill-print" aria-labelledby="skills-title">
    <div>
      <h2 id="skills-title">{isFa?'مهارت‌ها و ابزارها':'Skills & tools'}</h2>
      {skills.map(({slug,en,fa},i)=><button key={slug} aria-pressed={index===i}
        onClick={()=>select(i)} onPointerEnter={e=>{if(e.pointerType==='mouse')select(i)}}>
        <small>0{i+1}</small>{isFa?fa:en}<span>→</span>
      </button>)}
    </div>
    <figure aria-live="polite">
      <Link href={'/works/'+skill.slug}>
        <Image key={skill.slug} src={example.imageSrc} width={920} height={510} sizes="(max-width:700px) 90vw, 47vw" alt=""/>
        <strong>{isFa?example.faTitle:skill.project} ↗</strong>
      </Link>
      <figcaption>{skill.tools}</figcaption>
      <p dir="auto">{decisions[index][isFa?1:0]}</p>
    </figure>
  </section>
}
