import { theme } from '../../theme/theme'

// GeneLab's mark: two nodes converging into a third — a graph, a nod to the
// agent-graph work the site leads with. Drawn to stay legible at 16px: three
// filled circles and two straight edges, nothing else.
// `public/favicon.svg` is the same artwork with the colours baked in;
// change both together.
export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill={theme.color.accent} />
      <g stroke={theme.color.onAccent} strokeWidth="2" strokeLinecap="round">
        <line x1="11" y1="10.5" x2="21" y2="16" />
        <line x1="11" y1="21.5" x2="21" y2="16" />
      </g>
      <g fill={theme.color.onAccent}>
        <circle cx="10.5" cy="10.5" r="3.1" />
        <circle cx="10.5" cy="21.5" r="3.1" />
        <circle cx="21.5" cy="16" r="3.1" />
      </g>
    </svg>
  )
}
