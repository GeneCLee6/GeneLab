// Shared inline icons, so the same glyph means the same thing everywhere.
// All are decorative (aria-hidden): the control around them carries the
// accessible name.

import type { ReactNode } from 'react'

function Stroke({ size = 16, children }: { size?: number; children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

// Small arrows that follow a text link: ↗ external, → internal, ↓ download.
export function ArrowUpRightIcon({ size = 12 }: { size?: number }) {
  return (
    <Stroke size={size}>
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </Stroke>
  )
}

export function ArrowRightIcon({ size = 12 }: { size?: number }) {
  return (
    <Stroke size={size}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Stroke>
  )
}

export function ArrowLeftIcon({ size = 12 }: { size?: number }) {
  return (
    <Stroke size={size}>
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </Stroke>
  )
}

export function ArrowDownIcon({ size = 12 }: { size?: number }) {
  return (
    <Stroke size={size}>
      <path d="M12 5v14M6 13l6 6 6-6" />
    </Stroke>
  )
}
