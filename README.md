# GeneLab

**Gene Lee's portfolio and resume site — featured AI and full-stack projects,
the tech stack behind them, and a downloadable resume.**

**Live:** [gene-lab-kohl.vercel.app](https://gene-lab-kohl.vercel.app), on
Vercel.

## What it does

- **Home** (`/`) — hero, featured projects (OnCallOps, CareerMate, WearCast)
  and other product work, a stack section grouped by domain, about and
  contact.
- **Resume** (`/resume`) — the full resume rendered from data, with a PDF
  download.

Project and skill copy is checked against the actual repositories before it
is published, and nothing on the site is invented: see the "no invented
facts" rule in [`CLAUDE.md`](./CLAUDE.md).

## Tech stack

Vite · React 19 · TypeScript · styled-components · react-router-dom ·
deployed on Vercel. No backend: all content lives in typed data files under
`src/data/`. Details in [`ARCHITECTURE.md`](./ARCHITECTURE.md).

## Highlights

- **Content separated from layout.** Projects, skills, resume and contact
  links live in `src/data/`, so updating the site never means editing JSX.
- **Colour that carries meaning.** Every technology tag is coloured by its
  domain (AI, backend, frontend, cloud), consistently across the stack
  section, project cards and resume, so the stack section doubles as the
  legend.
- **Design tokens only.** Colours, type and spacing come from
  `src/theme/theme.ts`, documented in [`DESIGN.md`](./DESIGN.md).

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check and production build
npm run preview    # serve the production build
```

## Testing and CI

There are no automated tests or CI yet: the site is mostly static markup.
`npm run build` runs the TypeScript compiler (`tsc -b`) before bundling, so
type errors fail the build.

## Status

Live, with real content. Projects without a public demo show an honest status
instead of a link.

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
