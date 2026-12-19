'use client'

import Image from 'next/image'
import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

const stack = [
  ['Interfaces', 'رابط کاربری', 'JavaScript · TypeScript · React · Next.js · Tailwind CSS · shadcn/ui', 'Responsive storefronts and dashboards that work in multiple languages.', 'فروشگاه و داشبورد چندزبانه برای موبایل و دسکتاپ.'],
  ['Data & infrastructure', 'داده و زیرساخت', 'PostgreSQL · Redis · Docker · DevOps', 'I design the database, connect APIs, cache frequent requests and automate deployment.', 'پایگاه داده را طراحی می‌کنم، سرویس‌ها را متصل می‌کنم و فرایند استقرار را خودکار می‌کنم.'],
  ['AI integration', 'هوش مصنوعی', 'AI · APIs · TypeScript', 'Search across your documents, summarize inquiries or draft replies for your team to review.', 'جست‌وجو در اسناد، خلاصه‌سازی درخواست‌ها و آماده‌سازی پیش‌نویس پاسخ برای بازبینی تیم شما.'],
  ['Motion', 'حرکت', 'GSAP · Framer Motion · Lenis', 'I build scroll sequences and touch interactions with a reduced-motion alternative.', 'برای اسکرول و لمس، انیمیشن طراحی می‌کنم و نسخه‌ای با حرکت کمتر هم در نظر می‌گیرم.'],
]

const faq = [
  ['What do you need to quote a project?', 'برای برآورد هزینه چه اطلاعاتی لازم است؟', 'Tell me who will use the site, what they should be able to do and when you need it. A rough outline is enough to start.', 'بگویید مخاطب سایت کیست، چه کارهایی باید بتواند انجام دهد و چه زمانی به سایت نیاز دارید. برای شروع یک توضیح کوتاه کافی است.'],
  ['Can you work on an existing site?', 'روی سایت فعلی من هم کار می‌کنید؟', 'Yes. Send a public link and describe where customers get stuck. I’ll review that flow before recommending changes.', 'بله. لینک عمومی سایت و توضیحی دربارهٔ مشکل مشتریان بفرستید تا قبل از پیشنهاد تغییر، مسیر کاربر را بررسی کنم.'],
  ['What happens at handover?', 'در زمان تحویل چه اتفاقی می‌افتد؟', 'We walk through the live site, how to update content and how to deploy changes. We can agree on ongoing support separately.', 'با هم سایت منتشرشده، روش ویرایش محتوا و انتشار تغییرات را مرور می‌کنیم. برای پشتیبانی مستمر می‌توانیم جداگانه توافق کنیم.'],
]

export function Studio({ questions = false }) {
  const { isFa: f } = useLanguage()
  const title = questions ? (f ? 'پرسش‌های متداول' : 'Before we start') : f ? 'تخصص‌ها' : 'Engineering'
  return (
    <section className="studio" id={questions ? 'faq' : 'expertise'}>
      <div>
        <h2>{title}</h2>
        {!questions && (
          <figure className="exposure">
            <Image src="/images/profile-light.png" width={490} height={273} alt={f ? 'الیاس فرقانی' : 'Elyas Forghani'} />
          </figure>
        )}
      </div>
      <div>
        {(questions ? faq : stack).map(([en, fa, ...body], i) => (
          <details key={en} open={!questions && i === 0}>
            <summary>
              <span dir="auto">{f ? fa : en}</span>
            </summary>
            {!questions && <b dir="ltr">{body[0]}</b>}
            <p dir="auto">{body.at(f ? -1 : -2)}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function Brief({ email }) {
  const { isFa: f } = useLanguage()
  const [page, setPage] = useState(0)
  const [data, setData] = useState({})
  const [status, setStatus] = useState('')
  const fields = [
    [
      ['type', 'Project type', 'نوع پروژه'],
      ['goal', 'What should visitors be able to do?', 'کاربران چه کاری باید بتوانند انجام دهند؟'],
    ],
    [
      ['time', 'Target date (optional)', 'زمان تحویل (اختیاری)'],
      ['budget', 'Budget and currency (optional)', 'بودجه و واحد پول (اختیاری)'],
    ],
    [
      ['name', 'Your name', 'نام شما'],
      ['email', 'Your email', 'ایمیل شما'],
    ],
  ]
  const types = f
    ? ['وب‌سایت', 'فروشگاه', 'وب‌اپلیکیشن', 'هوش مصنوعی', 'تجربهٔ تعاملی', 'سایر']
    : ['Website', 'Online store', 'Web app', 'AI integration', 'Interactive experience', 'Other']
  const draft = fields
    .flat()
    .filter(([key]) => data[key]?.trim())
    .map(([key, en, fa]) => (f ? fa : en) + ' — ' + (key === 'type' ? types[data.type] : data[key]))
    .join('\n')

  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(
    `Portfolio inquiry — ${data.name || (f ? 'سفارش جدید' : 'New project')}`
  )}&body=${encodeURIComponent(draft)}`

  async function submit(e) {
    e.preventDefault()
    if (page < 3) {
      setPage(page + 1)
      setStatus('')
      return
    }
    if (status === 'sending') return
    setStatus('sending')
    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      setStatus(response.ok && (await response.json()).sent ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="p-5 bg-[#faf9f6] border border-[#e2e0da] space-y-3">
        <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#ff5b00] text-white text-sm font-bold" aria-hidden="true">
          ✓
        </div>
        <p className="text-sm font-semibold text-[#0d0d0d]">
          {f ? 'درخواست شما ارسال شد. ممنونم!' : 'Your inquiry was sent. Thank you!'}
        </p>
        <p className="text-xs text-[#55534e] leading-relaxed">
          {f ? 'ظرف کمتر از ۲۴ ساعت پاسخ می‌دهم.' : 'I’ll reply directly within 24 hours.'}
        </p>
        <button
          type="button"
          onClick={() => {
            setData({})
            setPage(0)
            setStatus('')
          }}
          className="inline-flex items-center px-3.5 py-2 border border-[#0d0d0d] bg-white hover:bg-[#0d0d0d] hover:text-white text-[11px] font-mono uppercase tracking-wider text-[#0d0d0d] transition-colors cursor-pointer"
        >
          {f ? 'ارسال درخواست جدید' : 'Send another brief'}
        </button>
      </div>
    )
  }

  return (
    <form className="brief" onSubmit={submit}>
      <div className="grid grid-cols-4 gap-1.5" aria-hidden="true" style={{ display: 'grid', marginTop: 0 }}>
        {[0, 1, 2, 3].map((step) => (
          <span
            key={step}
            className={`h-1 transition-colors duration-200 ${
              step <= page ? 'bg-[#ff5b00]' : 'bg-[#e2e0da]'
            }`}
          />
        ))}
      </div>
      <strong aria-live="polite">
        {(f ? ['پروژه', 'برنامه', 'اطلاعات تماس', 'مرور درخواست'] : ['Project', 'Timing & budget', 'Contact details', 'Review brief'])[page]} ·{' '}
        {page + 1}/4
      </strong>
      {fields[page]?.map(([key, en, fa]) => {
        const props = {
          value: data[key] ?? '',
          required: page !== 1,
          onChange: (e) => setData({ ...data, [key]: e.target.value }),
        }
        return (
          <label key={key}>
            {f ? fa : en}
            {key === 'type' ? (
              <select {...props}>
                <option value="">—</option>
                {types.map((t, i) => (
                  <option key={i} value={i}>
                    {t}
                  </option>
                ))}
              </select>
            ) : key === 'goal' ? (
              <textarea
                {...props}
                onChange={(e) => {
                  e.target.setCustomValidity(
                    e.target.value.trim() ? '' : f ? 'هدف پروژه را وارد کنید' : 'Enter a project goal'
                  )
                  props.onChange(e)
                }}
                maxLength={400}
                rows={3}
                dir="auto"
              />
            ) : (
              <input
                {...props}
                type={key === 'email' ? 'email' : 'text'}
                maxLength={90}
                pattern={key === 'name' ? '.*\\S.*' : undefined}
              />
            )}
          </label>
        )
      })}
      {page === 3 && <textarea aria-label={f ? 'درخواست' : 'Brief'} readOnly rows={7} value={draft} />}
      <div>
        {page > 0 && (
          <button
            type="button"
            disabled={status === 'sending'}
            onClick={() => {
              setStatus('')
              setPage(page - 1)
            }}
          >
            {f ? 'قبلی' : 'Back'}
          </button>
        )}
        {page < 3 ? (
          <button type="submit">{f ? 'ادامه' : 'Continue'} →</button>
        ) : (
          <>
            <button
              type="button"
              disabled={status === 'sending'}
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(draft)
                  setStatus('ok')
                } catch {
                  setStatus('manual')
                }
              }}
            >
              {f ? 'کپی متن' : 'Copy brief'}
            </button>
            <button type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? (f ? 'در حال ارسال…' : 'Sending…') : f ? 'ارسال درخواست' : 'Send inquiry'} ↗
            </button>
          </>
        )}
      </div>
      {status === 'error' && (
        <div role="alert" className="mt-1 p-3 bg-[#fff4ef] border border-[#ff5b00]/40 text-xs text-[#111111] space-y-2">
          <p>
            {f
              ? 'ارسال خودکار در این محیط فعال نیست. می‌توانید متن سفارش را مستقیم با ایمیل بفرستید:'
              : 'Direct server dispatch is unavailable right now. Send your brief straight from your email app:'}
          </p>
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#ff5b00] text-white font-mono text-xs uppercase tracking-wider"
          >
            {f ? 'ارسال با ایمیل ↗' : 'Open Email App ↗'}
          </a>
        </div>
      )}
      <output>
        {status === 'ok'
          ? f
            ? 'کپی شد'
            : 'Copied'
          : status === 'manual'
            ? f
              ? 'متن را انتخاب و کپی کنید'
              : 'Select and copy the text above'
            : ''}
      </output>
    </form>
  )
}
