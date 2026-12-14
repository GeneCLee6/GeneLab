// Design tokens — the single source of truth for colour, type and spacing.
// Components read from `theme`; never hardcode a hex or font stack inline.
//
// Round 7 — "bright and clean". The dark technical theme read as heavy and
// did not stand out (Gene: 簡潔乾淨明亮). This round moves to a white page,
// generous whitespace, one confident blue accent, and soft borders/shadows
// for structure. Contrast figures below are against `bg` (#FFFFFF) unless
// noted; everything used as text clears WCAG AA (4.5:1).
export const theme = {
  color: {
    // Page base. Pure white keeps the page bright; the off-white `band` is
    // what separates sections, so white never has to fight white.
    bg: '#FFFFFF',
    // Alternating section band and footer. Just enough tint to read as a
    // separate area without looking grey.
    band: '#F7F8FA',
    // Cards and panels sit on `bg` or `band`; white surfaces + a hairline
    // border + a soft shadow lift them off either.
    surface: '#FFFFFF',
    surfaceHover: '#FAFBFC',
    // Neutral fills for chips and placeholders.
    subtle: '#F1F3F6',

    border: '#E4E7EC',
    borderStrong: '#CDD2DA',

    text: {
      // Primary. Near-black slate; ~17:1.
      1: '#0F172A',
      // Body copy. ~7.6:1.
      2: '#475569',
      // Metadata and labels. ~5.9:1 on white, ~5.6:1 on `band`.
      3: '#5B6474',
    },

    // The SINGLE accent. Links, primary buttons, focus rings, the active nav
    // route, AI tags and the flagship label. ~5.2:1 on white, so it is safe
    // as small text, and white text on it clears 5:1.
    accent: '#2563EB',
    accentHover: '#1D4ED8',
    // Soft fills and borders for accent-tinted chips and the flagship panel.
    accentSoft: '#EEF3FE',
    accentBorder: '#C7D7FB',
    // Text placed on an accent fill.
    onAccent: '#FFFFFF',
  },

  shadow: {
    // Resting card: barely there, mostly a crisp edge.
    sm: '0 1px 2px rgba(15, 23, 42, 0.05)',
    // Hovered card / the avatar. Soft and wide rather than dark.
    md: '0 4px 12px rgba(15, 23, 42, 0.06), 0 1px 3px rgba(15, 23, 42, 0.05)',
    lg: '0 12px 32px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.04)',
  },

  font: {
    // Inter for Latin; Noto Sans TC (loaded in index.html) then the system
    // Traditional Chinese faces for the zh-Hant UI, so the Chinese copy
    // never falls back to a mismatched serif.
    sans: "'Inter', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, -apple-system, 'Segoe UI', sans-serif",
    // Metadata only: dates, small labels. Never body copy.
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
  },

  radius: {
    sm: '6px',
    md: '10px',
    lg: '16px',
    pill: '999px',
  },

  maxWidth: {
    home: '1120px',
    prose: '760px',
    resume: '820px',
  },
} as const

export type AppTheme = typeof theme
