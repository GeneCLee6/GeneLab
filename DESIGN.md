# DESIGN.md — Visual Design System

The spec for what is built. Round 8 reworked round 7's light design after the
owner's feedback that it looked too plain. Round 9 kept round 8's design (an
editorial redesign was tried and rejected) and polished its layout,
alignment, colour and type. Earlier rounds are in the git history.

## 1. Direction

**Bright, bold, confident.** A white page carried by very large display type,
near-black ink, one saturated indigo accent, a soft indigo/violet mesh and faint
grid behind the hero, and exactly **one dark section** (the OnCallOps
flagship) for contrast. The feel aims at a senior engineer's portfolio —
calm, premium, readable — not a template.

Light is the only page theme; there is no dark toggle. The site is English
only.

### Deliberately avoided

- Fake UI standing in for content (mock dashboards, terminals). Designed
  covers show a product name, tagline and one icon tile — nothing that
  pretends to be a screenshot.
- More than one accent hue. Violet appears only in the one accent gradient
  and as low-alpha glows behind content. Technology tags are
  neutral; only AI/LLM tags take the accent tint.
- Gimmicky motion: no parallax, no cursor effects, no auto-playing anything
  except the small pulsing availability dot (stopped under reduced motion via
  the global rule in `GlobalStyle`).
- Chinese characters anywhere on the site, including inside screenshots.

## 2. Colour

All tokens live in `src/theme/theme.ts`. Never hardcode a hex in a component
(the few `rgba()` glows and translucent whites in `Home.tsx` / `Header.tsx`
mirror token colours at low alpha). Every neutral carries the same slight cool
(indigo) tint, and the dark section uses the ink colour as its background, so
nothing reads as a muddy grey next to the accent.

| Token | Value | Role |
| --- | --- | --- |
| `bg` / `surface` | `#FFFFFF` | Page and cards. |
| `band` | `#F6F7FB` | Alternating section band, screenshot wells, footer. |
| `subtle` | `#EEF0F7` | Hover wash. |
| `border` / `borderStrong` | `#E3E6EF` / `#C8CDDC` | Hairlines / hover borders. |
| `text.1` | `#0B0D1E` | Headings, primary text (19.3:1). |
| `text.2` | `#434A5E` | Body (8.8:1; 8.2:1 on `band`). |
| `text.3` | `#5A6177` | Metadata (6.2:1; 5.8:1 on `band`). |
| `accent` | `#4F46E5` | The accent (6.3:1 on white; white on it 6.3:1). |
| `accentHover` | `#4338CA` | Hover; accent text on `accentSoft` (7.0:1). |
| `accentSoft` / `accentBorder` | `#EEF0FF` / `#C7CDFB` | AI tags, highlight chips. |
| `meshViolet` / `meshIndigo` | `#A78BFA` / `#A5B4FC` | Low-alpha glows only. |
| `gradient.accent` | `#4F46E5 → #7C3AED` | The one gradient: "AI Engineer" and the portrait arch only. |
| `dark.bg` / `dark.surface` | `#0C0E22` / `#151938` | Flagship section. |
| `dark.text1/2/3` | `#F4F5FB` / `#B8BDD3` / `#9097B1` | 17.5 / 10.2 / 6.6:1 on `dark.bg`. |
| `dark.accent` | `#A5B4FC` | Accent on dark (9.6:1). |

## 3. Type

- **Inter Tight** (600–800) for display — headings, the name, big numbers.
- **Inter** for body and UI. **JetBrains Mono** (500) for eyebrows and
  small uppercase labels. Fonts are linked in `index.html`.
- One scale, in `theme.type`:

| Role | Token | Size | Weight / tracking / leading |
| --- | --- | --- | --- |
| Hero name | `display` | `clamp(56px, 7.6vw, 112px)` | 800 / −0.05em / 0.95 |
| Flagship name, footer CTA, case-study title | `h1` | `clamp(44px, 5.6vw, 80px)` | 800 / −0.045em / 1 |
| Section title | `h2` | `clamp(34px, 3.8vw, 52px)` | 700 / −0.035em / 1.08 |
| Card title, case-study headings | `h3` | 24px | 700 / −0.025em |
| Small headings (rows, stack groups, flow steps) | `h4` | 18px | 700 / −0.02em |
| Lede / intros / case-study prose | `lede` | 18px | 400 / 1.6–1.7 |
| Body | `body` | 16px | 400 / 1.6 |
| Small / caption | `small` / `caption` | 14px / 13px | |
| Eyebrow (mono, uppercase) | `eyebrow` | 12px | 500 / +0.1–0.12em |

Display headings get a small negative left margin (−0.03 to −0.04em) so the
first glyph's side bearing lines up optically with the text below.

## 4. Layout

- **One container**: a 1200px content box plus a 40px gutter (24px under
  640px), shared by the header, every section and the footer
  (`container` in `components/layout/Section.tsx`). Narrow pages use
  `prose` (760px) inside the same gutter; the resume sheet is 840px.
- **Spacing**: 8px-based (`theme.space`: 4, 8, 12, 16, 24, 32, 48, 64, 96,
  128). Sections: 128px vertical padding, 96px under 1200px, 64px under
  760px. Section head to content: 48px (32px on phones). Grid gaps: 24px.
- **Buttons** are 48px high, or 36px compact (cards, header). Tags are 28px.
- Home order and backgrounds, chosen so neighbours never look alike: hero
  (white) → **flagship (dark, the only dark band)** → featured AI work
  (white, the tallest section) → also built (`band`, compact) → stack
  (white, compact, one tinted panel) → about (`band`) → footer CTA (the
  accent-tinted gradient). Compact sections use 96px / 64px padding.
- **Hero**: 7/5 grid. Left: availability pill, name, role, then one 600px
  measure for the intro, four buttons and three stats (each figure is
  checked against the data by a test). Right: the background-removed
  portrait at its natural ratio on the gradient arch, its outer sides faded
  so the cropped sleeves never show a hard edge. Nothing overlaps the
  portrait. Under 900px it moves on top at up to 420px.
- **Featured AI work**: one `FeatureRow` per project (BridgeHall, WearCast,
  CareerMate), 7/5 grid alternating sides, 128px apart; stacked under 960px.
- **Also built**: `AlsoCard`s, 4 → 2 (1080px) → 1 (560px) columns; the head
  sits beside its intro on wide screens.
- **Stack**: one `accentSoft` panel split into four columns by hairlines,
  each with an icon tile and a plain list (no tags).
- **About**: 5/7 grid — title and a contact card left; the first paragraph
  as a pull quote (accent rule, display face) right, then the rest.

## 5. Components

- **`Button`** — pill, fixed height. `primary` (accent + glow),
  `secondary` (white, hairline), `inverse` and `ghostDark` for the dark
  section. Hover lifts 1px and nudges a trailing icon.
- **`Tag`** — 28px pill chip. Neutral, `$ai` accent-tinted, `$status`
  dashed with an accent dot, `$dark` for the flagship.
- **`SectionEyebrow`** — mono uppercase label with an accent tick; `$dark`.
- **`FeatureRow`** — the product shot in a browser frame (dots + the app's
  address) over a 2° tilted tinted plate, then a large outlined index
  number (01–03, decorative), category, name, pitch, the README
  **highlight** as a prominent metric, "What I built" bullets
  (`copy.built`, each restating a fact from the case study), tech tags and
  Live / GitHub / Case study.
- **`AlsoCard`** — small, lighter card: 640px thumbnail, name, category,
  the README figure and three text links.
- **Flagship section** — indigo-night panel with one indigo glow and a
  faint grid: eyebrow, name, pitch, a facts grid (top-aligned with the
  eyebrow), a numbered four-step flow, tech tags, "Read the case study" and
  the product site. No GitHub: the codebase is private.
- **`ProjectCover`** — designed cover for projects without an English public
  screenshot (none at the moment).
- **`Signature`** — the handwritten "Gene Lee" logo; `public/favicon.svg`
  uses the "G" from the same font.
- **`BackToTop`** — round floating button after one viewport of scroll.

## 6. Images

- Screenshots: `public/projects/<slug>-640.webp` and `-1280.webp` (16:10),
  served with `srcset`/`sizes`, explicit `width`/`height`, `loading="lazy"`
  except on the case-study hero. Every one shows an **English** UI, captured
  from the live site with `?lang=en`. If a site still renders Chinese or
  only shows a login wall, use the designed cover instead.
- Hero portrait: transparent WebP, 560 and 960 wide, `fetchpriority="high"`.
- `avatar-400.jpg` and `og-avatar-1024.jpg` remain for small places and the
  social card.

## 7. Content honesty

- Project copy is quoted from each repository's README; OnCallOps uses only
  the facts in `src/data/resume.ts` (confidential commercial codebase).
- The card highlight must be a figure that appears in the README.
- Unfinished work says so (status tags).
- Members-only apps get no Live button (`membersOnly` in `src/data/links.ts`).
- Every live link ends with `?lang=en`.

## 8. Motion

- `Reveal`: fade + rise, staggered 60–120ms. `useInView` keeps its two
  blank-page guards (reveal if already on screen at mount; unconditional
  reveal after 1.5s). Do not remove them.
- Card hover: 4px lift, larger shadow; screenshot rises inside its well;
  flow steps lift 3px on the dark section.
- Everything above is disabled under `prefers-reduced-motion`.

## 9. Accessibility

- AA contrast for all text (see §2), on light and dark sections.
- Skip link, visible `:focus-visible` ring, sticky translucent header with
  `scroll-padding-top`.
- Every image has alt text; the duplicate screenshot link in a card is out of
  the tab order and hidden from screen readers. Designed covers are
  `role="img"` with a label.
- External links announce "(opens in a new tab)"; `<html lang="en">`.
