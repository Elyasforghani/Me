"use client"
import {follow, ProjectCover} from './PrintEffects'
import {useState} from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { PROJECTS } from '../../data/projects'
import CaseViewer from './CaseViewer'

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
    ['Travelers need to compare stays before contacting a host.', 'I organized the Persian and Arabic pages around the same two actions, browsing stays and contacting the host.', 'Switch languages and compare the navigation and booking links below.'],
    ['مسافر پیش از تماس با میزبان باید بتواند اقامتگاه‌ها را مقایسه کند.', 'صفحات فارسی و عربی را حول دو کار اصلی چیدم، دیدن اقامتگاه‌ها و تماس با میزبان.', 'جای منو و پیوند اقامتگاه‌ها را در دو نسخه مقایسه کنید.']
  ],
  'gpm-studio': [
    ['Some collectors search by character. Others come for a particular kind of card.', 'I connected the character showcase and category catalog to the same shopping flow.', 'Switch from the storefront to the catalog to see both entry points.'],
    ['بعضی خریداران شخصیت محبوبشان را می‌شناسند و بعضی نوع کارت را.', 'معرفی شخصیت‌ها و دسته‌بندی محصولات را به مسیر خرید مشترکی وصل کردم.', 'بین ویترین و دسته‌بندی‌ها جابه‌جا شوید و دو مسیر را ببینید.']
  ],
  weather: [
    ['A new city brings a different set of readings.', 'I separated the asynchronous request from the cards that display the response.', 'Search for two cities and compare the temperature, humidity and wind.'],
    ['با تغییر شهر، همهٔ داده‌های هواشناسی تغییر می‌کنند.', 'دریافت داده را از کارت‌های نمایش نتیجه جدا کردم.', 'دو شهر را جست‌وجو کنید و دما، رطوبت و باد را مقایسه کنید.']
  ],
  'hopechurch-tailwind': [
    ['Visitors on their phones need directions as well as meeting times.', 'I used Tailwind breakpoints to reflow the schedule, sermon library and map.', 'Compare the service schedule at phone and desktop widths.'],
    ['بازدیدکننده روی موبایل هم زمان مراسم را می‌خواهد و هم مسیر رسیدن را.', 'با تنظیم چیدمان در اندازه‌های مختلف، برنامه، سخنرانی‌ها و نقشه را برای موبایل آماده کردم.', 'برنامهٔ مراسم را در موبایل و دسکتاپ مقایسه کنید.']
  ],
  'parallax-portfolio': [
    ['Scrolling has to control motion without losing the reading position.', 'I tied layer movement to scroll progress using GSAP and Lenis.', 'Scroll slowly and then reverse direction to follow the layers.'],
    ['هنگام حرکت لایه‌ها نباید جای متن گم شود.', 'با استفاده از GSAP و Lenis حرکت لایه‌ها را به میزان اسکرول پیوند دادم.', 'آهسته اسکرول کنید و جهت را تغییر دهید تا حرکت لایه‌ها را ببینید.']
  ],
  atelier: [
    ['Long labels need room when visitors switch languages.', 'I kept navigation in place and tuned the Persian headings separately using Vazirmatn.', 'Switch languages and try the service selector on a phone.'],
    ['طول متن با تغییر زبان عوض می‌شود.', 'جای منو را ثابت نگه داشتم و اندازهٔ تیترهای فارسی را با فونت وزیرمتن تنظیم کردم.', 'زبان سایت را عوض کنید و بخش خدمات را روی موبایل امتحان کنید.']
  ]
}

function Process({slug,isFa}){
  const steps=decisions[slug]?.[isFa?1:0]
  if(!steps) return null
  const labels=isFa?['مسئله','نقش من','امتحان کنید']:['Challenge','My contribution','Try it']
  return <dl className="case-process">{steps.map((step,i)=>
    <div key={i}><dt>{labels[i]}</dt><dd dir="auto">{step}</dd></div>
  )}</dl>
}

export default function ProjectDetail({project:p}){
  const {isFa}=useLanguage()
  const i=PROJECTS.findIndex(item=>item.slug===p.slug)
  const next=PROJECTS[(i+1)%PROJECTS.length]
  const study=caseStudies[p.slug]?.[isFa?'fa':'en']
  const soon=p.slug==='kazhro'
  const title=isFa?p.faTitle:p.title
  return <div className="portfolio print">
    <Header/>
    <main id="main-content">
      <section className="case-poster">
        <div>
          <Link className="archive-back" href="/works">← {isFa?'همهٔ پروژه‌ها':'All projects'}</Link>
          <h1>{title}</h1>
          <p dir="auto">{isFa?p.faShortDesc:p.shortDesc}</p>
          {!soon && <div className="print-actions">
            {p.liveUrl&&<a href={p.liveUrl} target="_blank" rel="noreferrer">{isFa?'دیدن وب‌سایت':'Visit site'} ↗</a>}
            {p.githubUrl&&<a href={p.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>}
          </div>}
        </div>
        <div className="case-art">
          <ProjectCover project={p} priority/>
          {!soon && <CaseViewer key={p.slug} project={p}/>}
        </div>
      </section>
      {study&&<section className="case-notes">
        <small>{isFa?'بررسی پروژه':'Case study'} / 0{i+1}</small>
        <h2>{study}</h2>
        <Process slug={p.slug} isFa={isFa}/>
        {p.tech?.length>0&&<div className="tech-line"><strong>{isFa?'فناوری‌ها':'Technologies'}</strong>
          <bdi>{p.tech.join('  /  ')}</bdi></div>}
      </section>}
      {p.gallery?.length>0&&<Screens project={p} isFa={isFa}/>}
      <Link className="turn-page" href={'/works/'+next.slug} onPointerMove={follow}>
        <small>{isFa?'پروژهٔ بعدی':'Next project'}</small>
        <span>{isFa?next.faTitle:next.title}</span><b aria-hidden>↗</b>
      </Link>
    </main>
    <ContactSection/>
  </div>
}

function Screens({project,isFa}){
  const [index,show]=useState(0)
  const shots=[{src:project.imageSrc,caption:'Overview',faCaption:'نمای اصلی'},...project.gallery.filter(item=>item.src!==project.imageSrc)]
  const translations={'Product collections':'دسته‌بندی محصولات','Featured collection':'مجموعهٔ منتخب','Arabic version':'نسخهٔ عربی'}
  const shot=shots[index]
  return <section className="screens">
    <div className="view-switch">
      {shots.map((item,i)=><button key={item.src} onClick={()=>show(i)} aria-pressed={index===i}>
        {isFa?item.faCaption||translations[item.caption]:item.caption}
      </button>)}
    </div>
    <div className="screen-window" onPointerMove={follow}>
      <Image key={shot.src} width={1900} height={870} src={shot.src} alt={isFa?project.faTitle:project.title} sizes="90vw"/>
    </div>
  </section>
}
