# DESIGN.md — Visual Design System

The spec for what is built. Round 7 replaced the dark theme wholesale, so this
file was rewritten rather than amended; earlier rounds are in the git history.

## 1. Direction

**Bright, clean, minimal.** White page, generous whitespace, one confident
blue accent, crisp sans-serif type, hairline borders and soft shadows for
structure, strong hierarchy (one big name, one big section title per
section). Gene's brief: 簡潔乾淨明亮 — the previous dark theme read as heavy
and did not stand out to recruiters.

Light is the only theme. There is no dark toggle (deliberately out of scope;
see `PRD.md`).

### Deliberately avoided

- Decorative visuals standing in for content — fake dashboards, mock
  terminals, gradient blobs. The two decorative touches are a faint accent
  wash behind the hero and a dot grid behind the flagship flow / generated
  covers; both sit behind real content.
- Multi-hue palettes. One accent, full stop ("太花了" was a standing
  correction on an earlier round). Technology tags are neutral grey; only
  AI/LLM tags take the accent tint, so the AI work stands out without a
  second colour.
- Hover states that scale or glow. Cards gain a softer, wider shadow; images
  inside cards zoom 2% (off under reduced motion).
- Emoji as UI icons.

## 2. Colour

All tokens live in `src/theme/theme.ts`. Never hardcode a hex in a component.

| Token | Value | Role |
| --- | --- | --- |
| `bg` | `#FFFFFF` | Page base. |
| `band` | `#F7F8FA` | Alternating section band, footer, segmented controls. |
| `surface` | `#FFFFFF` | Cards and panels (border + shadow lift them off `band`). |
| `subtle` | `#F1F3F6` | Neutral chip fill, image placeholders, hover wash. |
| `border` / `borderStrong` | `#E4E7EC` / `#CDD2DA` | Hairlines / hover borders. |
| `text.1` | `#0F172A` | Headings and primary text (~17:1). |
| `text.2` | `#475569` | Body copy (~7.6:1). |
| `text.3` | `#5B6474` | Metadata and labels (~5.9:1 on white, ~5.6:1 on `band`). |
| `accent` | `#2563EB` | The only accent (~5.2:1 on white; white text on it ~5.2:1). |
| `accentHover` | `#1D4ED8` | Hover, and accent text on `accentSoft`. |
| `accentSoft` / `accentBorder` | `#EEF3FE` / `#C7D7FB` | AI tags, flagship flow panel, hero wash. |

Every text pairing clears WCAG AA (4.5:1). Shadows (`shadow.sm/md/lg`) are
low-alpha slate, never pure black.

**Accent budget.** Links, primary buttons, focus rings, the active nav route,
section eyebrows, the hero role line, the flagship badge and flow steps, AI
tags, the card highlight marker. If a new accent use is added, check whether
an existing one should give way.

## 3. Type

- **Inter** for Latin, then **Noto Sans TC** / PingFang TC / Microsoft
  JhengHei for Traditional Chinese (one stack in `theme.font.sans`; fonts are
  linked in `index.html`). Headings get character from weight (700–800) and
  negative tracking; under `html[lang^='zh']` tracking is reset to 0 and body
  leading rises to 1.75, because tight tracking hurts CJK.

| Role | Size | Weight |
| --- | --- | --- |
| Hero name | `clamp(44px, 7vw, 76px)` | 800 |
| Hero role line (accent) | `clamp(22px, 2.8vw, 30px)` | 600 |
| Case-study title | `clamp(36px, 5.5vw, 56px)` | 800 |
| Section title | `clamp(28px, 3.4vw, 36px)` | 700 |
| Card title | 20px (compact 17.5px) | 700 |
| Body / lede | 15–18px | 400 |
| Eyebrow (uppercase) | 13px | 600 |

Measure is capped (`58–70ch`) and paragraphs use `text-wrap: pretty`.

## 4. Layout

- Containers: `home` 1120px, `prose` 760px (case studies), `resume` 820px.
- Sections: `space[9]` vertical padding (`space[8]` under 640px), alternating
  white / `band` backgrounds instead of divider lines.
- Home order: hero → flagship (OnCallOps) → AI projects (3-up) → more
  projects (4-up compact) → stack → about + contact → footer CTA.
- Grids collapse 3/4 → 2 columns at 980px → 1 column at 640px. Cards in a
  row are equal height; actions sit on the card floor (`margin-top: auto`).
- Hero: text left, round avatar right; under 760px the avatar moves above the
  name at 132px.

## 5. Components

- **`Button`** — pill-shaped. `primary` (accent fill, white text) and
  `secondary` (white, hairline border, soft shadow). `$compact` for cards.
- **`Tag`** — pill chip. Neutral by default, `$ai` accent-tinted, `$status`
  dashed with an accent dot (in-progress states and "currently learning").
- **`SectionEyebrow`** — small uppercase accent label above section titles.
- **`ProjectCard`** (`components/project/`) — screenshot (16:10, top-left
  crop) or generated cover, title, category, one-line pitch, one concrete
  **highlight** figure quoted from the project's README, optional status tag,
  tech tags, and Live / GitHub / Details. `compact` variant (More projects)
  clamps the pitch to three lines and drops tech tags and the Details link
  (the title links to the detail page).
- **Flagship card** — two panels: identity, facts and the case-study button
  on white; a numbered "where my work sits in a call" flow on an
  accent-tinted dot grid. Badge "Team project · Commercial" in solid accent.
  No Live/GitHub buttons: the codebase is private.
- **`ProjectCover`** — generated cover (name + category on an accent wash
  with a dot grid) for projects without a usable public screenshot.
- **`LanguageSwitch`** — EN / 中 segmented control in the header; buttons use
  `aria-pressed` and full language names as accessible names.
- **`LogoMark`** — three nodes on an accent square; `public/favicon.svg` is
  the same artwork, change both together.
- **`BackToTop`** — round floating button after one viewport of scroll.

## 6. Content honesty

- Project copy is quoted from each repository's README; OnCallOps uses only
  the facts in `src/data/resume.ts` (confidential commercial codebase).
- The card highlight must be a figure that appears in the README.
- Unfinished work says so (status tags, "still to verify" results).
- Members-only apps get no Live button (`membersOnly` in `src/data/links.ts`),
  so a recruiter never lands on a login wall.

## 7. Motion

`Reveal`: fade + 22px rise, staggered 60–120ms, disabled under
`prefers-reduced-motion`. `useInView` keeps its two blank-page guards (reveal
if already on screen at mount; unconditional reveal after 1.5s). Do not
remove them.

## 8. Accessibility

- AA contrast for all text (see §2).
- Skip link, visible `:focus-visible` ring (2px accent, 3px offset), sticky
  header with `scroll-padding-top` so anchors are not hidden under it.
- Every image has alt text in both languages; the card thumbnail is a
  duplicate link and is hidden from the tab order and screen readers.
- External links announce "(opens in a new tab)"; `<html lang>` follows the
  selected language, and English resume content is marked `lang="en"`.
