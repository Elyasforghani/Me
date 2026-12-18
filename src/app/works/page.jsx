'use client'

import Link from 'next/link'
import {useState} from 'react'
import Header from '../components/Header'
import ContactSection from '../components/ContactSection'
import {follow,ProjectCover} from '../components/PrintEffects'
import {useLanguage} from '../context/LanguageContext'
import {PROJECTS} from '../../data/projects'

export default function Works(){
  const {isFa}=useLanguage()
  const [list,setList]=useState(false)
  return <div className="portfolio print">
    <Header/>
    <main id="main-content">
      <section className="archive-head">
        <h1>{isFa?'پروژه‌ها':'Selected work'}<sup>({String(PROJECTS.length).padStart(2,'0')})</sup></h1>
        <div className="view-switch">
          <button aria-pressed={!list} onClick={()=>setList(false)}>{isFa?'گالری':'Gallery'}</button>
          <button aria-pressed={list} onClick={()=>setList(true)}>{isFa?'فهرست':'Index'}</button>
        </div>
      </section>
      <div className={list?'project-index':'project-prints'}>
        {PROJECTS.map((project,i)=>
          <Link className="project-print" key={project.slug} href={'/works/'+project.slug} onPointerMove={follow}>
            <ProjectCover project={project} priority={!list&&i<2}/>
            <div className="print-label">
              <small>0{i+1}</small>
              <h2>{isFa?project.faTitle:project.title}</h2><span aria-hidden>↗</span>
            </div>
            {!list&&<p dir="auto">{isFa?project.faShortDesc:project.shortDesc}</p>}
          </Link>)}
      </div>
    </main>
    <ContactSection/>
  </div>
}
