import { describe, expect, it } from 'vitest'
import { langFromBrowser } from './lang'

describe('langFromBrowser', () => {
  it('picks Traditional Chinese for any zh* browser language', () => {
    expect(langFromBrowser(['zh-TW'])).toBe('zh')
    expect(langFromBrowser(['zh-Hant', 'en'])).toBe('zh')
    expect(langFromBrowser(['zh-CN'])).toBe('zh')
    expect(langFromBrowser(['ZH'])).toBe('zh')
  })

  it('falls back to English for everything else', () => {
    expect(langFromBrowser(['en-AU', 'zh-TW'])).toBe('en')
    expect(langFromBrowser(['ja'])).toBe('en')
    expect(langFromBrowser([])).toBe('en')
  })
})
