import styled, { css } from 'styled-components'

// Shared page scaffolding: one container (content box + gutter) and one
// section rhythm. The header and the footer use `container` too, so every
// left edge on the page lines up.

export const container = css`
  width: 100%;
  max-width: calc(${({ theme }) => theme.maxWidth.home} + 2 * ${({ theme }) => theme.gutter.desktop});
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.gutter.desktop};

  @media (max-width: 640px) {
    padding: 0 ${({ theme }) => theme.gutter.mobile};
  }
`

export const Container = styled.div<{ $narrow?: boolean }>`
  ${container}

  ${({ $narrow, theme }) =>
    $narrow &&
    css`
      max-width: calc(${theme.maxWidth.prose} + 2 * ${theme.gutter.desktop});
    `}
`

// Vertical rhythm: 128px between sections on wide screens, 96px on laptops
// and tablets, 64px on phones.
export const sectionPadding = css`
  padding: ${({ theme }) => theme.space[10]} 0;

  @media (max-width: 1200px) {
    padding: ${({ theme }) => theme.space[9]} 0;
  }

  @media (max-width: 760px) {
    padding: ${({ theme }) => theme.space[8]} 0;
  }
`

export const Section = styled.section<{ $band?: boolean }>`
  position: relative;
  ${sectionPadding}
  background: ${({ theme, $band }) => ($band ? theme.color.band : theme.color.bg)};
`

export const SectionTitle = styled.h2`
  font-size: ${({ theme }) => theme.type.h2};
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.08;
  color: ${({ theme }) => theme.color.text[1]};
  margin: 0;
  max-width: 20ch;
`

export const SectionIntro = styled.p`
  font-size: ${({ theme }) => theme.type.lede};
  line-height: 1.6;
  color: ${({ theme }) => theme.color.text[2]};
  margin: ${({ theme }) => theme.space[4]} 0 0;
  max-width: 60ch;
  text-wrap: pretty;
`

export const SectionHead = styled.header`
  margin-bottom: ${({ theme }) => theme.space[7]};

  @media (max-width: 760px) {
    margin-bottom: ${({ theme }) => theme.space[6]};
  }
`
