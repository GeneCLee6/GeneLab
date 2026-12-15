import styled from 'styled-components'

// Mono uppercase label with an accent tick, above each section title.
export const SectionEyebrow = styled.p<{ $dark?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]};
  margin: 0 0 ${({ theme }) => theme.space[4]};
  font-family: ${({ theme }) => theme.font.mono};
  font-size: ${({ theme }) => theme.type.eyebrow};
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: ${({ theme, $dark }) => ($dark ? theme.color.dark.accent : theme.color.accent)};

  &::before {
    content: '';
    width: 16px;
    height: 2px;
    border-radius: 2px;
    background: currentColor;
  }
`
