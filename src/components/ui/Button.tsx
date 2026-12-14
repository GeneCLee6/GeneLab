import styled, { css } from 'styled-components'

// Primary / secondary button. Renders as an <a> by default; pass `as={Link}`
// for internal routes or `as="button"` for a real button element.
//
// Hover is a small, fast state change — colour, border and a soft shadow.
// Nothing scales or glows.
export const Button = styled.a<{ $variant?: 'primary' | 'secondary'; $compact?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space[2]};
  font-family: ${({ theme }) => theme.font.sans};
  font-weight: 600;
  line-height: 1.2;
  border-radius: ${({ theme }) => theme.radius.pill};
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease,
    box-shadow 0.18s ease;

  ${({ $compact }) =>
    $compact
      ? css`
          padding: 8px 14px;
          font-size: 13.5px;
        `
      : css`
          padding: 12px 22px;
          font-size: 15px;
        `}

  svg {
    flex-shrink: 0;
    transition: transform 0.18s ease;
  }

  ${({ theme, $variant }) =>
    $variant === 'secondary'
      ? css`
          background: ${theme.color.surface};
          border: 1px solid ${theme.color.border};
          color: ${theme.color.text[1]};
          box-shadow: ${theme.shadow.sm};

          &:hover {
            border-color: ${theme.color.borderStrong};
            color: ${theme.color.text[1]};
            box-shadow: ${theme.shadow.md};
          }
        `
      : css`
          background: ${theme.color.accent};
          border: 1px solid ${theme.color.accent};
          color: ${theme.color.onAccent};
          box-shadow: 0 1px 2px rgba(37, 99, 235, 0.25);

          &:hover {
            background: ${theme.color.accentHover};
            border-color: ${theme.color.accentHover};
            color: ${theme.color.onAccent};
          }

          &:hover svg {
            transform: translateX(2px);
          }
        `}
`

// Icon-only square, e.g. the mobile menu toggle.
export const IconButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.color.surface};
  color: ${({ theme }) => theme.color.text[1]};
  cursor: pointer;
  transition: border-color 0.18s ease, background-color 0.18s ease;

  &:hover {
    border-color: ${({ theme }) => theme.color.borderStrong};
    background: ${({ theme }) => theme.color.subtle};
  }
`
