import { createContext, useContext, useEffect, useState } from 'react'
import type { PropsWithChildren } from 'react'

export type Lang = 'en' | 'fr'

function getInitialLang(): Lang {
  const stored = window.localStorage.getItem('lang')
  if (stored === 'en' || stored === 'fr') return stored
  return window.navigator.language?.toLowerCase().startsWith('fr') ? 'fr' : 'en'
}

interface LanguageContextValue {
  lang: Lang
  toggleLang: () => void
  setLang: (lang: Lang) => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: PropsWithChildren) {
  const [lang, setLang] = useState<Lang>(getInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    window.localStorage.setItem('lang', lang)
  }, [lang])

  const toggleLang = () => setLang((l) => (l === 'en' ? 'fr' : 'en'))

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, setLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider')
  return ctx
}
