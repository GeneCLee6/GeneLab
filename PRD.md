# PRD.md — Product Requirements

## What this is

GeneLab is Gene's personal portfolio + resume website. Audience: recruiters,
potential collaborators, and anyone who lands on the GitHub profile and wants
more context. It has exactly one job: make Gene's software work and
background easy to scan in under a minute, and easy to go deeper on from
there (repos, resume download, contact).

This is **not** a blog, not a CMS, not a multi-user product. Single owner,
static content, no backend.

## Sections / pages

1. **Home** (`/`)
   - **Hero**: name, "AI Engineer & Full-Stack Developer", Melbourne, a short
     intro, round avatar, and View work / Resume / GitHub / LinkedIn.
   - **Flagship**: OnCallOps — the commercial, team-built multi-tenant
     LangGraph AI voice agent. Shown first and visually distinct ("Team
     project · Commercial"). No Live/GitHub (private); "Read the case study".
   - **Featured AI work**: TKU BridgeHall (RAG Q&A with citations, live for
     members), WearCast, CareerMate — large alternating rows (product shot,
     index number, value line, highlight metric, "What I built" bullets).
   - **Also built**: Tripfolio, TKU Arcade, TKU BridgeTable, LongTalk — small
     4-up cards with a thumbnail and text links (visibly secondary).
   - **Stack** (AI/LLM first, one tinted panel) and **About** (pull-quote
     lead, contact card).
2. **Case study** (`/projects/:slug`) for every project: problem, approach,
   hardest part, results, tech stack, next project.
3. **Resume** (`/resume`): summary, experience, skills, other experience,
   education, training, PDF download.

The site is English only (round 8 removed the Traditional Chinese version).

## Content rules

- **Never invent biographical facts.** Gene's real resume content has now been
  supplied and lives in `src/data/resume.ts` (mirroring
  `../Resume/Gene_Resume_2026_Draft.md`), but nothing beyond what he gave may
  be added — no new employers, dates, titles, or metrics. See `CLAUDE.md`.
- **Project descriptions are verified against the code**, not written from
  memory or embellished. A wrong technical claim here becomes a failed
  interview question.
- **No dead links or login walls.** URLs live in `src/data/links.ts`; `null`
  renders no button and `membersOnly` hides the Live button.
- **Skills section lists real tech** used across the three sibling projects
  (React, TypeScript, Vite, styled-components, Radix UI, Zustand, Vitest,
  Playwright, ESLint) since that's independently verifiable from the repos
  themselves, unlike work history.

## "Done" for round 7

- [x] Bright, clean light design (`DESIGN.md`).
- [x] Flagship + AI projects + more projects, each with a case-study page.
- [x] Round 8: bold redesign — large display type, cut-out portrait hero,
      dark flagship section, bento AI grid, English-only screenshots,
      English only with `?lang=en` on every live link.
- [x] All project URLs in `src/data/links.ts`; SEO and og tags point at
      https://genelee.dev.
- [x] Typecheck, lint, tests and build pass.
- [ ] Owner: point genelee.dev at the Vercel project (DNS, not done here).

## Explicitly out of scope (for now)

- A working contact form (mailto/placeholder link is enough for v1).
- Blog / writing section.
- Automatic sync of project cards from GitHub's API (cards are hand-authored;
  revisit only if the project list starts changing often).
- A dark theme (light is the only theme; see `DESIGN.md` §1).
