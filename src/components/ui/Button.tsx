import styled, { css } from 'styled-components'

// Pill buttons. Renders as an <a> by default; pass `as={Link}` for internal
// routes. `$variant`:
//   primary    accent fill with a soft accent glow
//   secondary  white with a hairline border (light sections)
//   inverse    white fill on the dark flagship section
//   ghostDark  translucent outline on the dark flagship section
// Hover: 1px lift and a deeper shadow; trailing arrows nudge right.
type Variant = 'primary' | 'secondary' | 'inverse' | 'ghostDark'

export const Button = styled.a<{ $variant?: Variant; $compact?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space[2]};
  font-family: ${({ theme }) => theme.font.sans};
  font-weight: 600;
  line-height: 1;
  border-radius: ${({ theme }) => theme.radius.pill};
  border: 1px solid transparent;
  white-space: nowrap;
  cursor: pointer;
  transition: transform 0.2s ${({ theme }) => theme.ease.out}, box-shadow 0.2s ease,
    background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease;

  /* Fixed heights, so every button in a row lines up whatever its icon. */
  ${({ $compact, theme }) =>
    $compact
      ? css`
          height: ${theme.control.heightCompact};
          padding: 0 14px;
          font-size: ${theme.type.small};
        `
      : css`
          height: ${theme.control.height};
          padding: 0 ${theme.space[5]};
          font-size: ${theme.type.body};
        `}

  svg {
    display: block;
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
          border-color: ${theme.color.border};
          color: ${theme.color.text[1]};
          box-shadow: ${theme.shadow.sm};

          &:hover {
            color: ${theme.color.text[1]};
            border-color: ${theme.color.borderStrong};
            box-shadow: ${theme.shadow.md};
          }
        `
      case 'inverse':
        return css`
          background: ${theme.color.dark.text1};
          color: ${theme.color.dark.bg};

          &:hover {
            color: ${theme.color.dark.bg};
            background: ${theme.color.bg};
          }
        `
      case 'ghostDark':
        return css`
          background: ${theme.color.dark.wash};
          border-color: ${theme.color.dark.borderStrong};
          color: ${theme.color.dark.text1};

          &:hover {
            color: ${theme.color.dark.text1};
            border-color: ${theme.color.dark.accent};
          }
        `
      default:
        return css`
          background: ${theme.color.accent};
          color: ${theme.color.onAccent};
          box-shadow: ${theme.shadow.accent};

          &:hover {
            background: ${theme.color.accentHover};
            color: ${theme.color.onAccent};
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
  width: ${({ theme }) => theme.control.heightCompact};
  height: ${({ theme }) => theme.control.heightCompact};
  padding: 0;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.color.surface};
  color: ${({ theme }) => theme.color.text[1]};
  cursor: pointer;
  transition: border-color 0.18s ease, background-color 0.18s ease;

  &:hover {
    border-color: ${({ theme }) => theme.color.borderStrong};
    background: ${({ theme }) => theme.color.subtle};
  }
`
