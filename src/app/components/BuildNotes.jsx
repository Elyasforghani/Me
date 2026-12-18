'use client'
import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

const notes = {
  atelier: ['Pointer coordinates drive the light. Two clipped copies of one image enter separately.', 'مختصات نشانگر، نور را کنترل می‌کند. دو برش از یک تصویر جداگانه وارد صفحه می‌شوند.'],
  'skill-exhibit': ['React state keeps the selected tool, example and project link in sync.', 'وضعیت مشترک در ری‌اکت، ابزار، تصویر و پیوند پروژه را هماهنگ می‌کند.'],
  'works-index': ['Framer Motion maps scroll progress to three axes. Touch screens use CSS scroll snap.', 'پیشرفت اسکرول به سه محور حرکت تبدیل می‌شود. در موبایل هر کارت با CSS در جای خود می‌ایستد.'],
  playground: ['Each line is an SVG Bézier curve. Focus and height move the control points.', 'هر خط یک منحنی بزیه در SVG است. کانون و ارتفاع جای نقاط کنترل را تغییر می‌دهند.'],
  blog: ['A range input changes the clipping boundary between two screenshots.', 'لغزنده مرز نمایش دو تصویر را جابه‌جا می‌کند.']
}
export default function BuildNotes(){
  const {isFa}=useLanguage()
  const [active,setActive]=useState(false)
  useEffect(()=>{
    if(!active) return
    const markers=Object.entries(notes).map(([name,text])=>{
      const target=document.getElementById(name)||document.querySelector('.'+name)
      if (!target) return null
      const note=document.createElement('aside')
      note.className='build-note'
      note.textContent=text[isFa?1:0]
      target.before(note)
      return note
    })
    return ()=>markers.forEach(node=>node?.remove())
  },[active,isFa])
  const label=isFa?'پشت صحنهٔ سایت':'Developer mode'
  return <button className="inspect-mode" aria-label={label} title={label} aria-pressed={active} onClick={()=>setActive(!active)}>{'</>'}</button>
}
