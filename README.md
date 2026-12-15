# GeneLab

**Gene Lee's portfolio and resume site — AI Engineer & Full-Stack Developer,
Melbourne.** A commercial flagship project, AI and full-stack personal
projects with case studies, and the resume.

**Live:** [gene-lab-kohl.vercel.app](https://gene-lab-kohl.vercel.app)
(moving to [genelee.dev](https://genelee.dev)), on Vercel.

## What it does

- **Home** (`/`) — hero, the flagship OnCallOps (team-built, commercial
  multi-tenant LangGraph AI voice agent), featured AI work (TKU BridgeHall,
  WearCast, CareerMate), also built (Tripfolio, TKU Arcade, TKU
  BridgeTable, LongTalk), stack, about and contact.
- **Case studies** (`/projects/:slug`) — problem, approach, hardest part and
  results for every project.
- **Resume** (`/resume`) — the full resume rendered from data, with a PDF
  download.

Project copy is quoted from each repository's README, and nothing on the site
is invented: see the "no invented facts" rule in [`CLAUDE.md`](./CLAUDE.md).

## Tech stack

Vite · React 19 · TypeScript · styled-components · react-router-dom · Vitest ·
ESLint · deployed on Vercel. No backend: all content lives in typed data files
under `src/data/` and `src/content/`. Details in
[`ARCHITECTURE.md`](./ARCHITECTURE.md).

## Highlights

- **Content separated from layout.** Projects, links,
  skills and resume live in `src/data/`; every project URL is in one file,
  `src/data/links.ts`.
- **Tested content.** Tests check links, screenshots, highlight figures,
  hero stats against the data, and that no CJK character slips into the site.
- **Design tokens only.** Colours, type and spacing come from
  `src/theme/theme.ts`, documented in [`DESIGN.md`](./DESIGN.md).

## Getting started

```bash
npm ci
npm run dev        # http://localhost:5173
npm run typecheck
npm run lint
npm test
npm run build
```

## Contact

- GitHub: [github.com/GeneCLee6](https://github.com/GeneCLee6)
- LinkedIn: [linkedin.com/in/gene-chun-lee](https://www.linkedin.com/in/gene-chun-lee/)

## Documentation

- [`PRD.md`](./PRD.md) — sections, content rules, "done" checklist
- [`CLAUDE.md`](./CLAUDE.md) — project status and rules for working in this repo
- [`RULES.md`](./RULES.md) — engineering conventions (KISS/DRY/SOLID as applied here)
- [`DESIGN.md`](./DESIGN.md) — visual design system
- [`ARCHITECTURE.md`](./ARCHITECTURE.md) — tech stack, folder structure

`RULES.md` is written in Chinese, the working language of the project.

---

Built spec-first with AI coding agents (Claude Code).
