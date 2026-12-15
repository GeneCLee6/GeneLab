import { theme } from '../../theme/theme'

// Gene Lee's mark: a "GL" monogram drawn as two strokes on the accent tile.
// Pure paths (no font), so it renders the same everywhere and stays legible
// at 16px. `public/favicon.svg` is the same artwork with the colours baked
// in; change both together.
export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill={theme.color.accent} />
      <g stroke={theme.color.onAccent} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.4 11.6A5.5 5.5 0 1 0 16.5 16H12.6" />
        <path d="M20.2 10.5V21.5H26" />
      </g>
    </svg>
  )
}
