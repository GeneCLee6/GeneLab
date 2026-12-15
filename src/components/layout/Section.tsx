import styled from 'styled-components'

// Shared page scaffolding: one container width and one section rhythm.

export const Container = styled.div<{ $narrow?: boolean }>`
  max-width: ${({ theme, $narrow }) => ($narrow ? theme.maxWidth.prose : theme.maxWidth.home)};
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.space[6]};

  @media (max-width: 640px) {
    padding: 0 ${({ theme }) => theme.space[5]};
  }
`

export const Section = styled.section<{ $band?: boolean }>`
  position: relative;
  padding: ${({ theme }) => theme.space[10]} 0;
  background: ${({ theme, $band }) => ($band ? theme.color.band : theme.color.bg)};

  @media (max-width: 760px) {
    padding: ${({ theme }) => theme.space[8]} 0;
  }
`

export const SectionTitle = styled.h2`
  font-size: clamp(34px, 4.6vw, 56px);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.04;
  color: ${({ theme }) => theme.color.text[1]};
  margin: 0;
  max-width: 18ch;
`

export const SectionIntro = styled.p`
  font-size: 18px;
  line-height: 1.65;
  color: ${({ theme }) => theme.color.text[2]};
  margin: ${({ theme }) => theme.space[5]} 0 0;
  max-width: 56ch;
  text-wrap: pretty;
`

export const SectionHead = styled.header`
  margin-bottom: ${({ theme }) => theme.space[8]};

  @media (max-width: 760px) {
    margin-bottom: ${({ theme }) => theme.space[6]};
  }
`
