import styled from 'styled-components'

// Shared page scaffolding: one container width and one section rhythm for
// every page, so spacing never drifts between Home, case studies and Resume.

export const Container = styled.div<{ $narrow?: boolean }>`
  max-width: ${({ theme, $narrow }) => ($narrow ? theme.maxWidth.prose : theme.maxWidth.home)};
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.space[6]};

  @media (max-width: 640px) {
    padding: 0 ${({ theme }) => theme.space[5]};
  }
`

export const Section = styled.section<{ $band?: boolean }>`
  padding: ${({ theme }) => theme.space[9]} 0;
  background: ${({ theme, $band }) => ($band ? theme.color.band : 'transparent')};

  @media (max-width: 640px) {
    padding: ${({ theme }) => theme.space[8]} 0;
  }
`

export const SectionTitle = styled.h2`
  font-size: clamp(28px, 3.4vw, 36px);
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.15;
  color: ${({ theme }) => theme.color.text[1]};
  margin: 0 0 ${({ theme }) => theme.space[4]};

  html[lang^='zh'] & {
    letter-spacing: 0;
  }
`

export const SectionIntro = styled.p`
  font-size: 17px;
  line-height: 1.65;
  color: ${({ theme }) => theme.color.text[2]};
  margin: 0;
  max-width: 62ch;
  text-wrap: pretty;
`

export const SectionHead = styled.header`
  margin-bottom: ${({ theme }) => theme.space[7]};
`
