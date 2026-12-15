import styled from 'styled-components'

// Small pieces shared by ProjectCard and ProjectRow.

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

// The bordered list that holds ProjectRow entries ("Also built").
export const RowList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  overflow: hidden;

  > li + li {
    border-top: 1px solid ${({ theme }) => theme.color.border};
  }
`
