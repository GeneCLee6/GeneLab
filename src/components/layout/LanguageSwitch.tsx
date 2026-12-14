import styled from 'styled-components'
import { useI18n } from '../../i18n/useI18n'
import { HTML_LANG, LANGS, SWITCH_LABEL } from '../../i18n/lang'
import type { Lang } from '../../i18n/lang'

// EN / 中 segmented switch. Each option is a toggle button with
// aria-pressed, and its accessible name is the language's own name, so a
// screen reader announces "繁體中文" rather than "中".

const FULL_NAME: Record<Lang, string> = { en: 'English', zh: '繁體中文' }

const Group = styled.div`
  display: inline-flex;
  padding: 3px;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.color.band};
`

const Option = styled.button<{ $active: boolean }>`
  min-width: 38px;
  height: 30px;
  padding: 0 10px;
  border: 0;
  border-radius: ${({ theme }) => theme.radius.pill};
  font-family: ${({ theme }) => theme.font.sans};
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  color: ${({ theme, $active }) => ($active ? theme.color.text[1] : theme.color.text[3])};
  background: ${({ theme, $active }) => ($active ? theme.color.surface : 'transparent')};
  box-shadow: ${({ theme, $active }) => ($active ? theme.shadow.sm : 'none')};
  transition: color 0.18s ease, background-color 0.18s ease;

  &:hover {
    color: ${({ theme }) => theme.color.text[1]};
  }
`

export function LanguageSwitch() {
  const { lang, setLang, t } = useI18n()
  return (
    <Group role="group" aria-label={t.nav.language}>
      {LANGS.map((l) => (
        <Option
          key={l}
          type="button"
          lang={HTML_LANG[l]}
          $active={l === lang}
          aria-pressed={l === lang}
          aria-label={FULL_NAME[l]}
          onClick={() => setLang(l)}
        >
          {SWITCH_LABEL[l]}
        </Option>
      ))}
    </Group>
  )
}
