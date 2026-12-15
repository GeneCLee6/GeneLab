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

**Round 7** (December 2026) replaced the dark theme with a bright, clean,
light design and restructured the site for Gene's Junior AI Engineer job
search in Melbourne. See `DESIGN.md` for the system.

- **Home** (`/`) — hero (very large name, positioning, background-removed
  half-body portrait on an accent arch, View work / Resume / GitHub /
  LinkedIn, three stats), **flagship** OnCallOps on the one dark section
  (team, commercial; private code, public product site), **featured AI work**
  (TKU BridgeHall, WearCast, CareerMate — large alternating rows), **also
  built** (Tripfolio, TKU Arcade, TKU BridgeTable, LongTalk — small 4-up
  cards), stack, about + contact.
- **Case studies** (`/projects/:slug`) — problem, approach, hardest part,
  results, tech stack, for every project.
- **Resume** (`/resume`) — rendered from `src/data/resume.ts` (matching the PDF), with a PDF download.
- **English only** — no language switch, `<html lang="en">`. A test fails on
  any CJK character in `src/`, `index.html` or public text files, and every
  screenshot must show an English UI (otherwise use a designed cover).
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
- **Keep shipped work separate from learning.** The stack groups in
  `src/data/skills.ts` list only what Gene has built with; there is no
  "currently learning" row any more. Don't add an entry without confirming
  Gene has actually built with it.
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
- New sections should reuse the patterns in `DESIGN.md` §5 (`Section` /
  `SectionTitle` / `SectionEyebrow` from `components/layout/Section.tsx`, the
  `Tag` variants, `FeatureRow` / `AlsoCard`) rather than inventing new visual language.
- **Every UI string goes in `src/content/site.ts`**; project copy in
  `src/data/projects.ts`. Hero stats are checked against the data by a test.
- Watch the accent budget (`DESIGN.md` §2): roughly one accent element per
  viewport. Adding a new one usually means an existing one should give way.
- All content lives in `src/data/` (`projects.ts`, `links.ts`, `skills.ts`,
  `resume.ts`, `social.ts`) and `src/content/site.ts`. Edit there, never inline in JSX.
- `src/data/resume.ts` and `../Resume/Gene_Resume_2026_Draft.md` are two
  copies of the same facts. Change both together.
