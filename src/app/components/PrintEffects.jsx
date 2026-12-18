'use client'

import Image from 'next/image'
import {useState} from 'react'
import {useLanguage} from '../context/LanguageContext'

export function follow(e){
  if(e.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const el=e.currentTarget
  const box=el.getBoundingClientRect()
  const x=(e.clientX-box.left)/box.width
  const y=(e.clientY-box.top)/box.height
  el.style.setProperty('--px',x*100+'%')
  el.style.setProperty('--py',y*100+'%')
  el.style.setProperty('--dx',(x-.5)*18+'px')
  el.style.setProperty('--dy',(y-.5)*12+'px')
}

export function Portrait(){
  const {isFa}=useLanguage()
  const [original,show]=useState(false)
  return <button className="portrait-print" onClick={()=>show(!original)} onPointerMove={follow}
    aria-pressed={original} aria-label={isFa?'نمایش عکس اصلی':'Show original portrait'}>
    <Image src="/images/elyas-stand.jpg" fill sizes="(max-width:700px) 100vw, 48vw" alt="" preload/>
    <Image className="original" src="/images/me.jpg" fill sizes="(max-width:700px) 100vw, 48vw" alt=""/>
    <span>{original?(isFa?'نمای استودیویی':'Studio portrait'):(isFa?'عکس اصلی':'Original photo')} ↗</span>
  </button>
}

export function ProjectCover({project,priority=false}){
  const {isFa}=useLanguage()
  const soon=project.slug==='kazhro'
  return <div className={'print-cover'+(soon?' unreleased':'')} onPointerMove={follow}>
    <Image src={project.imageSrc} fill sizes="(max-width:700px) 92vw, 48vw" alt="" preload={priority}/>
    {soon && <strong>{isFa?'به‌زودی':'Coming soon'}</strong>}
  </div>
}
