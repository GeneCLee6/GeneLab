import styled from 'styled-components'

// Small uppercase label above each section title, in the accent colour.
// The one recurring accent use per section.
export const SectionEyebrow = styled.p`
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.color.accent};
  margin: 0 0 ${({ theme }) => theme.space[3]};

  html[lang^='zh'] & {
    letter-spacing: 0.12em;
  }
`
