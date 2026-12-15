import styled from 'styled-components'

// Mono label above a title, e.g. "Case study". Section openers on the home
// page use `SectionHead` (numbered, with a rule) instead.
export const SectionEyebrow = styled.p`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]};
  margin: 0 0 ${({ theme }) => theme.space[4]};
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: ${({ theme }) => theme.color.accent};

  &::before {
    content: '';
    width: 18px;
    height: 1px;
    background: currentColor;
  }
`
