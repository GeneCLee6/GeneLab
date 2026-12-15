// Design tokens — the single source of truth for colour, type and spacing.
// Components read from `theme`; never hardcode a hex or font stack inline.
//
// Round 9 — "editorial". Warm off-white paper, near-black ink, one indigo
// accent, a serif for display, a clean sans for reading and a monospace for
// the small engineering details (indices, labels, figures). Thin rules do the
// structural work that shadows and gradients did before.
// Contrast figures are against `bg` unless noted; all text clears WCAG AA.
export const theme = {
  color: {
    // Warm paper.
    bg: '#FAF8F4',
    // Alternating band (flagship, more projects, footer).
    band: '#F2EFE8',
    // Cards and screenshot frames sit slightly brighter than the paper.
    surface: '#FFFFFF',
    subtle: '#EFEBE2',

    border: '#E2DDD2',
    borderStrong: '#CBC4B5',

    text: {
      // Warm ink (17.2:1; 15.9:1 on band).
      1: '#17150F',
      // Body (9.2:1; 8.5:1 on band).
      2: '#47443C',
      // Metadata (5.4:1; 5.0:1 on band; 5.7:1 on white).
      3: '#6A665B',
    },

    // The ONE accent: indigo. 5.9:1 on paper, 5.5:1 on band; white on it 6.3:1.
    accent: '#4F46E5',
    // Hover, and accent text on accentSoft (6.9:1).
    accentHover: '#3F37C9',
    accentSoft: '#ECEBFB',
    accentBorder: '#CFCCF8',
    onAccent: '#FFFFFF',
  },

  shadow: {
    sm: '0 1px 2px rgba(23, 21, 15, 0.05)',
    md: '0 10px 24px -12px rgba(23, 21, 15, 0.16), 0 2px 4px rgba(23, 21, 15, 0.04)',
    lg: '0 30px 60px -28px rgba(23, 21, 15, 0.28), 0 4px 10px rgba(23, 21, 15, 0.04)',
  },

  // Self-hosted through @fontsource (all SIL OFL 1.1), imported in main.tsx.
  font: {
    display: "'Fraunces Variable', 'Iowan Old Style', Georgia, 'Times New Roman', serif",
    sans: "'Inter Variable', system-ui, -apple-system, 'Segoe UI', sans-serif",
    mono: "'JetBrains Mono Variable', ui-monospace, 'SFMono-Regular', 'Cascadia Mono', monospace",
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
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    pill: '999px',
  },

  maxWidth: {
    home: '1280px',
    prose: '760px',
    resume: '840px',
  },

  ease: {
    out: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
} as const

export type AppTheme = typeof theme
