'use client'

import {Studio} from '../components/Studio'
import Header from '../components/Header'
import PortfolioSkills from '../components/PortfolioSkills'
import ContactSection from '../components/ContactSection'
import { Portrait } from '../components/PrintEffects'
import { useLanguage } from '../context/LanguageContext'

export default function About(){
  const {isFa}=useLanguage()
  return <div className="portfolio print">
    <Header/>
    <main id="main-content">
      <section className="bio-print">
        <div>
          <small>{isFa?'دربارهٔ من':'About me'}</small>
          <h1>{isFa?'الیاس':'Elyas'}<br/>{isFa?'فرقانی':'Forghani'}</h1>
          <p dir="auto">{isFa?'توسعه‌دهندهٔ فول‌استک و متخصص هوش مصنوعی هستم. فروشگاه‌های آنلاین، وب‌سایت‌های چندزبانه و رابط‌های تعاملی می‌سازم.':'I’m a full-stack developer and AI specialist. I build the interfaces customers use, the databases behind them and the tools your team uses to run the business.'}</p>
          <div className="print-actions">
            <a href="#contact">{isFa?'تماس با من':'Get in touch'} ↗</a>
            <a download href={isFa?'/elyas-forghani-fa.pdf':'/elyas-forghani-en.pdf'}>{isFa?'دانلود رزومه':'Download résumé'} ↓</a>
          </div>
        </div>
        <Portrait/>
      </section>
      <Studio/>
      <PortfolioSkills/>
    </main>
    <ContactSection/>
  </div>
}
