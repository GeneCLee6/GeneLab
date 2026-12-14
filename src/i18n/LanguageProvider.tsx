import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { I18nContext } from './context'
import { dictionaries } from './dictionaries'
import { HTML_LANG, STORAGE_KEY, isLang, langFromBrowser } from './lang'
import type { Lang } from './lang'

// Initial language: a saved choice wins; otherwise the browser language
// decides (any zh* → Traditional Chinese, everything else → English).
function readStoredLang(): Lang {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (isLang(stored)) return stored
  } catch {
    // Storage can throw (privacy modes, disabled cookies): fall through.
  }
  return langFromBrowser(window.navigator.languages ?? [window.navigator.language])
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readStoredLang)

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang]
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Not persisted; the switch still works for this visit.
    }
  }, [])

  const value = useMemo(() => ({ lang, setLang, t: dictionaries[lang] }), [lang, setLang])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
