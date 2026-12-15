import styled, { css } from 'styled-components'

// Small monospace metadata chip, like a label on a spec sheet.
//   (default)  neutral — most technologies
//   $ai        accent-tinted — AI / LLM technologies, the only colour a tag carries
//   $status    dashed with an accent dot — in-progress states
export const Tag = styled.span<{ $ai?: boolean; $status?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 12px;
  font-weight: 450;
  line-height: 1.4;
  padding: 3px 8px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid ${({ theme }) => theme.color.border};
  background: ${({ theme }) => theme.color.surface};
  color: ${({ theme }) => theme.color.text[2]};
  white-space: nowrap;

  ${({ $ai, theme }) =>
    $ai &&
    css`
      background: ${theme.color.accentSoft};
      border-color: ${theme.color.accentBorder};
      color: ${theme.color.accentHover};
    `}

  ${({ $status, theme }) =>
    $status &&
    css`
      border-style: dashed;
      border-color: ${theme.color.borderStrong};
      white-space: normal;

      &::before {
        content: '';
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: ${theme.color.accent};
        flex-shrink: 0;
      }
    `}
`

export const TagList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  list-style: none;
  margin: 0;
  padding: 0;

  > li {
    display: flex;
  }
`
