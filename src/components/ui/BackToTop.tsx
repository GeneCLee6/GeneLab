import { useEffect, useState } from 'react'
import styled from 'styled-components'

// Floating back-to-top control. Mostly for phones, where the header's nav
// links collapse into a menu. Hidden until the reader is a full viewport
// down, and it fades rather than popping.

const Btn = styled.button<{ $visible: boolean }>`
  position: fixed;
  right: ${({ theme }) => theme.space[5]};
  bottom: ${({ theme }) => theme.space[5]};
  z-index: 30;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  padding: 0;
  color: ${({ theme }) => theme.color.text[1]};
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 50%;
  box-shadow: ${({ theme }) => theme.shadow.md};
  cursor: pointer;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: translateY(${({ $visible }) => ($visible ? '0' : '6px')});
  pointer-events: ${({ $visible }) => ($visible ? 'auto' : 'none')};
  transition: opacity 0.22s ease, transform 0.22s ease, border-color 0.18s ease;

  &:hover {
    border-color: ${({ theme }) => theme.color.borderStrong};
  }
`

export function BackToTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <Btn
      type="button"
      $visible={visible}
      onClick={toTop}
      aria-label={label}
      title={label}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5" />
        <path d="M6 11l6-6 6 6" />
      </svg>
    </Btn>
  )
}
