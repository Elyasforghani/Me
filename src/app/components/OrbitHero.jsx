'use client'

import { useLayoutEffect, useRef } from 'react'
import Image from 'next/image'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const PROJECT_THUMBS = [
  '/images/projects/gpm-latest.jpg',
  '/images/projects/kazhro-hero.jpg',
  '/images/projects/bayt-current.webp',
]

const MOBILE_ORBIT_ITEMS = [
  { type: 'tile', src: '/images/projects/gpm-latest.jpg', alt: 'GPM Studio Storefront' },
  { type: 'pill', label: 'E-Commerce', sub: 'GPM Studio' },
  { type: 'tile', src: '/images/projects/kazhro-hero.jpg', alt: 'Kazhro Travel Platform' },
  { type: 'tile', src: '/images/projects/bayt-hero-ar.jpg', alt: 'Bayt Mousavi Arabic Hero' },
  { type: 'pill', label: 'High Speed', sub: 'Custom Next.js' },
  { type: 'tile', src: '/images/projects/gpm-leon-ada.jpg', alt: 'GPM Leon & Ada Artwork' },
  { type: 'tile', src: '/images/projects/gpm-categories.jpg', alt: 'GPM Product Categories' },
  { type: 'tile', src: '/images/projects/hope-church-menu.jpg', alt: 'Hope City Church Menu' },
  { type: 'pill', label: 'Bilingual', sub: 'EN / FA RTL' },
  { type: 'tile', src: '/images/projects/gpm-admin-blurred.jpg', alt: 'GPM Admin Panel' },
  { type: 'tile', src: '/images/projects/bayt-map.jpg', alt: 'Bayt Mousavi Map Guide' },
  { type: 'tile', src: '/images/projects/gpm-magazine-admin.jpg', alt: 'GPM Magazine Admin' },
  { type: 'tile', src: '/images/projects/bayt-auth.jpg', alt: 'Bayt Mousavi Guest Auth' },
]

const MOBILE_CSS = `
@keyframes oh-mob-scroll{from{transform:translate3d(0,0,0)}to{transform:translate3d(-50%,0,0)}}
@keyframes oh-mob-pulse{0%{stroke-dashoffset:48;opacity:0}12%{opacity:1}65%{opacity:1}80%,100%{stroke-dashoffset:-520;opacity:0}}
@keyframes oh-mob-spin{to{transform:rotate(360deg)}}
.oh-mob-track{display:flex;width:max-content;gap:12px;will-change:transform;animation:oh-mob-scroll 34s linear infinite}
.oh-mob-mask{-webkit-mask-image:linear-gradient(to right,transparent,black 10%,black 90%,transparent);mask-image:linear-gradient(to right,transparent,black 10%,black 90%,transparent)}
.oh-mob-pulse{stroke:#ff5b00;stroke-width:1.6;stroke-linecap:round;stroke-dasharray:46 540;animation:oh-mob-pulse 4.8s cubic-bezier(.45,0,.3,1) infinite}
.oh-mob-badge-spin{animation:oh-mob-spin 22s linear infinite}
@media (prefers-reduced-motion: reduce){.oh-mob-track,.oh-mob-pulse,.oh-mob-badge-spin{animation:none!important}}
`

// 1440x900 desktop stage scaled cleanly to container width (no duplicate navbar; sits right under Header.jsx)
const CSS = `
:where(.oh *){box-sizing:border-box;margin:0;padding:0}
.oh{position:relative;width:100%;height:calc(900px * var(--oh-s,1));overflow:hidden;background:#f5f4f0;border-bottom:1px solid #e2e0da}
.oh .oh-stage{position:absolute;left:50%;top:0;width:1440px;height:900px;transform:translateX(-50%) scale(var(--oh-s,1));transform-origin:top center;font-family:'Inter Variable','Estedad Variable','Vazirmatn Variable',system-ui,sans-serif;color:#0d0d0d;-webkit-font-smoothing:antialiased;line-height:normal;letter-spacing:normal;text-align:left;font-weight:400}
.oh a{color:inherit;text-decoration:none}
.oh .abs{position:absolute}

/* headline */
.oh .h1{left:0;right:0;top:52px;text-align:center;font-family:'Newsreader',Georgia,serif;color:#0d0d0d}
.oh .h1 .l1{display:block;font-weight:500;font-size:96px;line-height:86px;letter-spacing:-.045em;word-spacing:.04em}
.oh .h1 .l2{display:block;font-style:italic;font-weight:400;font-size:94px;line-height:88px;letter-spacing:-.04em;word-spacing:.04em}
.oh .h1.fa{font-family:'Lalezar','Estedad Variable',system-ui,sans-serif;direction:rtl}
.oh .h1.fa .l1,.oh .h1.fa .l2{font-style:normal;font-weight:400;font-size:82px;line-height:92px;letter-spacing:0;word-spacing:0}
.oh .h1.fa .l2{color:#ff5b00}
.oh .sub{left:0;right:0;top:248px;text-align:center;font-size:16.5px;line-height:23px;color:#66645e;letter-spacing:-.01em}
.oh .sub.fa{font-family:'Estedad Variable','Vazirmatn Variable',system-ui,sans-serif;direction:rtl;letter-spacing:0;font-size:17.5px;line-height:27px}
.oh .btn{top:318px;height:48px;border-radius:24px;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:500;letter-spacing:-.015em;cursor:pointer;transition:background-color .22s,border-color .22s,color .22s,transform .22s}
.oh .go{left:542px;width:184px;background:#0d0d0d;color:#fff;box-shadow:0 12px 26px -12px rgba(13,13,13,.45)}
.oh .go:hover{background:#ff5b00;transform:translateY(-1px)}
.oh .watch{left:740px;width:162px;background:#fdfcfa;color:#0d0d0d;box-shadow:inset 0 0 0 1px #e2e0da,0 6px 18px -12px rgba(0,0,0,.16)}
.oh .watch:hover{box-shadow:inset 0 0 0 1px #0d0d0d;transform:translateY(-1px)}
.oh .watch i{width:21px;height:21px;border-radius:50%;background:#ff5b00;display:grid;place-items:center;font-style:normal}
.oh .watch i svg{width:9px;height:9px}

/* centre: portrait inside 3D cylindrical ring of curved glass panels & real project tiles */
.oh .scene{left:0;top:0;width:1440px;height:900px;perspective:1980px;perspective-origin:907px 665px;pointer-events:none}
.oh .world{position:absolute;inset:0;transform-style:preserve-3d}
.oh .man{position:absolute;left:450px;top:372px;width:540px;height:540px;object-fit:contain;object-position:bottom center;max-width:none;transform:translateZ(0);filter:drop-shadow(0 28px 44px rgba(13,13,13,.16))}
.oh .ringwrap{position:absolute;left:729px;top:658px;width:0;height:0;transform-style:preserve-3d}
.oh .orb{position:absolute;left:0;top:0;transform-style:preserve-3d;transform:rotateX(15.7deg) rotateZ(-2.8deg)}
.oh .spin,.oh .pnl{position:absolute;left:0;top:0;transform-style:preserve-3d}
.oh .path{position:absolute;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(13,13,13,.14);clip-path:inset(0 0 50% 0)}
.oh .st{position:absolute;overflow:hidden;transition:opacity .5s}
.oh .pn{position:absolute;left:0;top:0;border-radius:14px;overflow:hidden}
.oh .pn.glass{background:linear-gradient(100deg,#efefed,#faf9f6 42%,#e5e3de);box-shadow:inset 0 0 0 1px #fff,inset 0 -14px 24px rgba(0,0,0,.04)}
.oh .pn.tile{background:#121212 center/cover no-repeat;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.55)}
.oh .pn.drk{background:linear-gradient(90deg,#161616,#4b4b4b 65%,#cfcdc8)}
.oh .pn .ct{position:absolute;inset:0;transition:opacity .35s}
.oh .bk .pn .ct{opacity:0}
.oh .bk .pn,.oh .bk .pn.tile,.oh .bk .pn.drk{background:#e7e5df!important;box-shadow:none}
.oh .pn i{position:absolute;left:18px;top:50%;width:27px;height:27px;margin-top:-13.5px;border-radius:8px;display:grid;place-items:center;box-shadow:inset 0 1px 0 rgba(255,255,255,.55)}
.oh .pn i svg{width:13px;height:13px}
.oh .pn b{position:absolute;left:55px;font-size:18px;font-weight:600;letter-spacing:-.025em;color:#111;line-height:20px;white-space:nowrap}
.oh .pn small{position:absolute;left:55px;font-size:10.5px;color:#66645e;letter-spacing:-.005em;white-space:nowrap}
.oh .ic-o{background:linear-gradient(150deg,#ffb88a,#ff5b00)}
.oh .ic-p{background:linear-gradient(150deg,#d2c3ff,#8b6cf6)}
.oh .ic-g{background:linear-gradient(150deg,#a8f0c6,#16a34a)}
.oh .ic-b{background:linear-gradient(150deg,#b9d4ff,#3b82f6)}
.oh .ic-k{background:linear-gradient(150deg,#ffc0d2,#ec4899)}
.oh .ic-t{background:linear-gradient(150deg,#a8f0de,#0d9488)}

/* animated SVG guide curves */
.oh .lines{left:0;top:0;width:1440px;height:900px;pointer-events:none;overflow:visible}
.oh .lines path{fill:none;stroke:#d0cec7;stroke-width:1.15}
.oh .lines .pulse{stroke:#ff5b00;stroke-width:1.6;stroke-linecap:round;stroke-dasharray:28 600;animation:oh-pulse 5.2s cubic-bezier(.45,0,.3,1) 2.2s infinite both}
.oh .lines .pulse.r{animation-delay:4s}

/* floating tilted cards */
.oh .card{position:absolute;border-radius:22px;background:#fdfdfc;box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 0 0 1px rgba(13,13,13,.06),0 22px 40px -22px rgba(25,20,15,.26)}
.oh .cardL{left:98px;top:188px;width:214px;height:196px;transform:rotate(-5.5deg)}
.oh .cardR{left:1126px;top:292px;width:206px;height:186px;transform:rotate(7deg)}
.oh .cardL .wave{position:absolute;left:28px;top:28px;width:34px;height:34px;border-radius:50%;background:#f1efe9;display:flex;align-items:center;justify-content:center;gap:2.4px}
.oh .wave b{width:2px;border-radius:2px;background:#ff5b00;animation:oh-eq 1.2s ease-in-out infinite}
.oh .wave b:nth-child(1){height:5px;animation-delay:-.2s}.oh .wave b:nth-child(2){height:11px;animation-delay:-.5s}.oh .wave b:nth-child(3){height:16px;animation-delay:-.1s}.oh .wave b:nth-child(4){height:11px;animation-delay:-.7s}.oh .wave b:nth-child(5){height:5px;animation-delay:-.35s}
.oh .card h4{position:absolute;font-size:17px;line-height:21px;font-weight:600;letter-spacing:-.025em;color:#0d0d0d}
.oh .card p{position:absolute;font-size:13px;line-height:17.5px;color:#66645e;letter-spacing:-.01em}
.oh .cardL h4{left:28px;top:79px}.oh .cardL p{left:28px;top:128px}
.oh .cardR h4{left:26px;top:78px}.oh .cardR p{left:26px;top:126px}
.oh .card.fa h4,.oh .card.fa p{font-family:'Estedad Variable','Vazirmatn Variable',system-ui,sans-serif;direction:rtl;letter-spacing:0;right:26px;left:auto;text-align:right}
.oh .stack{position:absolute;left:26px;top:26px;display:flex}
.oh .stack i{width:30px;height:30px;border-radius:50%;background:#222 center/cover;box-shadow:0 0 0 2px #fdfdfc;margin-right:-8px}
.oh .stack i.plus{background:#0d0d0d;display:grid;place-items:center;font-style:normal;font-size:15px;font-weight:500;color:#fff;box-shadow:0 4px 12px -4px rgba(0,0,0,.22),0 0 0 2px #fdfdfc}

/* rotating circular badge */
.oh .badge{left:1256px;top:88px;width:96px;height:96px}
.oh .badge .orb{width:96px;height:96px;animation:oh-spin 22s linear infinite}
.oh .badge text{font-family:'JetBrains Mono Variable',monospace;font-size:8.4px;font-weight:600;letter-spacing:.18em;fill:#0d0d0d}
.oh .badge .star{position:absolute;left:34px;top:34px;width:28px;height:28px}

/* corner captions */
.oh .tl-line{left:84px;top:666px;width:29px;height:2px;background:#ff5b00;border-radius:1px}
.oh .trusted{left:84px;top:682px;font-size:15px;line-height:20px;color:#55534e;letter-spacing:-.01em}
.oh .avs{left:84px;top:738px;display:flex}
.oh .avs i{width:34px;height:34px;border-radius:50%;background:#111 center/cover;box-shadow:0 0 0 2.5px #f5f4f0;margin-right:-8px}
.oh .avs i.plus{background:#ff5b00;display:grid;place-items:center;font-style:normal;font-size:15px;font-weight:600;color:#fff;box-shadow:0 6px 16px -6px rgba(255,91,0,.4),0 0 0 2.5px #f5f4f0}
.oh .br-star{left:1264px;top:704px;width:22px;height:24px}
.oh .br-line{left:1218px;top:746px;width:28px;height:2px;background:#ff5b00;border-radius:1px}
.oh .calm{left:1264px;top:742px;font-size:15.5px;line-height:20px;color:#55534e;letter-spacing:-.01em}

/* motion */
@keyframes oh-rise{from{opacity:.92;translate:0 10px}to{opacity:1;translate:0 0}}
@keyframes oh-head{from{opacity:0;transform:translateY(48px) scale(.97)}to{opacity:1;transform:none}}
@keyframes oh-popL{from{opacity:0;transform:rotate(-14deg) translate(-24px,16px) scale(.9)}to{opacity:1;transform:rotate(-5.5deg)}}
@keyframes oh-popR{from{opacity:0;transform:rotate(16deg) translate(24px,16px) scale(.9)}to{opacity:1;transform:rotate(7deg)}}
@keyframes oh-floatA{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -9px;rotate:-1deg}}
@keyframes oh-floatB{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -8px;rotate:1.2deg}}
@keyframes oh-draw{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}}
@keyframes oh-pulse{0%{stroke-dashoffset:28;opacity:0}8%{opacity:1}55%{opacity:1}70%,100%{stroke-dashoffset:-330;opacity:0}}
@keyframes oh-spin{to{transform:rotate(360deg)}}
@keyframes oh-twinkle{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(.8) rotate(45deg)}}
@keyframes oh-eq{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.45)}}
@keyframes oh-pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
@keyframes oh-ringin{from{transform:translateY(52px) scale(.75)}to{transform:none}}
@keyframes oh-facein{from{opacity:0}to{opacity:1}}

.oh .h1 .l1{animation:oh-rise .55s cubic-bezier(.2,.8,.2,1) 0s both}
.oh .h1 .l2{animation:oh-rise .55s cubic-bezier(.2,.8,.2,1) .06s both}
.oh .sub{animation:oh-rise .55s cubic-bezier(.2,.8,.2,1) .12s both}
.oh .go{animation:oh-rise .5s cubic-bezier(.2,.8,.2,1) .16s both}
.oh .watch{animation:oh-rise .5s cubic-bezier(.2,.8,.2,1) .2s both}
.oh .man{animation:oh-head 1.2s cubic-bezier(.2,.8,.2,1) .3s both}
.oh .ringwrap{animation:oh-ringin 1.5s cubic-bezier(.2,.8,.2,1) .5s both}
.oh .st,.oh .path{animation:oh-facein 1s ease .7s both}
.oh .cardL{animation:oh-popL 1s cubic-bezier(.2,1.25,.35,1) .8s both}
.oh .cardR{animation:oh-popR 1s cubic-bezier(.2,1.25,.35,1) .95s both}
.oh .cardL .float{animation:oh-floatA 6s ease-in-out 1.8s infinite}
.oh .cardR .float{animation:oh-floatB 6.8s ease-in-out 2.2s infinite}
.oh .float{position:absolute;inset:0;border-radius:inherit}
.oh .lines .base{stroke-dasharray:var(--len);animation:oh-draw 1.2s cubic-bezier(.5,0,.2,1) 1.15s both}
.oh .badge{animation:oh-pop .8s cubic-bezier(.2,1.3,.4,1) .8s both}
.oh .badge .star,.oh .br-star{animation:oh-twinkle 4s ease-in-out 1.8s infinite}
.oh .corner{animation:oh-rise .9s cubic-bezier(.2,.8,.2,1) 1s both}
.oh .avs i{animation:oh-pop .55s cubic-bezier(.2,1.4,.4,1) both}
.oh .avs i:nth-child(1){animation-delay:1.1s}.oh .avs i:nth-child(2){animation-delay:1.18s}.oh .avs i:nth-child(3){animation-delay:1.26s}.oh .avs i:nth-child(4){animation-delay:1.34s}

.oh.still *,.oh.still *::before{animation:none!important}
.oh.still .lines .pulse{display:none}
`

const ICON_SVG =
  '<svg viewBox="0 0 12 12" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 9.5L9.5 2.5M4 2.5h5.5V8"/></svg>'

// [angle, arc, y, height, kind, extra]
// Positioned cleanly around torso/shoulders (y >= 8) so orbiting panels never cover the portrait's face
const ORBIT_PANELS = [
  [-18.1, 33.5, 16, 84.2, 'card', ['ic-o', 'E-Commerce', 'GPM Studio · Live', '/images/projects/gpm-latest.jpg']],
  [-4.9, 29.2, 118, 74.5, 'card', ['ic-p', 'Admin & Orders', 'Custom Dashboards']],
  [47.3, 38.9, 54, 74.1, 'card', ['ic-g', 'High Speed', 'Custom Next.js Builds']],
  [-41.5, 29.6, 98, 89.7, 'tile', '/images/projects/kazhro-hero.jpg'],
  [44.3, 29, 157.6, 75.6, 'tile', '/images/projects/gpm-admin-blurred.jpg'],
  [-72, 24, 24, 80, 'tile', '/images/projects/gpm-magazine-admin.jpg'],
  [-103.8, 24, 8, 92, 'card', ['ic-b', 'Bilingual', 'Native EN / FA RTL']],
  [80, 24, 116, 78, 'tile', '/images/projects/bayt-map.jpg'],
  [112.6, 24, 14, 84, 'tile', '/images/projects/bayt-hero-ar.jpg'],
  [-105.2, 21, 98, 73, 'tile', '/images/projects/bayt-current.webp'],
  [-127.3, 22, 82, 78, 'tile', '/images/projects/hope-church-menu.jpg'],
  [115.5, 25, 124, 70, 'card', ['ic-k', 'AI & Automation', 'Smart Workflows']],
  [150, 22, 10, 92, 'card', ['ic-t', 'Interactive UI', 'Bespoke Motion']],
  [178, 26, 78, 84, 'tile', '/images/projects/gpm-categories.jpg'],
  [-150, 26, 12, 84, 'tile', '/images/projects/gpm-leon-ada.jpg'],
  [-175, 22, 146, 74, 'tile', '/images/projects/bayt-auth.jpg'],
]

function renderPanelInner(kind, extra, W, H) {
  if (kind === 'card') {
    const bg = extra[3]
      ? `background:linear-gradient(90deg,rgba(251,250,247,.95) 42%,rgba(251,250,247,.32)),url(${extra[3]}) center/cover;`
      : ''
    return `<div class="pn glass" style="width:${W}px;height:${H}px;${bg}"><div class="ct"><i class="${extra[0]}">${ICON_SVG}</i><b style="top:${H / 2 - 20}px">${extra[1]}</b><small style="top:${H / 2 + 4}px">${extra[2]}</small></div></div>`
  }
  if (kind === 'tile') {
    return `<div class="pn tile" style="width:${W}px;height:${H}px;background-image:url(${extra});background-position:center"></div>`
  }
  return `<div class="pn ${kind}" style="width:${W}px;height:${H}px"></div>`
}

export default function OrbitHero({ ringSeconds = 46 }) {
  const { isFa } = useLanguage()
  const rootRef = useRef(null)
  const spinRef = useRef(null)

  useLayoutEffect(() => {
    const el = rootRef.current
    if (!el) return
    const updateScale = () => {
      const availW = el.clientWidth || window.innerWidth
      const availH = Math.max(580, window.innerHeight - 64)
      const scale = Math.min(availW / 1440, availH / 900, 1.04)
      el.style.setProperty('--oh-s', String(scale))
    }
    updateScale()
    const ro = new ResizeObserver(updateScale)
    ro.observe(el)
    window.addEventListener('resize', updateScale)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', updateScale)
    }
  }, [])

  useLayoutEffect(() => {
    const rootEl = rootRef.current
    const spin = spinRef.current
    if (!rootEl || !spin) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) rootEl.classList.add('still')

    const R = 339
    const MAXSTEP = 3.4
    const SPEED = 360 / ringSeconds
    spin.innerHTML = ''
    spin.parentNode?.querySelector('.path')?.remove()

    const path = document.createElement('div')
    path.className = 'path'
    path.style.cssText = `width:${2 * (R + 3)}px;height:${2 * (R + 3)}px;left:${-(R + 3)}px;top:${-(R + 3)}px;transform:translateY(-16px) rotateX(90deg)`
    spin.parentNode?.insertBefore(path, spin)

    const panels = ORBIT_PANELS.map((p) => {
      const [phi, arc, y, H, kind, extra] = p
      const n = Math.ceil(arc / MAXSTEP)
      const d = arc / n
      const rad = Math.PI / 180
      const W = R * arc * rad
      const slice = W / n
      const chord = 2 * R * Math.sin((d * rad) / 2) + 1.2
      const el = document.createElement('div')
      el.className = 'pnl'
      let html = ''
      for (let i = 0; i < n; i++) {
        const a = phi - arc / 2 + d * (i + 0.5)
        html += `<div class="st" style="width:${chord.toFixed(2)}px;height:${H}px;left:${(-chord / 2).toFixed(2)}px;top:${y - H / 2}px;transform:rotateY(${a.toFixed(3)}deg) translateZ(${(R * Math.cos((d * rad) / 2)).toFixed(2)}px)"><div style="position:absolute;top:0;left:${(-(i * slice) - (chord - slice) / 2).toFixed(2)}px">${renderPanelInner(kind, extra, W.toFixed(1), H)}</div></div>`
      }
      el.innerHTML = html
      spin.appendChild(el)
      return { el, phi, back: null }
    })

    const place = (a) => {
      spin.style.transform = `rotateY(${a.toFixed(2)}deg)`
      panels.forEach((p) => {
        const b = Math.cos(((p.phi + a) * Math.PI) / 180) < 0.02
        if (b !== p.back) {
          p.back = b
          p.el.classList.toggle('bk', b)
        }
      })
    }

    place(0)
    if (reduceMotion) return () => path.remove()

    let raf = 0
    const t0 = performance.now()
    const loop = (now) => {
      place(((now - t0) / 1000) * SPEED)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      path.remove()
    }
  }, [ringSeconds])

  return (
    <>
      {/* Dedicated Mobile Orbit Stage (< 768px) */}
      <section className="md:hidden relative overflow-hidden bg-[#f5f4f0] border-b border-[#e2e0da] px-5 pt-8 pb-0">
        <style>{MOBILE_CSS}</style>

        <div dir={isFa ? 'rtl' : 'ltr'} className={`text-center space-y-3.5 ${isFa ? 'fa-text' : ''}`}>
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#66645e]">
            <span className="w-2 h-2 rounded-full bg-[#ff5b00]" aria-hidden="true" />
            <span>{isFa ? 'فول‌استک و هوش مصنوعی' : 'FULL-STACK & AI'}</span>
          </div>

          <h1
            className={
              isFa
                ? 'fa-display text-[2.35rem] sm:text-5xl leading-[1.12] text-[#0d0d0d]'
                : "font-['Newsreader',Georgia,serif] text-[2.35rem] sm:text-5xl leading-[0.96] tracking-[-0.04em] text-[#0d0d0d]"
            }
          >
            {isFa ? (
              <>
                ساخت فروشگاه و
                <br />
                <span className="text-[#ff5b00]">وب‌اپلیکیشن‌های سریع.</span>
              </>
            ) : (
              <>
                Fast websites &amp;
                <br />
                <em className="italic font-normal">full-stack stores.</em>
              </>
            )}
          </h1>

          <p className="text-[13.5px] sm:text-sm text-[#66645e] leading-relaxed max-w-xs sm:max-w-sm mx-auto">
            {isFa
              ? 'فروشگاه‌های اختصاصی Next.js، وب‌سایت‌های دوزبانه و پنل‌های مدیریت — از دیتابیس تا رابط کاربری.'
              : 'Next.js storefronts, bilingual websites, and custom admin panels — built end to end.'}
          </p>

          <div className="flex items-center justify-center gap-2.5 pt-1.5">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0d0d0d] hover:bg-[#ff5b00] text-white text-[13px] font-medium transition-colors whitespace-nowrap"
            >
              <span>{isFa ? 'شروع پروژه' : 'Start a project'}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-[#e2e0da] text-[#0d0d0d] text-[13px] font-medium whitespace-nowrap"
            >
              <span>{isFa ? 'نمونه‌کارها' : 'Selected work'}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#ff5b00]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Mobile Orbit Portrait Stage */}
        <div className="relative mt-6 h-[340px] sm:h-[400px] -mx-5 overflow-hidden flex items-end justify-center">
          {/* Background SVG tilted orbital guide rings + orange pulse */}
          <svg
            aria-hidden="true"
            viewBox="0 0 420 260"
            className="pointer-events-none absolute inset-x-0 bottom-8 w-full h-[210px] sm:h-[240px] z-0"
            fill="none"
          >
            <g transform="rotate(-7 210 130)">
              <ellipse cx="210" cy="130" rx="198" ry="62" stroke="#d0cec7" strokeWidth="1.15" />
              <ellipse
                cx="210"
                cy="130"
                rx="198"
                ry="62"
                className="oh-mob-pulse"
              />
            </g>
            <g transform="rotate(6 210 140)">
              <ellipse
                cx="210"
                cy="140"
                rx="186"
                ry="48"
                stroke="#dcd9d2"
                strokeWidth="1"
                strokeDasharray="4 5"
              />
            </g>
          </svg>

          {/* Compact Rotating Circular Engineering Badge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 right-4 z-10 w-16 h-16"
          >
            <svg className="oh-mob-badge-spin w-16 h-16" viewBox="0 0 96 96">
              <defs>
                <path
                  id="oh-mob-circ"
                  d="M48 48m-38 0a38 38 0 1 1 76 0a38 38 0 1 1 -76 0"
                />
              </defs>
              <text
                style={{
                  fontFamily: "'JetBrains Mono Variable', monospace",
                  fontSize: '9px',
                  fontWeight: 600,
                  letterSpacing: '0.16em',
                  fill: '#0d0d0d',
                }}
              >
                <textPath href="#oh-mob-circ" startOffset="0" textLength="232">
                  FULL-STACK &amp; AI • NEXT.JS •
                </textPath>
              </text>
            </svg>
            <svg
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5"
              viewBox="-15 -15 30 30"
            >
              <path
                d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z"
                fill="#0d0d0d"
              />
            </svg>
          </div>

          {/* Center Cutout Portrait */}
          <Image
            src="/images/elyas-cutout.png"
            width={1254}
            height={1254}
            priority
            sizes="(max-width: 640px) 82vw, 380px"
            alt={isFa ? 'الیاس فرقانی' : 'Elyas Forghani'}
            className="relative z-10 h-[310px] sm:h-[365px] w-auto object-contain object-bottom drop-shadow-[0_20px_32px_rgba(13,13,13,0.18)]"
          />

          {/* Foreground Tilted Orbiting Project Strip */}
          <div
            aria-hidden="true"
            className="oh-mob-mask pointer-events-none absolute bottom-6 left-[-6%] right-[-6%] z-20 -rotate-2 overflow-hidden py-3"
          >
            <div className="oh-mob-track">
              {[...MOBILE_ORBIT_ITEMS, ...MOBILE_ORBIT_ITEMS].map((item, idx) =>
                item.type === 'pill' ? (
                  <div
                    key={`${item.label}-${idx}`}
                    className="h-[76px] px-4 rounded-xl bg-[#fbfaf7]/90 backdrop-blur-md border border-white shadow-[0_12px_28px_-10px_rgba(13,13,13,0.28)] shrink-0 flex items-center gap-2.5"
                  >
                    <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#ffb88a] to-[#ff5b00] grid place-items-center shrink-0">
                      <ArrowUpRight className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                    </span>
                    <div className="leading-tight whitespace-nowrap">
                      <span className="block text-[13px] font-semibold text-[#0d0d0d]">
                        {item.label}
                      </span>
                      <span className="block text-[10px] font-mono text-[#66645e]">
                        {item.sub}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div
                    key={`${item.src}-${idx}`}
                    className="relative w-[132px] h-[76px] rounded-xl overflow-hidden border border-white/75 shadow-[0_12px_28px_-10px_rgba(13,13,13,0.38)] shrink-0 bg-[#121212]"
                  >
                    <Image
                      src={item.src}
                      alt=""
                      fill
                      sizes="132px"
                      className="object-cover object-top"
                    />
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Desktop 3D Cylindrical OrbitHero Stage (>= 768px) */}
      <section
        ref={rootRef}
        aria-label={isFa ? 'معرفی الیاس فرقانی' : 'Elyas Forghani Hero'}
        className="oh hidden md:block"
      >
        <style>{CSS}</style>
        <div className="oh-stage">
          <h1 className={`abs h1${isFa ? ' fa' : ''}`}>
            <span className="l1">{isFa ? 'ساخت فروشگاه و' : 'Fast websites &'}</span>
            <span className="l2">{isFa ? 'وب‌اپلیکیشن‌های سریع.' : 'full-stack stores.'}</span>
          </h1>

          <p className={`abs sub${isFa ? ' fa' : ''}`}>
            {isFa ? (
              <>
                فروشگاه‌های اختصاصی Next.js، وب‌سایت‌های دوزبانه و پنل‌های مدیریت
                <br />— از دیتابیس تا رابط کاربری.
              </>
            ) : (
              <>
                Next.js storefronts, bilingual websites, and custom admin panels
                <br />— built end to end.
              </>
            )}
          </p>

          <a href="#contact" className={`abs btn go${isFa ? ' fa-text' : ''}`}>
            <span>{isFa ? 'شروع پروژه' : 'Start a project'}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <a href="#work" className={`abs btn watch${isFa ? ' fa-text' : ''}`}>
            <i>
              <ArrowUpRight className="w-2.5 h-2.5 text-white" aria-hidden="true" />
            </i>
            <span>{isFa ? 'نمونه‌کارها' : 'Selected work'}</span>
          </a>

          <svg className="abs lines" viewBox="0 0 1440 900" aria-hidden="true">
            <path
              className="base"
              style={{ '--len': '260' }}
              d="M210 384C212 456 260 526 420 540"
            />
            <path
              className="base"
              style={{ '--len': '240' }}
              d="M1222 478C1218 534 1178 574 1018 590"
            />
            <path className="pulse" d="M210 384C212 456 260 526 420 540" />
            <path className="pulse r" d="M1222 478C1218 534 1178 574 1018 590" />
          </svg>

          {/* 3D Orbit Scene with real transparent portrait */}
          <div className="abs scene">
            <div className="world">
              <img
                className="man"
                src="/images/elyas-cutout.png"
                alt={isFa ? 'الیاس فرقانی' : 'Elyas Forghani'}
              />
              <div className="ringwrap">
                <div className="orb">
                  <div className="spin" ref={spinRef} />
                </div>
              </div>
            </div>
          </div>

          {/* Left Floating Card */}
          <div className={`card cardL${isFa ? ' fa' : ''}`}>
            <div className="float">
              <span className="wave" aria-hidden="true">
                <b />
                <b />
                <b />
                <b />
                <b />
              </span>
              <h4>
                {isFa ? (
                  <>
                    فروشگاه و<br />پنل مدیریت
                  </>
                ) : (
                  <>
                    Storefront +<br />Admin Panel
                  </>
                )}
              </h4>
              <p>
                {isFa ? (
                  <>
                    پیاده‌سازی کامل با
                    <br />سبد خرید و پنل زنده.
                  </>
                ) : (
                  <>
                    Custom storefronts,
                    <br />checkout &amp; live admin.
                  </>
                )}
              </p>
            </div>
          </div>

          {/* Right Floating Card */}
          <div className={`card cardR${isFa ? ' fa' : ''}`}>
            <div className="float">
              <span className="stack" aria-hidden="true">
                {PROJECT_THUMBS.map((src) => (
                  <i key={src} style={{ backgroundImage: `url(${src})` }} />
                ))}
                <i className="plus">+</i>
              </span>
              <h4>
                {isFa ? (
                  <>
                    دوزبانه
                    <br />واقعی EN / FA
                  </>
                ) : (
                  <>
                    Bilingual
                    <br />EN / FA ready.
                  </>
                )}
              </h4>
              <p>
                {isFa ? (
                  <>
                    موبایل، دسکتاپ و
                    <br />راست‌چین استاندارد.
                  </>
                ) : (
                  <>
                    Desktop, mobile &amp;
                    <br />native RTL layouts.
                  </>
                )}
              </p>
            </div>
          </div>

          {/* Rotating Circular Engineering Badge */}
          <div className="abs badge" aria-hidden="true">
            <svg className="orb" viewBox="0 0 96 96">
              <defs>
                <path
                  id="oh-circ"
                  d="M48 48m-38 0a38 38 0 1 1 76 0a38 38 0 1 1 -76 0"
                />
              </defs>
              <text>
                <textPath href="#oh-circ" startOffset="0" textLength="234">
                  FULL-STACK &amp; AI • NEXT.JS ENGINEER —
                </textPath>
              </text>
            </svg>
            <svg className="star" viewBox="-15 -15 30 30">
              <path
                d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z"
                fill="#0d0d0d"
              />
            </svg>
          </div>

          {/* Bottom-left Location Corner */}
          <span className="abs tl-line corner" aria-hidden="true" />
          <p className={`abs trusted corner${isFa ? ' fa-text' : ''}`}>
            {isFa ? (
              <>
                ساکن تهران.
                <br />همکاری ریموت و حضوری.
              </>
            ) : (
              <>
                Based in Tehran.
                <br />Working worldwide.
              </>
            )}
          </p>

          {/* Bottom-right Stack Corner */}
          <svg className="abs br-star" viewBox="-11 -12 22 24" aria-hidden="true">
            <path
              d="M0-12C.8-3.2 2.4-1.2 10 0C2.4 1.2.8 3.2 0 12C-.8 3.2-2.4 1.2-10 0C-2.4-1.2-.8-3.2 0-12Z"
              fill="#0d0d0d"
            />
          </svg>
          <span className="abs br-line corner" aria-hidden="true" />
          <p className={`abs calm corner${isFa ? ' fa-text' : ''}`}>
            {isFa ? (
              <>
                کدنویسی اختصاصی
                <br />بدون قالب آماده.
              </>
            ) : (
              <>
                Custom code, fast speed
                <br />&amp; conversion-focused UI.
              </>
            )}
          </p>
        </div>
      </section>
    </>
  )
}
