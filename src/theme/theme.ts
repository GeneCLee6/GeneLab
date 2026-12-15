// Design tokens — the single source of truth for colour, type and spacing.
// Components read from `theme`; never hardcode a hex or font stack inline.
//
// Round 9 — the round-8 "bold and confident" landing page, polished:
//   - one indigo/violet family; neutrals all carry the same slight cool
//     (indigo) tint, so greys never turn muddy next to the accent
//   - the dark flagship section uses the same indigo-tinted night as the ink,
//     so it reads as part of the page rather than a different site
//   - one 8px-based spacing scale, one container, one type scale
// Contrast figures are against white unless noted; all text clears AA.
export const theme = {
  color: {
    bg: '#FFFFFF',
    // Alternating light section band (cool tint).
    band: '#F6F7FB',
    surface: '#FFFFFF',
    subtle: '#EEF0F7',

    border: '#E3E6EF',
    borderStrong: '#C8CDDC',

    text: {
      // Indigo-tinted ink (19.3:1).
      1: '#0B0D1E',
      // Body (8.8:1; 8.2:1 on `band`).
      2: '#434A5E',
      // Metadata (6.2:1; 5.8:1 on `band`).
      3: '#5A6177',
    },

    // The ONE accent: indigo. 6.3:1 on white; white on it 6.3:1.
    accent: '#4F46E5',
    // Hover, and accent text on `accentSoft` (7.0:1).
    accentHover: '#4338CA',
    accentSoft: '#EEF0FF',
    accentBorder: '#C7CDFB',
    onAccent: '#FFFFFF',

    // Low-alpha glows behind content. Decorative only — never text.
    meshViolet: '#A78BFA',
    meshIndigo: '#A5B4FC',

    // The single dark section (flagship): the ink colour as a background.
    dark: {
      bg: '#0C0E22',
      surface: '#151938',
      border: 'rgba(199, 205, 251, 0.14)',
      borderStrong: 'rgba(199, 205, 251, 0.32)',
      wash: 'rgba(199, 205, 251, 0.05)',
      // 17.5:1 on dark.bg
      text1: '#F4F5FB',
      // 10.2:1 on dark.bg, 9.2:1 on dark.surface
      text2: '#B8BDD3',
      // 6.6:1 on dark.bg, 5.9:1 on dark.surface
      text3: '#9097B1',
      // Indigo-300: 9.6:1 on dark.bg, 8.6:1 on dark.surface.
      accent: '#A5B4FC',
    },
  },

  // The one accent gradient (indigo to violet; the violet end is 5.7:1 on
  // white). Used sparingly: the "AI Engineer" role words and the portrait
  // arch in the hero — nowhere else.
  gradient: {
    accent: 'linear-gradient(120deg, #4F46E5 0%, #7C3AED 100%)',
  },

  shadow: {
    sm: '0 1px 2px rgba(11, 13, 30, 0.06)',
    md: '0 8px 16px -6px rgba(11, 13, 30, 0.10), 0 2px 4px rgba(11, 13, 30, 0.04)',
    lg: '0 24px 48px -16px rgba(11, 13, 30, 0.18), 0 4px 8px rgba(11, 13, 30, 0.05)',
    accent: '0 8px 24px -8px rgba(79, 70, 229, 0.55)',
  },

  font: {
    display: "'Inter Tight', 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif",
    sans: "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif",
    mono: "'JetBrains Mono', ui-monospace, 'SFMono-Regular', 'Cascadia Mono', monospace",
  },

  // One type scale. Sizes in px except the fluid display steps.
  type: {
    // Hero name.
    display: 'clamp(56px, 7.6vw, 112px)',
    // Flagship name, footer CTA, case-study title.
    h1: 'clamp(44px, 5.6vw, 80px)',
    // Section titles.
    h2: 'clamp(34px, 3.8vw, 52px)',
    // Card titles.
    h3: '24px',
    h3Feature: 'clamp(28px, 2.6vw, 36px)',
    // Small headings (stack groups, compact rows).
    h4: '18px',
    lede: '18px',
    body: '16px',
    small: '14px',
    caption: '13px',
    eyebrow: '12px',
  },

  // 8px-based. 4 and 12 are the only half steps, for tight inline gaps.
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
    sm: '8px',
    md: '12px',
    lg: '20px',
    pill: '999px',
  },

  // Content widths. `home` is the content box; the gutter sits outside it,
  // so every section, the header and the footer share the same left edge.
  maxWidth: {
    home: '1200px',
    prose: '760px',
    resume: '840px',
  },

  gutter: {
    desktop: '40px',
    mobile: '24px',
  },

  headerHeight: '72px',

  // Every button is one of these two heights.
  control: {
    height: '48px',
    heightCompact: '36px',
  },

  ease: {
    out: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
} as const

export type AppTheme = typeof theme
