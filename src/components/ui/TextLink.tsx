import styled from 'styled-components'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { ArrowDownIcon, ArrowRightIcon, ArrowUpRightIcon } from './icons'
import { site } from '../../content/site'

// Text links are the only "buttons" on the site: underlined text followed by
// a small arrow that says where it goes (↗ new tab, → this site, ↓ download).

const linkStyle = `
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;

  svg {
    flex-shrink: 0;
    transition: transform 0.15s ease;
  }
`

const A = styled.a`
  ${linkStyle}

  &:hover svg {
    transform: translate(1px, -1px);
  }
`

const Internal = styled(Link)`
  ${linkStyle}

  &:hover svg {
    transform: translateX(2px);
  }
`

const Download = styled.a`
  ${linkStyle}

  &:hover svg {
    transform: translateY(1px);
  }
`

/** External link: opens in a new tab, announced to screen readers. */
export function ExtLink({ href, children, label }: { href: string; children: ReactNode; label?: string }) {
  return (
    <A href={href} target="_blank" rel="noreferrer">
      {children}
      {label && <span className="visually-hidden">: {label}</span>}
      <span className="visually-hidden"> {site.a11y.opensInNewTab}</span>
      <ArrowUpRightIcon />
    </A>
  )
}

export function PageLink({ to, children, label }: { to: string; children: ReactNode; label?: string }) {
  return (
    <Internal to={to}>
      {children}
      {label && <span className="visually-hidden">: {label}</span>}
      <ArrowRightIcon />
    </Internal>
  )
}

export function FileLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Download href={href} download>
      {children}
      <ArrowDownIcon />
    </Download>
  )
}
