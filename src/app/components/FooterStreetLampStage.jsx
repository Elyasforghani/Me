'use client'

import React, { useState } from 'react'
import { CrowdCanvas } from './CrowdCanvas'

const LAMP_CSS = `
@keyframes lamp-beam-cycle {
  0%, 34% { opacity: 0.92; }
  36% { opacity: 0.35; }
  37.5% { opacity: 0.88; }
  39% { opacity: 0.12; }
  40.5% { opacity: 0.62; }
  42%, 68% { opacity: 0; }
  69.5% { opacity: 0.45; }
  71% { opacity: 0.08; }
  72.5% { opacity: 0.95; }
  74% { opacity: 0.32; }
  76%, 100% { opacity: 0.92; }
}

@keyframes lamp-bulb-cycle {
  0%, 34% { opacity: 1; filter: drop-shadow(0 0 18px rgba(255, 162, 58, 0.95)); }
  36% { opacity: 0.35; filter: drop-shadow(0 0 4px rgba(255, 162, 58, 0.35)); }
  37.5% { opacity: 0.95; filter: drop-shadow(0 0 16px rgba(255, 162, 58, 0.9)); }
  39% { opacity: 0.15; filter: none; }
  40.5% { opacity: 0.72; filter: drop-shadow(0 0 12px rgba(255, 162, 58, 0.65)); }
  42%, 68% { opacity: 0.12; filter: none; }
  69.5% { opacity: 0.55; filter: drop-shadow(0 0 10px rgba(255, 162, 58, 0.5)); }
  71% { opacity: 0.14; filter: none; }
  72.5% { opacity: 1; filter: drop-shadow(0 0 20px rgba(255, 178, 84, 1)); }
  74% { opacity: 0.35; filter: drop-shadow(0 0 5px rgba(255, 162, 58, 0.35)); }
  76%, 100% { opacity: 1; filter: drop-shadow(0 0 18px rgba(255, 162, 58, 0.95)); }
}

@keyframes lamp-dusk-cycle {
  0%, 34% { opacity: 0; }
  39% { opacity: 0.09; }
  42%, 68% { opacity: 0.12; }
  72.5% { opacity: 0.01; }
  74% { opacity: 0.07; }
  76%, 100% { opacity: 0; }
}

.lamp-beam-auto {
  animation: lamp-beam-cycle 11s ease-in-out infinite;
}
.lamp-bulb-auto {
  animation: lamp-bulb-cycle 11s ease-in-out infinite;
}
.lamp-dusk-auto {
  animation: lamp-dusk-cycle 11s ease-in-out infinite;
}

.lamp-beam-on {
  opacity: 0.92;
  transition: opacity 0.25s ease;
}
.lamp-bulb-on {
  opacity: 1;
  filter: drop-shadow(0 0 18px rgba(255, 162, 58, 0.95));
  transition: opacity 0.25s ease, filter 0.25s ease;
}
.lamp-dusk-on {
  opacity: 0;
  transition: opacity 0.35s ease;
}

.lamp-beam-off {
  opacity: 0;
  transition: opacity 0.2s ease;
}
.lamp-bulb-off {
  opacity: 0.12;
  filter: none;
  transition: opacity 0.2s ease, filter 0.2s ease;
}
.lamp-dusk-off {
  opacity: 0.12;
  transition: opacity 0.35s ease;
}

@media (prefers-reduced-motion: reduce) {
  .lamp-beam-auto {
    animation: none;
    opacity: 0.9;
  }
  .lamp-bulb-auto {
    animation: none;
    opacity: 1;
    filter: drop-shadow(0 0 18px rgba(255, 162, 58, 0.95));
  }
  .lamp-dusk-auto {
    animation: none;
    opacity: 0;
  }
}
`

export default function FooterStreetLampStage({ isFa }) {
  // 'auto' -> realistic flickering street lamp, 'off' -> switched off, 'on' -> steady on
  const [mode, setMode] = useState('auto')

  const cycleMode = () => {
    setMode((prev) => (prev === 'auto' ? 'off' : prev === 'off' ? 'on' : 'auto'))
  }

  const label =
    mode === 'auto'
      ? isFa
        ? 'چراغ خیابان: حالت خودکار (برای خاموش کردن کلیک کنید)'
        : 'Street lamp: auto flicker (click to turn off)'
      : mode === 'off'
        ? isFa
          ? 'چراغ خیابان: خاموش (برای روشن کردن کلیک کنید)'
          : 'Street lamp: off (click to turn on)'
        : isFa
          ? 'چراغ خیابان: روشن ثابت (برای حالت خودکار کلیک کنید)'
          : 'Street lamp: steady on (click for auto flicker)'

  return (
    <div className="relative w-full min-h-[250px] sm:min-h-[340px] lg:min-h-[390px] flex items-start justify-center overflow-hidden pt-16 sm:pt-20 lg:pt-24 select-none">
      <style>{LAMP_CSS}</style>

      {/* Subtle Dusk / Nightfall Atmosphere Layer when lamp goes off */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 bg-[#0d0d0d] lamp-dusk-${mode}`}
      />

      {/* Monumental Edge-to-Edge Display Wordmark */}
      <a
        href="#main-content"
        aria-label={isFa ? 'بازگشت به بالا' : 'Back to top'}
        className="relative z-10 font-display font-black uppercase tracking-[-0.05em] text-[clamp(3.6rem,16.5vw,14rem)] leading-[0.82] text-[#0d0d0d] hover:text-[#ff5b00] transition-colors whitespace-nowrap"
      >
        ELYAS<sup className="text-[0.34em] font-bold align-super">&reg;</sup>
      </a>

      {/* OpenPeeps Walking Crowd */}
      <div className="absolute inset-x-0 bottom-0 h-[82%] z-20 pointer-events-none">
        <CrowdCanvas src="/images/crowd-peeps.png" rows={15} cols={7} />
      </div>

      {/* Volumetric Street Lamp Light Cone & Ground Pool */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-[46px] sm:top-[56px] bottom-0 z-30 lamp-beam-${mode}`}
      >
        {/* Trapezoidal warm cone fanning down from the bulb */}
        <div
          className="absolute inset-0"
          style={{
            clipPath: 'polygon(47.8% 0%, 52.2% 0%, 84% 100%, 16% 100%)',
            background:
              'linear-gradient(180deg, rgba(255, 200, 108, 0.42) 0%, rgba(255, 132, 42, 0.2) 48%, rgba(255, 91, 0, 0.04) 100%)',
            filter: 'blur(6px)',
          }}
        />
        {/* Tight glowing bulb halo */}
        <div
          className="absolute left-1/2 -top-2 -translate-x-1/2 w-28 sm:w-40 h-16 sm:h-24 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 224, 152, 0.72) 0%, rgba(255, 138, 46, 0.26) 45%, rgba(255, 91, 0, 0) 75%)',
          }}
        />
        {/* Soft warm pool on the street edge below the walking crowd */}
        <div
          className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[56%] max-w-[680px] h-14 sm:h-20"
          style={{
            background:
              'radial-gradient(ellipse at center bottom, rgba(255, 140, 48, 0.26) 0%, rgba(255, 91, 0, 0.08) 52%, rgba(255, 91, 0, 0) 80%)',
          }}
        />
      </div>

      {/* Architectural Street Lamp Fixture (clickable toggle) */}
      <button
        type="button"
        onClick={cycleMode}
        aria-label={label}
        title={label}
        className="group absolute top-0 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ff5b00] focus-visible:outline-offset-2"
      >
        <svg
          width="88"
          height="62"
          viewBox="0 0 88 62"
          fill="none"
          aria-hidden="true"
          className="w-[74px] h-[52px] sm:w-[88px] sm:h-[62px] overflow-visible"
        >
          {/* Ceiling / overhead mount stem */}
          <rect x="42" y="0" width="4" height="30" fill="#0d0d0d" />
          <rect x="33" y="0" width="22" height="4" fill="#0d0d0d" />
          {/* Mounting collar */}
          <rect x="36" y="28" width="16" height="6" rx="1.5" fill="#1b1b1b" />
          {/* Modern architectural shade hood */}
          <path
            d="M16 46C20 35 30 32 44 32C58 32 68 35 72 46H16Z"
            fill="#0d0d0d"
          />
          <rect x="13" y="45" width="62" height="3.5" rx="1.75" fill="#232323" />
          {/* Inner warm diffuser bulb */}
          <ellipse
            cx="44"
            cy="49.5"
            rx="16"
            ry="4.2"
            fill="#ffe19e"
            className={`lamp-bulb-${mode}`}
          />
        </svg>
      </button>
    </div>
  )
}
