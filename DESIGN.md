# DESIGN.md — Visual Design System

The spec for what is built. Round 9 replaced round 8's "bold" look (very
heavy sans display, mesh glows, one dark section) after the owner's feedback
that it read like a school project. Earlier rounds are in the git history.

## 1. Direction

**Editorial, with an engineer's notebook underneath.** Warm off-white paper,
near-black ink, one indigo accent. A refined serif carries the big moments
(the name, section titles, project names); a clean sans carries reading; a
monospace carries the small engineering details — section indices
(`02 — Selected AI work`), card indices (`02.1`), labels, figures, the spec
tables. Thin rules do the structural work; shadows are rare and soft.

The AI flavour is quiet and literal: a typed `prompt → answer` exchange in the
hero, a small "model card" beside the portrait, a faint dot grid (graph paper
or a field of tokens), spec-sheet tables. Light is the only theme. English
only.

### Deliberately avoided

- Neon, glows, gradients on text, stock AI imagery, fake UI standing in for
  a screenshot.
- More than one accent hue. Technology tags are neutral; only AI/LLM tags take
  the accent tint.
- Gimmicky motion: no parallax, no cursor effects, no carousel.
- Chinese characters anywhere on the site, including inside screenshots.

## 2. Colour

All tokens live in `src/theme/theme.ts`. Never hardcode a hex in a component
(the pulse keyframe and the translucent header mirror token colours at low
alpha).

| Token | Value | Role |
| --- | --- | --- |
| `bg` | `#FAF8F4` | Warm paper. |
| `band` | `#F2EFE8` | Alternating band (flagship, more projects, footer), screenshot frames. |
| `surface` | `#FFFFFF` | Cards, prompt box, model card. |
| `subtle` | `#EFEBE2` | Hover wash. |
| `border` / `borderStrong` | `#E2DDD2` / `#CBC4B5` | Hairlines / stronger hairlines, dot grid. |
| `text.1` | `#17150F` | Ink: headings, primary text, the heavy rules (17.2:1). |
| `text.2` | `#47443C` | Body (9.2:1; 8.5:1 on `band`). |
| `text.3` | `#6A665B` | Metadata (5.4:1; 5.0:1 on `band`). |
| `accent` | `#4F46E5` | The accent (5.9:1 on paper; white on it 6.3:1). |
| `accentHover` | `#3F37C9` | Hover; accent text on `accentSoft` (6.9:1). |
| `accentSoft` / `accentBorder` | `#ECEBFB` / `#CFCCF8` | AI tags, cover wash, portrait plate glow. |

Every text pairing clears WCAG AA.

## 3. Type

Self-hosted with `@fontsource-variable/*` (imported in `src/main.tsx`; no
third-party font requests). All three are SIL Open Font License 1.1.

- **Fraunces** (variable, `opsz` + `wght`, roman and italic) — display. Light
  weights (330–400), optical size pinned to 144 on the biggest settings.
  One italic word in accent colour per title (`*word*` markup in
  `src/content/site.ts`, rendered by `components/ui/Emph.tsx`).
- **Inter** (variable) — body and UI.
- **JetBrains Mono** (variable) — indices, labels, tags, figures' captions.

| Role | Size | Weight / tracking |
| --- | --- | --- |
| Hero name | `clamp(64px, 9.5vw, 144px)` | 330 / −0.04em |
| Hero statement | `clamp(24px, 2.6vw, 36px)` | 350 |
| Flagship name | `clamp(60px, 8.4vw, 128px)` | 330 / −0.04em |
| Footer CTA | `clamp(44px, 7vw, 104px)` | 340 / −0.03em |
| Case-study title | `clamp(52px, 8vw, 96px)` | 330 |
| Section title | `clamp(36px, 4.6vw, 64px)` | 380 / −0.022em |
| Card title | feature to 52px, standard to 36px, compact 25px | 400 |
| Body / lede | 15–17px sans; serif ledes 20–25px | 400 / 350 |
| Mono labels | 11.5–13.5px | 500, uppercase +0.08–0.12em where a label |

## 4. Layout

- Containers: `home` 1280px (48px gutters, 32 under 900, 24 under 640),
  `prose` 760px, `resume` 840px.
- Sections: 96px top / 128px bottom, less under 760px. Each home section opens
  with `SectionMark`: an ink rule with `NN — Label` on the left and a mono
  note on the right.
- Home order: hero → 01 flagship (band) → 02 selected AI work → 03 more
  projects (band) → 04 stack → 05 about → footer CTA (band).
- **Hero**: 7/5 grid. Left: availability line (mono), name, serif statement,
  the prompt box, intro, View work / Resume buttons and GitHub / LinkedIn text
  links, three stats under an ink rule (each figure is checked against the
  data by a test). Right: the portrait plate, a figure caption, and the model
  card overlapping the plate's lower left. Between 720 and 900px the portrait
  moves on top (400px); at 720px and below the text comes first and the
  portrait follows at 240px, so the name is in the first screen on phones.
  The model card hides under 480px.
- **Portrait plate**: an arch-topped `band` panel exactly as wide as the
  cut-out (`public/portrait-560/960.webp`, 1010×1146, natural ratio,
  `width: 100%; height: auto`). The photo's straight left, right and bottom
  edges land on the plate's own edges and the caption rule, so no cut edge
  shows. Never set a fixed height on it.
- **Flagship**: 5/7 grid — category, huge serif name, serif pitch, facts as a
  spec table, "Read the case study" (ink) / product site; right, the product
  screenshot as Fig. 2. Below, the four steps of a call as a ruled pipeline.
- **AI projects**: 2 columns; WearCast spans both as the `feature` card.
- **More projects**: 4 → 2 (1100px) → 1 (600px) columns of `compact` cards.
- **Stack**: spec table, serif group name left, mono chips right.

## 5. Components

- **`Button`** — 4px radius. `primary` (accent), `secondary` (white, strong
  hairline, ink border on hover), `ink` (near-black). Hover lifts 1px.
- **`Tag`** — mono chip, 4px radius. Neutral, `$ai` accent-tinted, `$status`
  dashed with an accent dot.
- **`SectionMark`** (layout) — the numbered rule above each home section.
- **`SectionEyebrow`** — mono label with a hairline tick (case-study pages).
- **`PromptLine`** — `prompt › question` then the answer streaming in word by
  word, once. The unrevealed words are laid out transparent, so nothing
  reflows. Screen readers get the plain text; full text at once under reduced
  motion.
- **`ProjectCard`** — `feature` / `standard` / `compact`. Screenshot inset in a
  `band` frame with a dot grid, cropped top-left at 16:10, rising 6px on
  hover. Then mono index + category, serif title (stretched link over the
  card), pitch, the README **highlight** in mono behind an accent bar,
  optional status, tech tags (not on compact), Live / GitHub / Case study.
- **`ProjectCover`** — designed cover for a project without an English
  screenshot: name, mono tagline, motif tile on an accent wash with a dot grid.
- **`Signature`** — the handwritten logo; writes itself in once in the header.
  `public/favicon.svg` uses the "G" from the same font.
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

- Hero entrance: staggered `Reveal`s, the portrait rising into its plate, the
  signature writing itself, the prompt answer streaming after ~1.1s.
- `Reveal`: fade + rise, staggered 60–120ms. `useInView` keeps its two
  blank-page guards (reveal if already on screen at mount; unconditional
  reveal after 1.5s). Do not remove them.
- Card hover: 3px lift, soft shadow, title turns accent; screenshot rises
  6px inside its frame. Nav links draw a hairline underline.
- Everything above is disabled under `prefers-reduced-motion`.

## 9. Accessibility

- AA contrast for all text (see §2).
- Skip link, visible `:focus-visible` ring, sticky translucent header with
  `scroll-padding-top`.
- Every image has alt text; the duplicate screenshot link in a card is out of
  the tab order and hidden from screen readers. Designed covers are
  `role="img"` with a label.
- External links announce "(opens in a new tab)"; `<html lang="en">`.
