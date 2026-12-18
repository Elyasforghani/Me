'use client'

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'

const LanguageContext = createContext({
  lang: 'en',
  isFa: false,
  setLang: () => {},
  toggleLang: () => {},
})

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState('en')

  useEffect(() => {
    try {
      const saved = localStorage.getItem('elyas-lang')
      if (saved === 'fa' || saved === 'en') {
        const timer = setTimeout(() => setLangState(saved), 0)
        return () => clearTimeout(timer)
      }
    } catch {}
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = 'ltr'
  }, [lang])

  const setLang = useCallback((next) => {
    if (next === 'fa' || next === 'en') {
      setLangState(next)
      try {
        localStorage.setItem('elyas-lang', next)
      } catch {}
    }
  }, [])

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next = prev === 'fa' ? 'en' : 'fa'
      try {
        localStorage.setItem('elyas-lang', next)
      } catch {}
      return next
    })
  }, [])

  return (
    <LanguageContext.Provider value={{ lang, isFa: lang === 'fa', setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
