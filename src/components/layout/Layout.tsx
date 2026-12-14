import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import styled from 'styled-components'
import { Header } from './Header'
import { Footer } from './Footer'
import { BackToTop } from '../ui/BackToTop'
import { useI18n } from '../../i18n/useI18n'

const SkipLink = styled.a`
  position: absolute;
  left: ${({ theme }) => theme.space[4]};
  top: -60px;
  z-index: 50;
  padding: ${({ theme }) => theme.space[2]} ${({ theme }) => theme.space[4]};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.color.accent};
  color: ${({ theme }) => theme.color.onAccent};
  font-weight: 600;

  &:focus {
    top: ${({ theme }) => theme.space[3]};
    color: ${({ theme }) => theme.color.onAccent};
  }
`

const Main = styled.main`
  display: block;
  min-height: 60vh;

  &:focus {
    outline: none;
  }
`

// Scroll handling for client-side navigation: jump to the #section when the
// URL has one (e.g. "/#work" from a case-study page), otherwise start the new
// page at the top.
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      // Wait a frame so the target page has rendered.
      const id = decodeURIComponent(hash.slice(1))
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
      return
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export function Layout() {
  const { t } = useI18n()
  return (
    <>
      <SkipLink href="#main">{t.a11y.skipToContent}</SkipLink>
      <ScrollManager />
      <Header />
      <Main id="main" tabIndex={-1}>
        <Outlet />
      </Main>
      <Footer />
      <BackToTop label={t.a11y.backToTop} />
    </>
  )
}
