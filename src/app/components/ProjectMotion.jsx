'use client'

import { useLayoutEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

export default function ProjectMotion(){
  const pathname=usePathname()
  const historyEntry=useRef(null)
  const returning=useRef(false)
  useLayoutEffect(()=>{
    function capture(event){
      if(event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link=event.target.closest('a')
      if(!link || link.origin!==location.origin || !link.pathname.startsWith('/works/') || link.target) return
      const image=link.querySelector('img')
      if(!image || link.closest('dialog')) return
      historyEntry.current={
        source:pathname, destination:link.pathname, top:window.scrollY,

        image:image.cloneNode(), rect:image.getBoundingClientRect()
      }
    }
    function back(){returning.current=true}
    document.addEventListener('click',capture,true)
    window.addEventListener('popstate',back,true)
    return ()=>{
      document.removeEventListener('click',capture,true)
      window.removeEventListener('popstate',back,true)
    }
  },[pathname])

  useLayoutEffect(()=>{
    const entry=historyEntry.current
    const pop=returning.current
    returning.current=false
    if(!entry) return
    if(pop && entry.source===pathname){
      const frame=requestAnimationFrame(()=>{
        if(window.__lenis) window.__lenis.scrollTo(entry.top,{immediate:true,force:true})
        else window.scrollTo({top:entry.top,behavior:'instant'})
      })
      return ()=>cancelAnimationFrame(frame)
    }
    if(entry.destination!==pathname || pop || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const {rect,image}=entry
    if(!rect.width || !rect.height) return
    image.alt=''
    image.removeAttribute('loading')
    image.setAttribute('aria-hidden','true')
    Object.assign(image.style,{position:'fixed',inset:'auto',top:rect.top+'px',left:rect.left+'px',
      width:rect.width+'px',height:rect.height+'px',objectFit:'cover',maxWidth:'none',zIndex:300,pointerEvents:'none'})
    document.body.append(image)
    const animation=image.animate([
      {opacity:1},
      {left:'0px',top:'0px',width:'100vw',height:'100dvh',opacity:1,offset:.62},
      {left:'0px',top:'0px',width:'100vw',height:'100dvh',opacity:0}
    ],{duration:680,easing:'cubic-bezier(.32,.7,.35,1)'})
    animation.onfinish=()=>image.remove()
    return ()=>{animation.cancel();image.remove()}
  },[pathname])
  return null
}
