// Design tokens — the single source of truth for colour, type and spacing.
// Components read from `theme`; never hardcode a hex or font stack inline.
//
// Round 8 — "bold and confident". Round 7's light theme was clean but read
// as plain. This round keeps the bright page but adds weight: very large
// display type, near-black ink, one saturated indigo accent with a soft
// mesh behind the hero, and ONE dark section (the flagship) for contrast.
// Contrast figures are against white unless noted; all text clears AA.
export const theme = {
  color: {
    bg: '#FFFFFF',
    // Alternating light section band.
    band: '#F6F7FB',
    surface: '#FFFFFF',
    subtle: '#F0F2F7',

    border: '#E3E6EE',
    borderStrong: '#C9CEDB',

    text: {
      // Near-black ink (~19:1).
      1: '#0A0B12',
      // Body (~8.7:1).
      2: '#454B5C',
      // Metadata (~5.9:1 on white, ~5.5:1 on `band`).
      3: '#5E6476',
    },

    // The ONE accent: saturated indigo. ~6.3:1 on white; white on it ~6.3:1.
    accent: '#4F46E5',
    accentHover: '#4338CA',
    accentSoft: '#EEEDFD',
    accentBorder: '#CFCCF8',
    onAccent: '#FFFFFF',

    // Mesh partners. Decorative only (hero glow, covers) — never text.
    meshViolet: '#A78BFA',
    meshCyan: '#67E8F9',

    // The single dark section (flagship).
    dark: {
      bg: '#0A0D1A',
      surface: '#121730',
      border: 'rgba(255, 255, 255, 0.10)',
      text1: '#F5F6FB',
      // ~9.9:1 on dark.bg
      text2: '#B4B9CC',
      // ~6.5:1 on dark.bg, ~5.9:1 on dark.surface
      text3: '#8F95AB',
      // Accent tuned for dark ground (~6.4:1 on dark.bg, ~5.8:1 on dark.surface).
      accent: '#8B85FF',
    },
  },

  shadow: {
    sm: '0 1px 2px rgba(10, 11, 18, 0.06)',
    md: '0 6px 16px -4px rgba(10, 11, 18, 0.10), 0 2px 4px rgba(10, 11, 18, 0.04)',
    lg: '0 24px 48px -16px rgba(10, 11, 18, 0.18), 0 4px 10px rgba(10, 11, 18, 0.05)',
    accent: '0 10px 30px -10px rgba(79, 70, 229, 0.55)',
  },

  font: {
    display: "'Inter Tight', 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif",
    sans: "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif",
    mono: "'JetBrains Mono', ui-monospace, 'SFMono-Regular', 'Cascadia Mono', monospace",
  },

  space: {
    1: '4px',
    2: '8px',
    3: '12px',
    4: '16px',
    5: '24px',
    6: '32px',
    7: '48px',
    8: '64px',
    9: '96px',
    10: '128px',
    11: '160px',
  },

  radius: {
    sm: '8px',
    md: '12px',
    lg: '20px',
    xl: '28px',
    pill: '999px',
  },

  maxWidth: {
    home: '1320px',
    prose: '760px',
    resume: '840px',
  },

  ease: {
    out: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
} as const

export type AppTheme = typeof theme
