# CLAUDE.md

Guide for future Claude Code sessions working in this repo.

## Project in one line

**GeneLab** is Gene's personal portfolio + resume site (React + TypeScript +
Vite + styled-components). Single owner, static content, no backend.

**Read in this order before making changes:**

1. [`PRD.md`](./PRD.md) — what sections exist, content rules, "done" checklist.
2. [`RULES.md`](./RULES.md) — engineering conventions (KISS/DRY, and which
   parts of SOLID actually apply to a static site this size). Read before
   writing or restructuring any code.
3. [`DESIGN.md`](./DESIGN.md) — visual design system (colors, type, spacing,
   component patterns). Any UI change should match this or update it.
4. [`ARCHITECTURE.md`](./ARCHITECTURE.md) — tech stack, folder structure.

## Current status

**Round 10** (December 2026) replaced round 9's editorial look (Fraunces
serif display, prompt box, model card, arch portrait), which the owner
rejected. The new system came from studying ~14 well-regarded personal sites
(leerob, paco, emilkowal.ski, eugeneyan, brittanychiang, antfu, huyenchip…;
notes in `DESIGN.md` §0): one grid (200px rail + main column), Geist for
everything, Newsreader serif only for the hero intro and closing line, Geist
Mono only for stack lines and dates, ink + two greys + one indigo accent.

- **Home** (`/`) — hero (name, "AI Engineer · Melbourne", serif intro, one
  line on OnCallOps, Resume / GitHub / LinkedIn / email, framed cut-out
  portrait standing on the hero rule), **Featured AI work** (OnCallOps,
  TKU BridgeHall, WearCast, CareerMate — screenshot, one-line value
  statement, "What I built" bullets, stack, Live / Code / Case study),
  **Also built** (Tripfolio, TKU Arcade, TKU BridgeTable, LongTalk as a
  compact list), **About** + skills. Contact is the footer on every page.
- **Case studies** (`/projects/:slug`) — problem, approach, hardest part,
  results, tech stack, for every project.
- **Resume** (`/resume`) — rendered from `src/data/resume.ts` (matching the PDF), with a PDF download.
- **English only** — no language switch, `<html lang="en">`. A test fails on
  any CJK character in `src/`, `index.html` or public text files, and every
  screenshot must show an English UI (there is no designed-cover fallback
  any more: every project needs a real 16:10 English screenshot).
- **Links** — every project's live and repo URL is in `src/data/links.ts`
  (canonical `*.genelee.dev` subdomains; every live URL ends in `?lang=en`). Canonical site: https://genelee.dev.
- Currently deployed on Vercel at https://gene-lab-kohl.vercel.app.

## Hard rule: no invented facts

Still the rule that matters most here, but its scope changed in round 6.

**Gene's real resume content has now been supplied.** It lives in
`src/data/resume.ts` and mirrors `../Resume/Gene_Resume_2026_Draft.md`, the
source that also generates `public/Gene_Lee_Resume.pdf`. Those must stay in
sync: if a title, date or bullet changes in one, change it in the other in the
same pass.

What has not changed:

- **Never invent a fact you weren't given** — no new employers, dates, titles,
  metrics, or technologies. If something is needed and unknown, ask Gene
  rather than writing something plausible.
- **Verify a technology before claiming it.** Project and skill copy is checked
  against the actual repos, not written from memory. This has already caught
  real errors: CareerMate was nearly described as an AI project at a time
  when its backend had no LLM dependency (it has since gained a Claude-backed
  assistant and an eval harness — re-check the repo rather than trusting old
  copy), and the
  resume once claimed EC2 experience that turned out to be Elastic Beanstalk
  provisioning EC2 on Gene's behalf.
- **Keep shipped work separate from learning.** `learning` in
  `src/data/skills.ts` renders in its own labelled row. Don't promote an entry
  into the main stack groups without confirming Gene has actually built with it.
- **Never render a link that 404s or lands on a login wall.** A `null` URL in
  `src/data/links.ts` renders no button; `membersOnly: true` keeps the URL but
  hides the Live button (TKU BridgeHall).
- **OnCallOps is confidential.** Use only facts already in
  `src/data/resume.ts` — no metrics, clients or internals.
- **Card highlights are quoted, never computed or guessed.** Each personal
  project shows one figure; it must appear in that repo's README.

## Common commands

```bash
npm ci
npm run dev        # Vite dev server, http://localhost:5173
npm run typecheck  # tsc -b
npm run lint       # eslint, zero warnings
npm test           # vitest: project content, links, screenshots, English-only check
npm run build      # tsc -b + vite build
```

## Conventions worth following

- Design tokens only live in `src/theme/theme.ts` — don't hardcode hex
  colors or font stacks in components; pull from `theme`.
- New sections should reuse the primitives in `components/layout/Section.tsx`
  (`Section` + `Grid` with a `RailLabel` in the rail and `Main` content,
  `Prose`, `DefList`, `DashList`, `LinkRow`) and the text links in
  `components/ui/TextLink.tsx` — see `DESIGN.md` §3–5. Keep every element on
  one of the grid's two left edges, and every font size on the `theme.size`
  scale.
- **Every UI string goes in `src/content/site.ts`**; project copy in
  `src/data/projects.ts`. Featured order, one-liners and "What I built"
  bullets (`featured`, `oneLiner`, `built`) are checked by a test.
- The accent is for link hover, focus and the availability dot only
  (`DESIGN.md` §2). Don't add coloured tags, cards or buttons.
- All content lives in `src/data/` (`projects.ts`, `links.ts`, `skills.ts`,
  `resume.ts`, `social.ts`) and `src/content/site.ts`. Edit there, never inline in JSX.
- `src/data/resume.ts` and `../Resume/Gene_Resume_2026_Draft.md` are two
  copies of the same facts. Change both together.
