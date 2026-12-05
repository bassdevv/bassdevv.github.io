import { createContext } from 'react'
import type { Dictionary } from './es'

export type Lang = 'es' | 'en'

export interface I18nValue {
  lang: Lang
  t: Dictionary
  setLang: (lang: Lang) => void
  toggleLang: () => void
}

export const I18nContext = createContext<I18nValue | null>(null)
