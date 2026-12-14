# GeneLab

**Gene Lee's portfolio and resume site — AI Engineer & Full-Stack Developer,
Melbourne.** A commercial flagship project, AI and full-stack personal
projects with case studies, and the resume, in English and Traditional
Chinese.

**Live:** [gene-lab-kohl.vercel.app](https://gene-lab-kohl.vercel.app)
(moving to [genelee.dev](https://genelee.dev)), on Vercel.

## What it does

- **Home** (`/`) — hero, the flagship OnCallOps (team-built, commercial
  multi-tenant LangGraph AI voice agent), AI projects (WearCast, TKU
  BridgeHall, CareerMate), more projects (Tripfolio, TKU Arcade, TKU
  BridgeTable, LongTalk), stack, about and contact.
- **Case studies** (`/projects/:slug`) — problem, approach, hardest part and
  results for every project.
- **Resume** (`/resume`) — the full resume rendered from data, with a PDF
  download.
- **English / 繁體中文** — follows the browser language on a first visit; the
  EN / 中 switch is remembered.

Project copy is quoted from each repository's README, and nothing on the site
is invented: see the "no invented facts" rule in [`CLAUDE.md`](./CLAUDE.md).

## Tech stack

Vite · React 19 · TypeScript · styled-components · react-router-dom · Vitest ·
ESLint · deployed on Vercel. No backend: all content lives in typed data files
under `src/data/` and `src/i18n/`. Details in
[`ARCHITECTURE.md`](./ARCHITECTURE.md).

## Highlights

- **Content separated from layout.** Projects (with both languages), links,
  skills and resume live in `src/data/`; every project URL is in one file,
  `src/data/links.ts`.
- **Typed, tested translations.** `zh.ts` is typed against the English
  dictionary, and tests fail on empty strings or mismatched lists.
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
