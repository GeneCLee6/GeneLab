// Supported languages. First visit: browser language decides (zh* →
// Traditional Chinese, anything else → English). Once someone uses the
// switch, the choice is remembered in localStorage and always wins.

export type Lang = 'en' | 'zh'

export const LANGS: readonly Lang[] = ['en', 'zh']

export const DEFAULT_LANG: Lang = 'en'

export const STORAGE_KEY = 'genelab.lang'

/** Value written to <html lang>. */
export const HTML_LANG: Record<Lang, string> = {
  en: 'en',
  zh: 'zh-Hant-TW',
}

/** Label on the header switch. */
export const SWITCH_LABEL: Record<Lang, string> = {
  en: 'EN',
  zh: '中',
}

/** Pick the site language from the browser's preference list. */
export function langFromBrowser(preferred: readonly string[]): Lang {
  const first = preferred.find(Boolean)
  return first && first.toLowerCase().startsWith('zh') ? 'zh' : DEFAULT_LANG
}

export function isLang(value: unknown): value is Lang {
  return value === 'en' || value === 'zh'
}

/** Localised value: one entry per language, enforced by the type. */
export type Localized<T> = Record<Lang, T>
