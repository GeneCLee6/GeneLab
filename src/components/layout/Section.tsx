import styled from 'styled-components'

// Shared page scaffolding: one container width and one section rhythm. The
// numbered rule that opens each home-page section is in SectionMark.tsx.

export const Container = styled.div<{ $narrow?: boolean }>`
  max-width: ${({ theme, $narrow }) => ($narrow ? theme.maxWidth.prose : theme.maxWidth.home)};
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.space[7]};

  @media (max-width: 900px) {
    padding: 0 ${({ theme }) => theme.space[6]};
  }

  @media (max-width: 640px) {
    padding: 0 ${({ theme }) => theme.space[5]};
  }
`

export const Section = styled.section<{ $band?: boolean }>`
  position: relative;
  padding: ${({ theme }) => theme.space[9]} 0 ${({ theme }) => theme.space[10]};
  background: ${({ theme, $band }) => ($band ? theme.color.band : theme.color.bg)};

  @media (max-width: 760px) {
    padding: ${({ theme }) => theme.space[7]} 0 ${({ theme }) => theme.space[8]};
  }
`

export const SectionTitle = styled.h2`
  font-size: clamp(36px, 4.6vw, 64px);
  font-weight: 380;
  letter-spacing: -0.022em;
  line-height: 1.02;
  color: ${({ theme }) => theme.color.text[1]};
  margin: 0;
  max-width: 16ch;

  em {
    color: ${({ theme }) => theme.color.accent};
  }
`

export const SectionIntro = styled.p`
  font-size: 17px;
  line-height: 1.65;
  color: ${({ theme }) => theme.color.text[2]};
  margin: ${({ theme }) => theme.space[5]} 0 0;
  max-width: 52ch;
  text-wrap: pretty;
`

export const SectionHead = styled.header`
  margin-bottom: ${({ theme }) => theme.space[8]};

  @media (max-width: 760px) {
    margin-bottom: ${({ theme }) => theme.space[6]};
  }
`
