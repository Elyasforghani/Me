'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export function trackPointer(event) {
  if (event.pointerType !== 'mouse') return
  const element = event.currentTarget
  const rect = element.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width
  const y = (event.clientY - rect.top) / rect.height
  element.style.setProperty('--light-x', x * 100 + '%')
  element.style.setProperty('--light-y', y * 100 + '%')
  element.style.setProperty('--pitch', (0.5 - y) * 10 + 'deg')
  element.style.setProperty('--yaw', (x - 0.5) * 12 + 'deg')
}

export default function PortfolioIntro() {
  const { isFa } = useLanguage()
  return (
    <div className="atelier">
      <section className="scene" onPointerMove={trackPointer}>
        <Image src="/images/atelier.webp" fill sizes="100vw" alt="" preload />
        <div className="scene-right" aria-hidden="true"><Image src="/images/atelier.webp" fill sizes="100vw" alt="" loading="eager" /></div>
        <div className="scene-title">
          <h1>{isFa ? 'الیاس فرقانی' : 'Elyas Forghani'}</h1>
          <p>{isFa ? 'مهندس نرم‌افزار' : 'Software engineer'}</p>
          <a href="#contact">{isFa ? 'شروع پروژه' : 'Start a project'} <ArrowUpRight /></a>
        </div>
      </section>
      <section className="premieres" id="work">
        <h2>{isFa ? 'آثار منتخب' : 'Selected work'}</h2>
        <div className="pair">
          {['gpm-studio', 'bayt-mousavi'].map((slug, i) => (
            <Link key={slug} href={'/works/' + slug} onPointerMove={trackPointer}>
              <figure>
                <Image src={i ? '/images/projects/bayt-current.webp' : '/images/projects/gpm-current.webp'}
                  width={i ? 1893 : 1920} height={i ? 867 : 868} sizes="(max-width: 700px) 91vw, 44vw" alt="" />
                <figcaption>{i ? 'Bayt Mousavi' : 'GPM Studio'} <ArrowUpRight /></figcaption>
              </figure>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
