import { createContext } from 'react'
import type { Dictionary } from './en'
import type { Lang } from './lang'

export interface I18nValue {
  lang: Lang
  setLang: (lang: Lang) => void
  t: Dictionary
}

export const I18nContext = createContext<I18nValue | null>(null)
