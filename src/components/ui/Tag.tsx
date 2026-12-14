import styled, { css } from 'styled-components'

// Small metadata chip for technologies and states.
//
//   (default)  neutral grey — most technologies
//   $ai        accent-tinted — AI / LLM technologies, so the AI work stands
//              out on any card at a glance (the only colour a tag carries)
//   $status    dashed outline with a dot — in-progress states, which are
//              information rather than something to click
export const Tag = styled.span<{ $ai?: boolean; $status?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.4;
  padding: 3px 10px;
  border-radius: ${({ theme }) => theme.radius.pill};
  border: 1px solid transparent;
  background: ${({ theme }) => theme.color.subtle};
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
      background: ${theme.color.surface};
      border: 1px dashed ${theme.color.borderStrong};
      color: ${theme.color.text[2]};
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
  gap: ${({ theme }) => theme.space[2]};
  list-style: none;
  margin: 0;
  padding: 0;

  > li {
    display: flex;
  }
`
