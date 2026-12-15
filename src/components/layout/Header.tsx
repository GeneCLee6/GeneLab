import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import styled, { css } from 'styled-components'
import { Button, IconButton } from '../ui/Button'
import { Signature } from '../ui/Signature'
import { MailIcon, MenuIcon } from '../ui/icons'
import { site } from '../../content/site'
import { social } from '../../data/social'
import { container } from './Section'

// Breakpoint at which the inline nav links collapse into the menu button.
// Declared once so the two can never drift apart and leave a width with no
// navigation at all.
const COMPACT = '720px'

const Shell = styled.div`
  position: sticky;
  top: 0;
  z-index: 20;
`

const Bar = styled.header`
  /* Translucent form of theme.color.bg: the backdrop blur needs an alpha
     value, which a solid token cannot express. */
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: saturate(180%) blur(12px);
  border-bottom: 1px solid ${({ theme }) => theme.color.border};
`

const Inner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space[5]};
  height: ${({ theme }) => theme.headerHeight};
  ${container}
`

const Wordmark = styled(Link)`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[3]};
  font-family: ${({ theme }) => theme.font.display};
  font-weight: 700;
  font-size: 18px;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.color.text[1]};
  flex-shrink: 0;

  &:hover {
    color: ${({ theme }) => theme.color.text[1]};
  }
`

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[5]};

  @media (max-width: ${COMPACT}) {
    gap: ${({ theme }) => theme.space[3]};
  }
`

const NavLinks = styled.nav`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[1]};

  @media (max-width: ${COMPACT}) {
    display: none;
  }
`

const navItem = css`
  display: inline-flex;
  align-items: center;
  height: ${({ theme }) => theme.control.heightCompact};
  padding: 0 ${({ theme }) => theme.space[3]};
  border-radius: ${({ theme }) => theme.radius.pill};
  font-size: ${({ theme }) => theme.type.small};
  font-weight: 500;
  color: ${({ theme }) => theme.color.text[2]};
  transition: color 0.18s ease, background-color 0.18s ease;

  &:hover {
    color: ${({ theme }) => theme.color.text[1]};
    background: ${({ theme }) => theme.color.subtle};
  }

  &.active {
    color: ${({ theme }) => theme.color.accent};
  }
`

// Section links are plain hash links: NavLink would mark all of them
// "active" on "/" at once.
const HashItem = styled(Link)`
  ${navItem}
`

const RouteItem = styled(NavLink)`
  ${navItem}
`

const ContactButton = styled(Button)`
  @media (max-width: 420px) {
    display: none;
  }
`

const MenuButton = styled(IconButton)`
  display: none;

  @media (max-width: ${COMPACT}) {
    display: inline-flex;
  }
`

const Panel = styled.div<{ $open: boolean }>`
  display: none;

  @media (max-width: ${COMPACT}) {
    display: block;
    overflow: hidden;
    background: ${({ theme }) => theme.color.bg};
    border-bottom: 1px solid ${({ $open, theme }) => ($open ? theme.color.border : 'transparent')};
    /* In flow, pushing the page down rather than covering it. */
    max-height: ${({ $open }) => ($open ? '280px' : '0')};
    visibility: ${({ $open }) => ($open ? 'visible' : 'hidden')};
    transition: max-height 0.24s ease, visibility 0.24s;
  }
`

const PanelInner = styled.nav`
  display: flex;
  flex-direction: column;
  ${container}
  padding-top: ${({ theme }) => theme.space[2]};
  padding-bottom: ${({ theme }) => theme.space[4]};

  a {
    padding: ${({ theme }) => theme.space[4]} 0;
    font-size: ${({ theme }) => theme.type.lede};
    font-weight: 500;
    color: ${({ theme }) => theme.color.text[1]};
    border-bottom: 1px solid ${({ theme }) => theme.color.border};
  }

  a:last-child {
    border-bottom: none;
  }

  a.active {
    color: ${({ theme }) => theme.color.accent};
  }
`

export function Header() {
  const shellRef = useRef<HTMLDivElement>(null)
  const { pathname, hash } = useLocation()
  // The menu remembers the location it was opened at, so any navigation
  // (route change, hash change, browser back) closes it without an effect.
  const here = pathname + hash
  const [openAt, setOpenAt] = useState<string | null>(null)
  const open = openAt === here
  const setOpen = (next: boolean | ((v: boolean) => boolean)) =>
    setOpenAt((prev) => {
      const value = typeof next === 'function' ? next(prev === here) : next
      return value ? here : null
    })

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenAt(null)
    }
    const onPointerDown = (e: PointerEvent) => {
      if (shellRef.current && !shellRef.current.contains(e.target as Node)) setOpenAt(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <Shell ref={shellRef}>
      <Bar>
        <Inner>
          <Wordmark to="/" aria-label={site.nav.home}>
            <Signature height={34} animate />
          </Wordmark>
          <Right>
            <NavLinks aria-label={site.a11y.primaryNav}>
              <HashItem to="/#work">{site.nav.work}</HashItem>
              <HashItem to="/#about">{site.nav.about}</HashItem>
              <RouteItem to="/resume">{site.nav.resume}</RouteItem>
            </NavLinks>
            <ContactButton href={social.email.url} $compact>
              <MailIcon size={15} />
              {site.nav.contact}
            </ContactButton>
            <MenuButton
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? site.nav.closeMenu : site.nav.openMenu}
            >
              <MenuIcon open={open} />
            </MenuButton>
          </Right>
        </Inner>
      </Bar>

      <Panel id="mobile-nav" $open={open}>
        <PanelInner aria-label={site.a11y.primaryNav}>
          <Link to="/#work" onClick={close}>
            {site.nav.work}
          </Link>
          <Link to="/#about" onClick={close}>
            {site.nav.about}
          </Link>
          <NavLink to="/resume" onClick={close}>
            {site.nav.resume}
          </NavLink>
        </PanelInner>
      </Panel>
    </Shell>
  )
}
