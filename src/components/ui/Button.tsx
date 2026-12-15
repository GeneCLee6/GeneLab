import styled, { css } from 'styled-components'

// Squared-off buttons with a 4px radius, to sit with the thin rules of the
// editorial layout. Renders as an <a> by default; pass `as={Link}` for
// internal routes. `$variant`:
//   primary    accent fill
//   secondary  paper-white with a hairline border
//   ink        near-black fill (the one strong button in a light block)
// Hover: 1px lift; trailing arrows nudge right.
type Variant = 'primary' | 'secondary' | 'ink'

export const Button = styled.a<{ $variant?: Variant; $compact?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space[2]};
  font-family: ${({ theme }) => theme.font.sans};
  font-weight: 600;
  line-height: 1.2;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid transparent;
  white-space: nowrap;
  cursor: pointer;
  transition: transform 0.2s ${({ theme }) => theme.ease.out}, box-shadow 0.2s ease,
    background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease;

  ${({ $compact }) =>
    $compact
      ? css`
          padding: 8px 12px;
          font-size: 13.5px;
        `
      : css`
          padding: 13px 22px;
          font-size: 15px;
        `}

  svg {
    flex-shrink: 0;
    transition: transform 0.2s ${({ theme }) => theme.ease.out};
  }

  &:hover {
    transform: translateY(-1px);
  }

  &:hover svg:last-child {
    transform: translateX(2px);
  }

  ${({ theme, $variant = 'primary' }) => {
    switch ($variant) {
      case 'secondary':
        return css`
          background: ${theme.color.surface};
          border-color: ${theme.color.borderStrong};
          color: ${theme.color.text[1]};

          &:hover {
            color: ${theme.color.text[1]};
            border-color: ${theme.color.text[1]};
            box-shadow: ${theme.shadow.sm};
          }
        `
      case 'ink':
        return css`
          background: ${theme.color.text[1]};
          color: ${theme.color.bg};

          &:hover {
            color: ${theme.color.bg};
            background: ${theme.color.accentHover};
          }
        `
      default:
        return css`
          background: ${theme.color.accent};
          color: ${theme.color.onAccent};

          &:hover {
            background: ${theme.color.accentHover};
            color: ${theme.color.onAccent};
            box-shadow: ${theme.shadow.md};
          }
        `
    }
  }}

  @media (prefers-reduced-motion: reduce) {
    &:hover {
      transform: none;
    }
  }
`

// Icon-only square, e.g. the mobile menu toggle.
export const IconButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  padding: 0;
  border: 1px solid ${({ theme }) => theme.color.borderStrong};
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.color.surface};
  color: ${({ theme }) => theme.color.text[1]};
  cursor: pointer;
  transition: border-color 0.18s ease, background-color 0.18s ease;

  &:hover {
    border-color: ${({ theme }) => theme.color.text[1]};
  }
`
