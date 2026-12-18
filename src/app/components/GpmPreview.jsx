"use client"
import Image from 'next/image'
import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

export default function GpmPreview({ compact = false }) {
  const { isFa } = useLanguage()
  const [dashboard, setCatalog] = useState(false)
  return (
<div className={compact ? "hero-project-demo is-compact" : "hero-project-demo"}>
  <div className="hero-project-demo-copy">
    <h2>GPM Studio</h2>
    {!compact && <p>{isFa ? 'از ویترین فروشگاه تا دسته‌بندی محصولات.' : 'Explore the storefront and the product categories.'}</p>}
    <div className="hero-demo-controls" role="group" aria-label={isFa ? 'نمای پروژه' : 'Project view'}>
      <button type="button" aria-pressed={!dashboard} onClick={() => setCatalog(false)}>{isFa ? 'فروشگاه' : 'Storefront'}</button>
      <button type="button" aria-pressed={dashboard} onClick={() => setCatalog(true)}>{isFa ? 'دسته‌بندی محصولات' : 'Catalog'}</button>
    </div>
    </div>
  <Image width={1920} height={868} sizes="(max-width:767px) 86vw, 50vw" key={String(dashboard)} src={dashboard ? '/images/projects/gpm-collections.webp' : '/images/projects/gpm-latest.jpg'} alt={dashboard ? (isFa ? 'دسته‌بندی محصولات فروشگاه' : 'GPM Studio product categories') : (isFa ? 'ویترین فروشگاه جی‌پی‌ام' : 'GPM Studio storefront')} loading="lazy" />
</div>
  )
}
