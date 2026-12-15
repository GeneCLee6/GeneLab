# DESIGN.md — Visual Design System

The spec for what is built. Round 10 replaced round 9's editorial look
(Fraunces serif display on warm paper, a typed "prompt ›" box, a model card,
an arch portrait frame), which the owner rejected: the fonts were disliked,
the layout read as mediocre and the text alignment was loose. Earlier rounds
are in the git history.

## 0. Research this is based on

Before redesigning, ~14 well-regarded personal sites were loaded in Chromium
at 1440×900 and their computed styles read (fonts, sizes, line-heights,
column widths, left edges): leerob.com, paco.me, emilkowal.ski, rauno.me,
brittanychiang.com, joshwcomeau.com, maggieappleton.com, simonwillison.net,
eugeneyan.com, lilianweng.github.io, huyenchip.com, karpathy.ai, antfu.me,
cassidoo.co. What the strongest ones share:

| Observation | Where | Applied here |
| --- | --- | --- |
| One column, one left edge; widths 600–740px | leerob (600px), paco (640), emil (644), antfu (656), eugeneyan (736) | One grid, two left edges (rail + main), main column ≤ 792px, prose ≤ 66ch |
| Body 16–18px, line-height 1.6–1.75 | all | 17px / 1.65 |
| One sans does the work; one serif voice at most | paco (Inter + Newsreader italic), eugeneyan (Literata intro + Atkinson sans) | Geist everywhere; Newsreader only for the intro and closing line |
| Headings are small; only the name is large | paco (16px name), emil (section labels 16px), brittanychiang (48px name only) | 13px section labels, 20px project names, 44px name |
| Work as rows: name + one-line value statement | emil, eugeneyan, leerob, paco | "Also built" is a hairline-divided list; featured projects lead with a one-liner |
| Metadata in a narrow left rail | brittanychiang (dates beside entries) | 200px rail: section labels, project index, period, team, one figure |
| Ink, two greys, colour only for links | emil, leerob, paco | Ink + two greys + one indigo for hover/focus |
| Imagery quiet and simply framed | leerob, huyenchip | Smaller portrait in a plain frame; screenshots in a 1px frame, no shadow |
| All-mono reads "developer" but tires the eye | cassidoo | Mono only for stack lines, dates and the project index |

## 1. Direction

**Quiet editorial, clearly an engineer.** Warm near-white paper, near-black
ink, one sans family, one serif sentence of voice. Structure comes from a
strict grid and thin rules, not from cards, colour or size. The AI flavour is
in the content — featured AI work first, "What I built" bullets about
guardrails, tool use, evals and cost guards — not in decoration.

### Deliberately avoided

- Cards, shadows, gradients, glows, tilted or masked images, coloured tags.
- Large section headings. The name is the only large type.
- More than one accent hue; accent fills on buttons (there are no buttons —
  only text links with an arrow).
- Gimmicky motion: no parallax, no cursor effects, no carousel, no typing
  animation.
- Chinese characters anywhere on the site, including inside screenshots.

## 2. Colour

All tokens live in `src/theme/theme.ts`. Never hardcode a hex in a component
(the translucent header mirrors `bg` at 88% alpha).

| Token | Value | Role |
| --- | --- | --- |
| `bg` | `#FBFAF7` | Warm near-white paper. |
| `surface` | `#FFFFFF` | Reserved for white surfaces. |
| `subtle` | `#F3F1EC` | Portrait frame, screenshot letterbox. |
| `border` / `borderStrong` | `#E8E4DB` / `#D3CEC2` | Hairlines / link underlines and the hero rule. |
| `text.1` | `#1A1915` | Ink: name, headings, links (16.6:1). |
| `text.2` | `#48453E` | Body (9.0:1). |
| `text.3` | `#6B675E` | Metadata, rail text (5.3:1). |
| `accent` | `#4338CA` | Link hover, focus ring, availability dot (8.2:1). |

## 3. Layout — one grid

- `Container`: max 1040px content + 48px side padding (32px ≤ 900px, 24px
  ≤ 640px).
- `Grid`: `200px rail | 48px gutter | main`. **Every element starts on one of
  two left edges**: the rail edge (signature, hero text, section labels,
  footer) or the main-column edge (everything a section contains).
- Below 860px the rail stacks above the main column; per-project rail
  metadata becomes one wrapped line.
- `Section`: 96px above (64px on phones), a hairline, 24px, then grid rows.
  The rail label and the first line of the main column share a baseline.
- Prose stops at 66ch; screenshots use the full main column.
- Hero: text on the rail edge, portrait (248px, natural 589×669) on the right
  edge, both standing on a `borderStrong` rule.

## 4. Typography

Self-hosted with @fontsource (all SIL Open Font License 1.1): **Geist
Variable**, **Geist Mono Variable**, **Newsreader Variable** (wght axis only,
regular + italic, ~60 kB per Latin file).

| Token | Size | Use |
| --- | --- | --- |
| `xxl` | 44px (38px phones), 600, −0.03em | The name; page titles |
| `xl` | 24px (21px phones), Newsreader, 1.4 | Hero intro, case-study lede, closing line |
| `lg` | 20px, 600 | Featured project names, resume role line |
| `md` | 17px / 1.65 | Body |
| `sm` | 15px / 1.6 | Bullets, link rows, list one-liners, skills |
| `xs` | 13px | Rail labels (500, ink), metadata (text.3) |
| mono | 12.5px | Stack lines, resume dates, project index |

No other sizes. Italics come from `*word*` in copy (`Emph`), serif only.

## 5. Components

- **Text links** (`components/ui/TextLink.tsx`): underlined (`borderStrong`,
  3px offset), followed by a 12px arrow — `ExtLink` ↗ (new tab, announced),
  `PageLink` →, `FileLink` ↓. `LinkRow` lays them out with 24px gaps.
- **Featured project** (Home): rail = mono index, category, period/team
  (OnCallOps) or one quoted figure; main = name (links to the case study),
  one-liner, framed screenshot, "What I built" + 2–3 dash bullets, mono stack
  line, `ProjectLinks` (Live / Code or "Private code" / Case study), note.
- **Also built**: hairline-divided rows — name + links on one line, one-liner
  beneath. No images.
- **DefList**: label / value rows divided by hairlines (skills, key facts).
- **DashList**: short-dash bullets (what Gene built, resume bullets).
- **ProjectMedia**: 16:10 screenshot, 1px `border`, 8px radius, no shadow.
- **Header**: 60px sticky, translucent; signature left; Work, About, Resume,
  Contact as plain text — fits a 320px phone, so there is no menu button.
- **Footer** (every page): "Contact" row — serif closing line, one sentence,
  email / LinkedIn / GitHub / Resume (PDF); then signature and ©.
- **Signature** (`components/ui/Signature.tsx`) and `public/favicon.svg` are
  unchanged.

## 6. Pages

- **Home**: hero → Featured AI work → Also built → About + Skills → footer.
- **Case study**: back link in the rail; category, title, serif lede, links,
  screenshot; then Key facts (OnCallOps), Problem, Approach, Hardest part,
  Results, Tech stack, Next project — each a `Section` with its label in the
  rail.
- **Resume**: the same grid; Experience entries with mono dates right-aligned,
  Skills as a `DefList`, Other experience / Education / Training as rows.

## 7. Content order

Featured AI work is in interview order and set by `featured: true` plus
array order in `src/data/projects.ts`: OnCallOps, TKU BridgeHall, WearCast,
CareerMate. Every project has a `oneLiner`; featured projects have 2–3
`built` bullets condensed from their own case-study copy (never new facts).
A test checks the order and the field counts.

## 8. Motion

- `Reveal`: 0.6s fade + 10px rise, only on the hero (staggered 80ms) and
  the case-study head. `useInView`
  keeps its two blank-page guards (reveal if already on screen at mount;
  unconditional reveal after 1.5s). Do not remove them.
- The signature writes itself once in the header.
- Hover only changes colour and nudges link arrows 1–2px.
- Everything above is disabled under `prefers-reduced-motion`.

## 9. Accessibility

- AA contrast for all text (see §2); visible `:focus-visible` ring in accent.
- Skip link; sticky header with `scroll-padding-top`.
- Every image has alt text; the portrait keeps its natural ratio.
- External links announce "(opens in a new tab)"; project links carry the
  project name for screen readers; `<html lang="en">`.
