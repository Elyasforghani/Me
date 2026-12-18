'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import PortfolioSkills from './PortfolioSkills'
import { trackPointer } from './PortfolioIntro'
import { useLanguage } from '../context/LanguageContext'

export function Background() {
  const { isFa } = useLanguage()
  return (
    <>
      <section id="about" className="profile-band">
        <figure className="portrait-study" onPointerMove={trackPointer}><Image src="/images/Elyas.webp" width={1200} height={1607} sizes="(max-width:767px) 75vw, 32vw" alt={isFa ? 'الیاس فرقانی' : 'Elyas Forghani'} /></figure>
        <div>
          <h2>{isFa ? 'دربارهٔ من' : 'About me'}</h2>
          <p>{isFa ? 'من الیاس فرقانی هستم، مهندس نرم‌افزار. برایم مهم است که کاربر روی یک گوشی کوچک هم به‌راحتی محصولی پیدا کند، زبان سایت را عوض کند یا با صاحب کسب‌وکار تماس بگیرد.' : 'I’m Elyas Forghani, a software engineer. I care about the small interactions that help people find a product, switch languages, or reach a business on their phone.'}</p>
          <a className="resume-link" download href={isFa?'/elyas-forghani-fa.pdf':'/elyas-forghani-en.pdf'}>{isFa?'دانلود رزومه':'Download résumé'} ↓</a>
          <Link href="/about">{isFa ? 'مهارت‌ها و ابزارهای من' : 'My skills and tools'} ↗</Link>
        </div>
      </section>
      <PortfolioSkills />
      <section id="education" className="profile-band">
        <h2>{isFa ? 'مسیر مهندسی من' : 'Engineering journey'}</h2>
        <div>
          <details name="study" open>
            <summary>{isFa ? 'از جست‌وجوی شهر تا پیش‌بینی هوا' : 'From a city search to a forecast'}</summary>
            <p>{isFa ? 'در پروژهٔ هواشناسی یاد گرفتم چطور نام شهر را از کاربر بگیرم، داده‌ها را با جاوااسکریپت دریافت کنم و نتیجه را خوانا نمایش دهم.' : 'Building Weather taught me to connect a city search to an API and turn the response into a readable forecast.'}</p>
            <Link href="/works/weather">{isFa ? 'مشاهدهٔ هواشناسی' : 'Explore Weather'} ↗</Link>
          </details>
          <details name="study">
            <summary>{isFa ? 'عمق دادن به صفحه با اسکرول' : 'Creating depth with scroll'}</summary>
            <p>{isFa ? 'در پروژهٔ پارالاکس، سرعت حرکت لایه‌ها را تغییر دادم تا تصویر عمق بگیرد و متن همچنان خوانا بماند.' : 'In Parallax, I experimented with moving layers at different speeds while keeping the foreground text readable.'}</p>
            <Link href="/works/parallax-portfolio">{isFa ? 'مشاهدهٔ پارالاکس' : 'Explore Parallax'} ↗</Link>
          </details>
          <Hackathons />
        </div>
      </section>
    </>
  )
}

function Hackathons() {
  const [role, setRole] = useState(0)
  const { isFa } = useLanguage()
  const roles = isFa ? ['رابط کاربری','اتصال به API','انیمیشن'] : ['Frontend','API integration','Motion']
  return (
    <details name="study" id="hackathons" className="client-work">
      <summary>{isFa ? 'همکاری در هکاتون' : 'Team up for a hackathon'}</summary>
      <div>
        <p>{isFa ? 'برای هکاتون تیم می‌سازید؟ ایده، زمان رویداد و نقشی را که برای توسعهٔ وب در نظر دارید برایم بفرستید.' : 'Putting together a team? Send me the idea, the event dates, and what you need from a web developer.'}</p>
        <div className="roles">
          {roles.map((name,i)=>
            <button key={i} aria-pressed={role===i} onClick={()=>setRole(i)}>{name}</button>)}
        </div>
        <a href={'mailto:elyasfgidev@gmail.com?subject='+encodeURIComponent((isFa?'دعوت به هکاتون — ':'Hackathon invitation — ')+roles[role])+'&body='+encodeURIComponent(isFa?'ایدهٔ تیم ما\n\nتاریخ رویداد\n':'Our idea\n\nEvent dates\n')}>{isFa ? 'دعوت به تیم' : 'Invite me to your team'} ↗</a>
      </div>
    </details>
  )
}

function Compare({first, second, label}) {
  const [split, move] = useState(50)
  return <figure className="comparison" style={{'--split':split+'%'}}>
    {[second,first].map(file=><Image key={file} src={'/images/projects/'+file+'.webp'} fill sizes="(max-width:767px) 86vw, 48vw" alt="" />)}
    <span aria-hidden>↔</span>
    <input type="range" aria-label={label} value={split} onChange={e=>move(e.target.value)} />
  </figure>
}

export function Blog() {
  const { isFa } = useLanguage()
  return (
    <section id="blog" className="profile-band notes">
      <h2>{isFa ? 'وبلاگ' : 'Blog'}</h2>
      <div>
        <details name="journal">
          <summary>{isFa ? 'چرا جای دکمه‌ها در بیت موسوی ثابت است؟' : 'Why the buttons stay put on Bayt Mousavi'}</summary>
          <Compare first="bayt-current" second="bayt-arabic" label={isFa?'مقایسهٔ فارسی و عربی':'Compare Persian and Arabic'} />
          <p>{isFa ? 'وقتی مسافر بین فارسی و عربی جابه‌جا می‌شود، هنوز دنبال همان اقامتگاه است. برای همین در هر دو نسخه، فهرست اقامتگاه‌ها و راه تماس با میزبان در یک جای ثابت قرار دارند. موقع بررسی ترجمه، طول متن دکمه‌ها را هم روی گوشی چک کنید تا تغییر زبان مسیر کاربر را به هم نزند.' : 'A guest switching from Persian to Arabic is still looking for the same apartment. On Bayt Mousavi, the accommodation link and host contact stay in the same place across both languages. A useful mobile check is to switch languages halfway through a task and see whether a longer label pushes the next action off screen.'}</p>
          <Link href="/works/bayt-mousavi">{isFa ? 'مقایسهٔ دو نسخه' : 'Compare both versions'} ↗</Link>
        </details>
        <details name="journal">
          <summary>{isFa ? 'دو راه برای پیدا کردن یک کارت کلکسیونی' : 'Two ways to find a collectible card'}</summary>
          <Compare first="gpm-feature" second="gpm-collections" label={isFa?'مقایسهٔ شخصیت‌ها و دسته‌بندی‌ها':'Compare characters and categories'} />
          <p>{isFa ? 'یک خریدار شخصیت محبوبش را می‌شناسد و دیگری فقط می‌داند دنبال کارت است. در جی‌پی‌ام، اولی از تصویر شخصیت وارد می‌شود و دومی از دسته‌بندی کارت‌ها. برای طراحی منو، ببینید مشتری موقع ورود چه چیزی را از قبل می‌داند.' : 'One collector knows a character by name. Another just wants to browse cards. GPM Studio gives the first visitor a character to select and the second a product category. When planning a catalog, start by asking what each visitor already knows when they arrive.'}</p>
          <Link href="/works/gpm-studio">{isFa ? 'دیدن فروشگاه' : 'See the storefront'} ↗</Link>
        </details>
      </div>
    </section>
  )
}
