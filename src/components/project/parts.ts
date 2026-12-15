import styled from 'styled-components'

// Small pieces shared by FeatureRow and AlsoCard.

// Mono uppercase project category above (or under) a project name.
export const Category = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.font.mono};
  font-size: ${({ theme }) => theme.type.eyebrow};
  font-weight: 500;
  line-height: 1.5;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({ theme }) => theme.color.text[3]};
`

// The stack of FeatureRows, with generous space between them.
export const FeatureList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[10]};

  @media (max-width: 960px) {
    gap: ${({ theme }) => theme.space[8]};
  }
`
