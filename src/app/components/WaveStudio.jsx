'use client'

import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

const initial = { x: 56, y: 37, density: 38 }

function percent(value) {
  return Math.max(0, Math.min(100, Math.round(value)))
}

export default function WaveStudio() {
  const { isFa } = useLanguage()
  const [wave, setWave] = useState(initial)
  const [locked, lock] = useState(false)
  function draw(event) {
    if (locked || (event.pointerType !== 'mouse' && !event.buttons)) return
    const bounds = event.currentTarget.getBoundingClientRect()
    setWave(previous => ({ ...previous,
      x: percent(100 * (event.clientX - bounds.left) / bounds.width),
      y: percent(100 * (event.clientY - bounds.top) / bounds.height)
    }))
  }
  const controls = [
    ['x', 'Focus', 'کانون'],
    ['y', 'Height', 'ارتفاع'],
    ['density', 'Lines', 'تعداد خطوط']
  ]
  return (
    <section className="profile-band wave-studio" id="playground">
      <div>
        <h2>{isFa ? 'آزمایشگاه حرکت' : 'Playground'}</h2>
        <p>{isFa ? 'با حرکت ماوس یا کشیدن انگشت، موج را شکل بدهید. برای ثابت کردن طرح روی آن بزنید.' : 'Move your pointer or drag across the waves to shape them. Tap to hold the drawing.'}</p>
        {controls.map(([key,en,fa]) => (
          <label key={key}>
            <span>{isFa ? fa : en}</span>
            <input type="range" min={key==='density'?8:0} max={key==='density'?66:100}
              value={wave[key]} onChange={event=>setWave({...wave,[key]:Number(event.target.value)})} />
            <output>{wave[key]}</output>
          </label>
        ))}
        <button onClick={()=>{setWave(initial);lock(false)}}>{isFa?'بازنشانی':'Reset'}</button>
        <button aria-pressed={locked} onClick={()=>lock(!locked)}>{locked?(isFa?'ادامه':'Resume'):(isFa?'ثابت کردن':'Hold')}</button>
      </div>
      <button className="wave-sheet" aria-label={isFa?'ثابت کردن موج':'Hold drawing'} aria-pressed={locked}
        onPointerMove={draw} onClick={()=>lock(!locked)}>
        <svg viewBox="0 0 800 540" fill="none" aria-hidden="true">
          {Array.from({ length:wave.density },(_,i)=>{
            const t = i / (wave.density - 1)
            const fx=wave.x*8, fy=wave.y*5
            const bend = Number((Math.sin(t*Math.PI)*190).toFixed(3))
            return <path key={i} stroke={i%8===0?'#fff2d9':'#38ded2'} strokeOpacity={.38+t*.58}
              strokeWidth={1.35}
              d={`M -5 ${345-t*170} C ${fx*.55} ${60+450*t}, ${fx-bend} ${fy+270-t*360}, ${fx} ${fy+130-t*95} S ${690-bend} ${-140+790*t}, 805 ${345-220*t}`} />
          })}
        </svg>
      </button>
    </section>
  )
}
