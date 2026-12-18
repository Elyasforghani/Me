'use client'
import Link from 'next/link'
import {follow} from './components/PrintEffects'
import Header from './components/Header'
import { useLanguage } from './context/LanguageContext'

export default function NotFound(){
  const {isFa}=useLanguage()
  return <div className="portfolio print">
    <Header/>
    <main id="main-content" className="lost-scene" onPointerMove={follow}>
      <strong>404</strong>
      <h1>{isFa?'صفحه پیدا نشد':'Page not found'}</h1>
      <Link href="/">{isFa?'بازگشت به خانه':'Back home'} ↗</Link>
      <Link href="/works">{isFa?'دیدن پروژه‌ها':'Explore projects'} ↗</Link>
    </main>
    <footer id="contact" className="lost-contact"><a href="mailto:elyasfgidev@gmail.com">elyasfgidev@gmail.com</a></footer>
  </div>
}
