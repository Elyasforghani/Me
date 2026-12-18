'use client'

import { useEffect, useRef, useState } from 'react'
import {follow} from './PrintEffects'
import Image from 'next/image'
import { Maximize2, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export default function CaseViewer({ project }) {
  const { isFa } = useLanguage()
  const dialog = useRef(null)
  const [mode, select] = useState('image')
  const frame = useRef(null)
  useEffect(()=>{
    if (mode==='image') return
    const observer = new ResizeObserver(([{contentRect}])=>{
      const width = mode==='phone' ? 390 : 1366
      const scale = Math.min(1,contentRect.width / width)
      const element = frame.current?.querySelector('iframe')
      if (!element) return
      Object.assign(element.style, {
        width: width+'px', maxWidth: 'none',
        height: Math.ceil(contentRect.height/scale)+'px',
        transform: 'scale('+scale+')'
      })
    })
    observer.observe(frame.current)
    return ()=>observer.disconnect()
  },[mode])
  const [index, show] = useState(0)
  function positionZoom(event){
    if(event.pointerType==='mouse') {
      follow(event)
      return
    }
    const el=event.currentTarget
    const box=el.getBoundingClientRect()
    const amount=Math.max(0,Math.min(1,(event.clientX-box.left)/box.width))
    el.style.setProperty('--px',amount*100+'%')
  }
  const [zoom,setZoom]=useState(false)
  const shots = [project.imageSrc, ...(project.gallery || []).map(item=>item.src)]
    .filter((url,i,all)=>all.indexOf(url)===i)
  const label = isFa ? project.faTitle : project.title
  const modes = [
    ['image',isFa?'تصاویر':'Images'],
    ['phone',isFa?'موبایل':'Phone'],
    ['desktop',isFa?'دسکتاپ':'Desktop']
  ]
  return (
    <section className="case-viewer">
      <button className="open-viewer" onClick={()=>dialog.current.showModal()}>
        <Maximize2 size={18}/>{isFa?'نمای تمام‌صفحه':'Full-screen preview'}
      </button>
      <dialog ref={dialog} aria-label={label} onClose={()=>{select('image');setZoom(false)}}>
        <div className="viewer-bar">
          {modes.map(([id,name])=>
            (id==='image'||project.liveUrl) && <button key={id} aria-pressed={mode===id} onClick={()=>{select(id);setZoom(false)}}>{name}</button>
          )}
          <button aria-label={isFa?'بستن':'Close'} onClick={()=>dialog.current.close()}><X/></button>
        </div>
        {mode==='image' ? <>
          <button className="case-frame zoom-frame" aria-pressed={zoom} aria-label={isFa?'بزرگ‌نمایی':'Zoom image'}
            onPointerDown={positionZoom} onPointerMove={positionZoom} onClick={()=>setZoom(!zoom)}>
            <Image fill sizes="100vw" key={index} src={shots[index]} alt={label} />
            <span aria-hidden>{zoom?'−':'+'}</span>
          </button>
          {shots.length>1 && <div className="viewer-steps">
            <button aria-label={isFa?'قبلی':'Previous'} onClick={()=>{setZoom(false);show((index+shots.length-1)%shots.length)}}>←</button>
            <span>{index+1} / {shots.length}</span>
            <button aria-label={isFa?'بعدی':'Next'} onClick={()=>{setZoom(false);show((index+1)%shots.length)}}>→</button>
          </div>}
        </> : <>
          <div ref={frame} className="case-frame live-frame" data-mode={mode}>
            <iframe src={project.liveUrl} title={label} referrerPolicy="no-referrer"
              sandbox={project.slug==='atelier' ? undefined : 'allow-scripts allow-same-origin'} />
          </div>
          <a href={project.liveUrl} target="_blank" rel="noreferrer">{isFa?'باز کردن در برگهٔ جدید':'Open in a new tab'} ↗</a>
        </>}
      </dialog>
    </section>
  )
}
