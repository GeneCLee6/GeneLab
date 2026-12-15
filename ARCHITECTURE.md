# ARCHITECTURE.md — Tech Stack & Structure

## Stack

- **Vite + React + TypeScript** — same toolchain as the sibling projects
  (CoverCompass, MelCoverCompare, WearCast). No SSR/SSG framework: this is a
  small, mostly-static site, so a plain SPA build is enough and keeps the
  stack identical to the rest of Gene's projects.
- **styled-components** (+ `babel-plugin-styled-components` via
  `@vitejs/plugin-react`'s babel option) — same styling approach as
  CoverCompass/MelCoverCompare. Design tokens live in `src/theme/theme.ts`
  as a typed `DefaultTheme`, matching `DESIGN.md`.
- **react-router-dom** — four routes (`/`, `/projects/:slug`, `/resume`, 404); small enough that
  a heavier routing/data layer isn't justified.
- No backend, no database, no CMS. Content lives in source (project cards,
  resume sections) as plain TS data objects/components — see "Content" below.

- **ESLint** (typescript-eslint + react-hooks) and **Vitest**. The tests
  guard content rather than markup: every project needs a links entry (live
  URLs end in `?lang=en`), existing 640/1280 WebP screenshots, registered
  tech tags, a highlight figure and a sitemap entry; hero stats must match
  the data; no CJK characters anywhere in the site source.

## Folder structure

```
src/
  theme/              theme.ts (tokens), GlobalStyle.ts
  content/            site.ts — every UI string (English only)
  components/
    layout/           Layout (skip link, scroll handling), Header,
                       Footer, Section.tsx (the grid: Container, Grid,
                       Main, RailLabel, Prose, DefList, DashList, LinkRow…)
    project/          ProjectMedia (framed screenshot), ProjectLinks
                       (Live / Code / Case study text links)
    ui/               dumb primitives: TextLink (ExtLink, PageLink,
                       FileLink), Signature, Emph, Reveal, icons
  hooks/              useInView (reveal + blank-page guards), useDocumentMeta
  pages/              Home, ProjectDetail, Resume, NotFound
  data/
    projects.ts       all projects with their copy (no URLs)
    links.ts          every project's live / repo URL, in one place
    resume.ts         mirrors ../Resume/Gene_Resume_2026_Draft.md
    skills.ts, tech.ts, social.ts
public/
  portrait-560/960.webp (background-removed hero portrait), avatar-400.jpg,
  og-avatar-1024.jpg (social card), projects/<slug>-640/1280.webp
  (English-UI screenshots), favicon.svg, robots.txt, sitemap.xml, Gene_Lee_Resume.pdf
```

Why `pages/` even though there's no framework routing convention forcing it:
it mirrors what MelCoverCompare/WearCast do for top-level screens, and it's
the natural place to add a page later (case studies, etc.) without
restructuring.

`data/projects.ts` exists so the three project cards are edited in one place
(and easy to reorder/add to) rather than hardcoded inline in `Home.tsx`.

`data/social.ts` exists so the GitHub/LinkedIn/Resume links — which repeat in
both the header and the Contact section — are edited in exactly one place.
The GitHub username isn't final (Gene is considering renaming it from
`GeneCLee6`), so this is also what keeps that a one-line change instead of a
multi-file find-and-replace.

## Content vs. code

Resume content (name, roles, companies, dates, education) is **not** meant to
be hardcoded as literal strings scattered through `Resume.tsx`. Keep it as a
small typed data structure (mirroring `data/projects.ts`) so:
- placeholder vs. real content is one obvious edit, not a hunt through JSX
- `CLAUDE.md`'s "never invent biographical facts" rule stays enforceable —
  a reviewer (human or Claude) can check one file, not the whole page

## Deployment

Vercel (static SPA; `vercel.json` rewrites every path to `index.html` so
`/projects/:slug` and `/resume` load directly). Currently at
https://gene-lab-kohl.vercel.app; the canonical domain in `index.html` meta
tags, `robots.txt` and `sitemap.xml` is https://genelee.dev.

## What's scaffolded vs. pending

See `CLAUDE.md` "Current status" for the up-to-date list — don't duplicate it
here; that section is the single source of truth for what exists in the repo
right now.
