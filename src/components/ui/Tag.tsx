import styled, { css } from 'styled-components'

// Small metadata chip.
//   (default)  neutral — most technologies
//   $ai        accent-tinted — AI / LLM technologies, the only colour a tag carries
//   $status    dashed with an accent dot — in-progress states
//   $dark      for the dark flagship section
export const Tag = styled.span<{ $ai?: boolean; $status?: boolean; $dark?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: ${({ theme }) => theme.type.caption};
  font-weight: 500;
  line-height: 1;
  height: 28px;
  padding: 0 ${({ theme }) => theme.space[3]};
  border-radius: ${({ theme }) => theme.radius.pill};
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

  ${({ $dark, $ai, theme }) =>
    $dark &&
    css`
      background: ${theme.color.dark.wash};
      border-color: ${theme.color.dark.border};
      color: ${$ai ? theme.color.dark.accent : theme.color.dark.text2};
    `}

  ${({ $status, theme }) =>
    $status &&
    css`
      border-style: dashed;
      border-color: ${theme.color.borderStrong};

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
  gap: ${({ theme }) => theme.space[2]};
  list-style: none;
  margin: 0;
  padding: 0;

  > li {
    display: flex;
  }
`
