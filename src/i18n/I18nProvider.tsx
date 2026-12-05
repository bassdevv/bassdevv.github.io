import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { en } from './en'
import { es } from './es'
import { I18nContext, type I18nValue, type Lang } from './I18nContext'

const STORAGE_KEY = 'lang'
const dictionaries = { es, en }

function initialLang(): Lang {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === 'es' || stored === 'en') return stored
  return navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.lang = lang
    document.title = dictionaries[lang].title
  }, [lang])

  const value = useMemo<I18nValue>(
    () => ({
      lang,
      t: dictionaries[lang],
      setLang,
      toggleLang: () => setLang((l) => (l === 'es' ? 'en' : 'es')),
    }),
    [lang],
  )

  return <I18nContext value={value}>{children}</I18nContext>
}
