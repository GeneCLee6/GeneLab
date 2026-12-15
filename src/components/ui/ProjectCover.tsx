import styled from 'styled-components'
import type { ReactNode } from 'react'

// Designed cover for a project without an English public screenshot (a
// members-only app, an empty-state home page, or a site that still renders
// Chinese). Product name and tagline over a soft mesh with a faint grid and
// one icon tile. Never a fake UI.

export type Motif = 'voice' | 'weather' | 'book' | 'chat' | 'route' | 'games' | 'cards' | 'video'

const MOTIFS: Record<Motif, ReactNode> = {
  voice: (
    <>
      <path d="M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z" />
      <path d="M19 11a7 7 0 0 1-14 0M12 18v3" />
    </>
  ),
  weather: (
    <>
      <circle cx="9" cy="9" r="3.5" />
      <path d="M9 2.5v1.5M3.5 9H2M4.8 4.8 3.8 3.8M14.2 4.8l1-1" />
      <path d="M8 20h9a4 4 0 0 0 0-8 5 5 0 0 0-9.6 1.6A3.2 3.2 0 0 0 8 20z" />
    </>
  ),
  book: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
      <path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" />
      <path d="M9 8h7M9 12h5" />
    </>
  ),
  chat: (
    <>
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z" />
      <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" />
    </>
  ),
  route: (
    <>
      <circle cx="6" cy="19" r="2.5" />
      <path d="M18 10.5c-2 0-3.5-1.6-3.5-3.5S16 3.5 18 3.5 21.5 5 21.5 7s-3.5 6.5-3.5 6.5" />
      <path d="M8.5 19H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h3" />
    </>
  ),
  games: (
    <>
      <rect x="2.5" y="7" width="19" height="11" rx="5.5" />
      <path d="M7.5 10.5v4M5.5 12.5h4M15.5 11.5h.01M18 13.5h.01" />
    </>
  ),
  cards: (
    <>
      <rect x="3" y="5" width="11" height="15" rx="2" />
      <path d="M17 6.5l3.3 1.1a1.5 1.5 0 0 1 1 1.9L18 19.5" />
      <path d="M8.5 9.5c-1.3 1.1-2.5 2-2.5 3.2a1.6 1.6 0 0 0 2.5 1.3 1.6 1.6 0 0 0 2.5-1.3c0-1.2-1.2-2.1-2.5-3.2z" />
    </>
  ),
  video: (
    <>
      <rect x="2.5" y="6" width="13.5" height="12" rx="2.5" />
      <path d="M16 10.5 21.5 7v10L16 13.5" />
    </>
  ),
}

export function MotifIcon({ motif, size = 28 }: { motif: Motif; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {MOTIFS[motif]}
    </svg>
  )
}

const Frame = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.space[2]};
  padding: clamp(14px, 6cqw, 40px);
  overflow: hidden;
  isolation: isolate;
  /* Sizes below scale with the cover itself, not the viewport. */
  container-type: inline-size;
  background:
    radial-gradient(60% 80% at 100% 0%, ${({ theme }) => theme.color.meshViolet}55 0%, transparent 60%),
    radial-gradient(50% 70% at 0% 100%, ${({ theme }) => theme.color.meshIndigo}55 0%, transparent 60%),
    linear-gradient(160deg, ${({ theme }) => theme.color.accentSoft} 0%, ${({ theme }) => theme.color.surface} 100%);

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background-image:
      linear-gradient(${({ theme }) => theme.color.accentBorder}66 1px, transparent 1px),
      linear-gradient(90deg, ${({ theme }) => theme.color.accentBorder}66 1px, transparent 1px);
    background-size: 32px 32px;
    mask-image: linear-gradient(180deg, #000 0%, transparent 85%);
  }
`

const Tile = styled.span`
  position: absolute;
  top: 7cqw;
  right: 6cqw;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: clamp(40px, 13cqw, 88px);
  aspect-ratio: 1;
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.color.surface};
  color: ${({ theme }) => theme.color.accent};
  box-shadow: ${({ theme }) => theme.shadow.lg};
  border: 1px solid ${({ theme }) => theme.color.accentBorder};

  svg {
    width: 50%;
    height: 50%;
  }
`

const Name = styled.span`
  font-family: ${({ theme }) => theme.font.display};
  font-size: clamp(20px, 9cqw, 48px);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1;
  color: ${({ theme }) => theme.color.text[1]};
`

const Tagline = styled.span`
  font-size: clamp(12px, 3cqw, 16px);
  font-weight: 600;
  color: ${({ theme }) => theme.color.accentHover};
`

export function ProjectCover({
  name,
  tagline,
  motif,
  label,
}: {
  name: string
  tagline: string
  motif: Motif
  label: string
}) {
  return (
    <Frame role="img" aria-label={label}>
      <Tile aria-hidden="true">
        <MotifIcon motif={motif} />
      </Tile>
      <Name aria-hidden="true">{name}</Name>
      <Tagline aria-hidden="true">{tagline}</Tagline>
    </Frame>
  )
}
