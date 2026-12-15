# DESIGN.md — Visual Design System

The spec for what is built. Round 8 reworked round 7's light design after the
owner's feedback that it looked too plain; this file was rewritten to match.
Earlier rounds are in the git history.

## 1. Direction

**Bright, bold, confident.** A white page carried by very large display type,
near-black ink, one saturated indigo accent, a soft violet/cyan mesh and faint
grid behind the hero, and exactly **one dark section** (the OnCallOps
flagship) for contrast. The feel aims at a senior engineer's portfolio —
calm, premium, readable — not a template.

Light is the only page theme; there is no dark toggle. The site is English
only.

### Deliberately avoided

- Fake UI standing in for content (mock dashboards, terminals). Designed
  covers show a product name, tagline and one icon tile — nothing that
  pretends to be a screenshot.
- More than one accent hue. Violet and cyan appear only as low-alpha mesh
  glows behind content, never as text or UI colour. Technology tags are
  neutral; only AI/LLM tags take the accent tint.
- Gimmicky motion: no parallax, no cursor effects, no auto-playing anything
  except the small pulsing availability dot (stopped under reduced motion via
  the global rule in `GlobalStyle`).
- Chinese characters anywhere on the site, including inside screenshots.

## 2. Colour

All tokens live in `src/theme/theme.ts`. Never hardcode a hex in a component
(the few `rgba()` glows in `Home.tsx` mirror token colours at low alpha).

| Token | Value | Role |
| --- | --- | --- |
| `bg` / `surface` | `#FFFFFF` | Page and cards. |
| `band` | `#F6F7FB` | Alternating section band, screenshot wells, footer. |
| `subtle` | `#F0F2F7` | Hover wash. |
| `border` / `borderStrong` | `#E3E6EE` / `#C9CEDB` | Hairlines / hover borders. |
| `text.1` | `#0A0B12` | Headings, primary text (19.6:1). |
| `text.2` | `#454B5C` | Body (8.7:1). |
| `text.3` | `#5E6476` | Metadata (5.9:1 white, 5.5:1 `band`). |
| `accent` | `#4F46E5` | The accent (6.3:1 on white; white on it 6.3:1). |
| `accentHover` | `#4338CA` | Hover; accent text on `accentSoft` (6.8:1). |
| `accentSoft` / `accentBorder` | `#EEEDFD` / `#CFCCF8` | AI tags, highlight chips, cover wash. |
| `meshViolet` / `meshCyan` | `#A78BFA` / `#67E8F9` | Decorative glows only. |
| `dark.bg` / `dark.surface` | `#0A0D1A` / `#121730` | Flagship section. |
| `dark.text1/2/3` | `#F5F6FB` / `#B4B9CC` / `#8F95AB` | 17.9 / 9.9 / 6.5:1 on `dark.bg`. |
| `dark.accent` | `#8B85FF` | Accent on dark (6.4:1). |

Every text pairing clears WCAG AA. Shadows are low-alpha ink; primary buttons
carry a soft accent glow (`shadow.accent`).

## 3. Type

- **Inter Tight** (600–800) for display — headings, the name, big numbers.
- **Inter** for body and UI. **JetBrains Mono** (500) for eyebrows and
  small uppercase labels. Fonts are linked in `index.html`.

| Role | Size | Weight / tracking |
| --- | --- | --- |
| Hero name | `clamp(56px, 9vw, 112px)` | 800 / −0.045em |
| Flagship name (dark section) | `clamp(52px, 8vw, 104px)` | 800 / −0.055em |
| Footer CTA | `clamp(40px, 6.4vw, 84px)` | 800 / −0.045em |
| Case-study title | `clamp(44px, 7vw, 80px)` | 800 / −0.04em |
| Section title | `clamp(34px, 4.6vw, 56px)` | 700 / −0.035em |
| Hero role line | `clamp(24px, 3vw, 38px)` | 700, "AI Engineer" in an accent gradient |
| Card title | 28px (feature up to 40px, compact 21px) | 700 |
| Body / lede | 15–18.5px | 400 |
| Eyebrow (mono, uppercase) | 12.5px | 500 / +0.12em, accent tick before |

## 4. Layout

- Containers: `home` 1200px, `prose` 760px, `resume` 840px.
- Sections: `space[10]` (128px) vertical padding, `space[8]` under 760px.
- Home order: hero → **flagship (dark)** → AI projects (bento) → more
  projects (4-up, on `band`) → stack → about + contact (on `band`) → footer
  CTA.
- **Hero**: 7/5 grid. Left: availability pill, name, role, intro, four
  buttons, three stats (each figure is checked against the data by a test).
  Right: the background-removed portrait (`public/portrait-560/960.webp`,
  cut out offline with rembg `birefnet-portrait`) standing on an accent
  gradient arch, bottom of the shirt bleeding to the hero's lower edge, with
  a small "Now · OnCallOps" card. Under 900px the portrait moves on top at
  up to 420px wide.
- **AI projects bento**: 2 columns; the first project (WearCast) spans both as
  a `feature` card (copy left, large screenshot right); the others are
  `standard` cards. One column under 760px.
- **More projects**: 4 → 2 (1080px) → 1 (600px) columns of `compact` cards.

## 5. Components

- **`Button`** — pill. `primary` (accent + glow), `secondary` (white,
  hairline), `inverse` and `ghostDark` for the dark section. Hover lifts 1px
  and nudges a trailing icon.
- **`Tag`** — pill chip. Neutral, `$ai` accent-tinted, `$status` dashed with
  an accent dot, `$dark` for the flagship.
- **`SectionEyebrow`** — mono uppercase label with an accent tick; `$dark`.
- **`ProjectCard`** — `feature` / `standard` / `compact`. The screenshot sits
  inset in a tinted mesh "well" with its own radius and shadow, cropped
  top-left at 16:10, and rises 6px on card hover. Then category (mono),
  title (stretched link over the card), pitch, one **highlight** figure from
  the README, optional status tag, tech tags, Live / GitHub, "Case study".
  Compact drops tech tags and clamps the pitch to three lines.
- **Flagship section** — near-black panel with an indigo glow and faint grid:
  eyebrow "Flagship · Team project · Commercial", huge name, pitch, a facts
  grid, a numbered four-step "where my work sits in a call" flow, tech tags,
  and "Read the case study". No Live/GitHub: the codebase is private.
- **`ProjectCover`** — designed cover for projects without an English public
  screenshot: product name, category tagline and a motif icon tile
  (`motif` in `projects.ts`) on a mesh with a faded grid. Sizes scale with
  the cover via container query units.
- **`LogoMark`** — three nodes on an accent square; `public/favicon.svg` is
  the same artwork, change both together.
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
