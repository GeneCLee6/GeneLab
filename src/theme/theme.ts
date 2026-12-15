// Design tokens — the single source of truth for colour, type and spacing.
// Components read from `theme`; never hardcode a hex or font stack inline.
//
// Round 10 — "quiet editorial", based on a study of well-regarded personal
// sites (see DESIGN.md §0). One sans family does the work (Geist); a serif
// (Newsreader) is used only for the literary voice — the hero intro and the
// closing line; a mono (Geist Mono) only for tiny metadata. Ink, two greys
// and one deep indigo accent on warm near-white paper.
// Contrast figures are against `bg`; all text clears WCAG AA.
export const theme = {
  color: {
    // Warm near-white paper.
    bg: '#FBFAF7',
    // Screenshot frames and the resume sheet sit on pure white.
    surface: '#FFFFFF',
    // Hover wash, screenshot letterbox.
    subtle: '#F3F1EC',

    border: '#E8E4DB',
    borderStrong: '#D3CEC2',

    text: {
      // Ink: headings, names, primary text (16.6:1).
      1: '#1A1915',
      // Body (9.0:1).
      2: '#48453E',
      // Metadata (5.3:1).
      3: '#6B675E',
    },

    // The one accent: deep indigo. Link hover, focus, the availability dot.
    // 8.2:1 on paper; white on it 8.6:1.
    accent: '#4338CA',
    accentHover: '#3730A3',
    onAccent: '#FFFFFF',
  },

  // Self-hosted through @fontsource (all SIL OFL 1.1), imported in main.tsx.
  font: {
    sans: "'Geist Variable', system-ui, -apple-system, 'Segoe UI', sans-serif",
    serif: "'Newsreader Variable', 'Iowan Old Style', Georgia, serif",
    mono: "'Geist Mono Variable', ui-monospace, 'SFMono-Regular', 'Cascadia Mono', monospace",
  },

  // The whole type scale. Nothing on the site uses a size outside it.
  size: {
    xs: '13px', // rail labels, metadata, mono stack lines
    sm: '15px', // secondary text, link rows, bullets
    md: '17px', // body
    lg: '20px', // project names, resume role titles
    xl: '24px', // serif intro / closing line
    xxl: '44px', // the name and page titles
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
  },

  radius: {
    sm: '4px',
    md: '8px',
  },

  // One grid for every page: a 200px rail for labels and metadata, a 48px
  // gutter, then the main column. Prose inside the column stops at ~66ch.
  layout: {
    page: '1040px',
    rail: '200px',
    gutter: '48px',
    measure: '66ch',
  },

  ease: {
    out: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
} as const

export type AppTheme = typeof theme
