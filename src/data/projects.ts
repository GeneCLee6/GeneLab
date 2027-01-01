// Project content (English).
//
// Every claim here is taken from a source, never written from memory (see
// CLAUDE.md "no invented facts"):
//   - OnCallOps: ONLY what is already in src/data/resume.ts (the resume
//     bullets, checked against Gene's commit history). It is a confidential
//     commercial codebase — no metrics, clients or internals beyond that.
//   - Personal projects: each repository's README and `gh repo view`
//     description (December 2026). Numbers (tests, commits, latency) are
//     quoted from those READMEs; re-check them there before changing.
//
// URLs are NOT here — they live in ./links.ts so they can move in one place.

export type ProjectSlug =
  | 'oncallops'
  | 'wearcast'
  | 'careermate'
  | 'bridgehall'
  | 'tripfolio'
  | 'arcade'
  | 'bridgetable'
  | 'longtalk'

/** flagship: the commercial team project, shown first and on its own. */
import type { Motif as CoverMotif } from '../components/ui/ProjectCover'

export type ProjectGroup = 'flagship' | 'ai' | 'fullstack'

export interface ProjectFact {
  label: string
  value: string
}

export interface ProjectCopy {
  /** Short label above the name, e.g. "AI weather assistant". */
  category: string
  /** One-line pitch for the card and the detail-page lede. */
  pitch: string
  /** Detail page: what problem it solves. */
  problem: string
  /** Detail page: how it is built. One entry per paragraph. */
  approach: string[]
  /** Detail page: the hardest engineering problem. One entry per paragraph. */
  hardest: string[]
  /** Detail page: outcomes, as bullets. Only figures quoted from the source. */
  results: string[]
  /** Alt text for the screenshot or cover. */
  imageAlt: string
  /**
   * Featured AI work only: 2–3 short "What I built" bullets for the home
   * page. Each one restates a fact already in `approach` / `hardest`.
   */
  built?: string[]
  /** One concrete figure for the card, quoted from the README. Never invented. */
  highlight?: string
  /** Optional in-progress badge on the card. */
  status?: string
  /** Optional caveat shown next to the Live button (e.g. members-only). */
  note?: string
  /** Optional key facts row (flagship only). */
  facts?: ProjectFact[]
}

export interface Project {
  slug: ProjectSlug
  name: string
  group: ProjectGroup
  tech: string[]
  /**
   * Screenshot base name: public/projects/<image>-640.webp and -1280.webp
   * (16:10, English UI only). Null renders a designed cover instead.
   */
  image: string | null
  /** Motif drawn on the designed cover (and the flagship panel). */
  motif: CoverMotif
  copy: ProjectCopy
}

export const projects: Project[] = [
  // ---------------------------------------------------------------------
  // Flagship — facts from src/data/resume.ts only.
  {
    slug: 'oncallops',
    name: 'OnCallOps',
    group: 'flagship',
    tech: ['Python', 'LangGraph', 'FastAPI', 'SQLAlchemy', 'Alembic', 'PostgreSQL', 'pytest'],
    image: 'oncallops',
    motif: 'voice',
    copy: {
      category: 'Team project · Commercial',
      pitch:
        'A multi-tenant AI voice-agent SaaS that answers overflow phone calls for trade businesses — taking the job, checking capacity and booking it without a human picking up.',
      problem:
        'When a trade business cannot pick up, the call still has to be answered and the job booked. An AI agent can do that, but only if it never promises what the business cannot deliver: a slot that is already taken, an address outside the service area, or a job it has no authority to book.',
      approach: [
        'The conversation runtime is a state machine driven by a deterministic rule pack: the LLM only reads what the caller said, and guardrails decide every booking. I built its LangGraph version, which runs behind a switch. I am a backend contributor in a cross-functional team of nine, working through PR review and CI.',
        'My part: the booking and capacity subsystem in Python; the safety/priority, service-area, address-validation, booking-authority and whitelist guards that constrain what the agent may promise a caller; DST-safe availability computation for the Sydney timezone with valid job-status transition rules; and the tenant-scoped Job/Booking data schema.',
      ],
      hardest: [
        'Concurrency. Two calls can ask for the same slot at the same moment, and requests get retried. Slot holds are atomic, booking confirmation is idempotent under concurrent requests, and an idempotent expiry sweep clears stale holds — because the failure mode here is double-booking a real tradesperson.',
        'It is backed by a concurrency and race-condition test suite rather than by hoping the timing works out.',
      ],
      results: [
        'Built the booking and capacity subsystem and the guard layer that constrains the AI agent.',
        'Covered by a concurrency / race-condition test suite.',
        'Delivered through PR review and CI in a team of nine.',
        'The product site is live at oncallops.com.au; the codebase is private, so there is no public repository.',
      ],
      imageAlt: 'The OnCallOps product site: “Sleep through the leaking tap. Wake up for the gas leak.”',
      facts: [
        { label: 'Role', value: 'AI & Full-Stack Engineer (backend)' },
        { label: 'Team', value: '9 people, cross-functional' },
        { label: 'Period', value: 'Aug 2026 — present' },
        { label: 'Setting', value: 'Team project · Melbourne (remote)' },
      ],
    },
  },

  // ---------------------------------------------------------------------
  // Featured AI work, in this order. Source: each repo's README (and, for
  // BridgeHall's Ask the handbook, PR #84 in that repo).
  {
    slug: 'bridgehall',
    name: 'TKU BridgeHall',
    group: 'ai',
    tech: ['Anthropic Claude API', 'React', 'TypeScript', 'Vite', 'Cloudflare Workers', 'Playwright'],
    image: 'bridgehall',
    motif: 'book',
    copy: {
      category: 'RAG Q&A with citations · Claude import',
      built: [
        'Ask the handbook: BM25 retrieves the six most relevant sections, Claude answers only from them, and citations are checked on the server.',
        'Cost guards: 10 questions per member a day, a site-wide daily budget, a max_tokens ceiling and an answer cache.',
        'Claude import of .doc, .docx and PDF through structured outputs, with a flat schema rebuilt into a tree.',
      ],
      highlight: 'Lighthouse accessibility ≥ 0.95, gated in CI',
      pitch:
        'A university bridge club’s bidding handbook with “Ask the handbook”: Claude answers members’ questions only from the sections it retrieves and cites every sentence — plus Claude import of Word and PDF files.',
      problem:
        'The Tamkang University Bridge Club kept its bidding system and conventions in dozens of Word files that were hard to find and often out of date.',
      approach: [
        'Each convention becomes a collapsible card with nested sections and bidding tables, deep links to every section, and fuzzy search (searching “2D” finds 2♦). Members with permission edit in a live-preview editor, and changes go through draft, review and publish with version history.',
        'Ask the handbook is retrieval-augmented: a serverless function checks the member, retrieves the six most relevant sections with BM25, and sends only those to Claude with a fixed grounded prompt. Citations are checked on the server — an answer without valid citations is shown as “not in the handbook” — and each citation opens the cited section.',
        'For import, a member uploads a document and Claude, using structured outputs, turns it into the site’s format as a draft that a person checks before publishing. Accounts, content and the import run on the sister project TKU BridgeTable, a Cloudflare Worker.',
      ],
      hardest: [
        'Conventions are trees of sections, but Claude’s structured outputs cannot describe a recursive JSON schema. The import schema is flat instead — each section points to its parent and list items carry a level — and the client rebuilds the tree. A round-trip test flattens every convention and rebuilds it, and the result must be identical.',
        'Keeping a members’ AI feature cheap and bounded: 10 questions per member per day, a site-wide daily budget, a max_tokens ceiling, a question-length cap, an answer cache keyed by question and content version, and no model call at all when nothing is retrieved.',
        'Legacy .doc files are parsed in the browser: the import page reads the OLE compound document, walks the piece table to recover the text, and keeps bold, tables and suit symbols.',
      ],
      results: [
        'Live on Vercel for signed-in club members; built in October and November 2026 (about 130 commits, most merged through pull requests), with Ask the handbook live since December.',
        'An evaluation script reports retrieval recall@6, MRR, citation accuracy, refusal correctness, tokens and cost — for RAG and for a full-context baseline.',
        'CI gates: home-page JavaScript under 150 kB gzip, a Lighthouse accessibility score of at least 0.95, and Playwright axe, keyboard and screenshot checks.',
        'The repository is public but the club’s content is not: the build fails if any convention text ends up in the bundle.',
      ],
      imageAlt: 'TKU BridgeHall’s Ask the handbook page: an AI that reads only the most relevant sections and cites every sentence',
      note: 'The handbook and Ask the handbook are for signed-in club members; the Live link opens the sign-in page.',
    },
  },
  {
    slug: 'wearcast',
    name: 'WearCast',
    group: 'ai',
    tech: ['Anthropic Claude API', 'React', 'TypeScript', 'Vite PWA', 'Zustand', 'Vitest'],
    image: 'wearcast',
    motif: 'weather',
    copy: {
      category: 'Grounded tool-use assistant',
      built: [
        'A Claude assistant that answers through tool calls — get_forecast and get_outfit_advice — against the same logic the UI renders.',
        '18 outfit rules covering temperature, rain, wind, humidity, day-to-night swing and UV.',
        'A public LLM endpoint with an origin check, per-IP rate limit, daily budget and max_tokens cap; the key stays on the server.',
      ],
      highlight: '18 outfit rules, shared by the UI and the AI',
      pitch:
        'Forecasts for your saved cities, outfit advice from the actual conditions, and a Claude assistant that only answers from data it has looked up.',
      problem:
        'A forecast gives you numbers; what you actually want to know is what to wear. And a chatbot that talks about the weather is worse than useless if it makes up a temperature.',
      approach: [
        'The assistant answers through tool calls — get_forecast and get_outfit_advice — against the same domain logic the interface renders, so it never states a temperature it has not fetched.',
        'Outfit advice comes from 18 rules covering temperature, rain, wind, humidity, day-to-night swing and UV. Weather providers (Open-Meteo by default, OpenWeatherMap, WeatherAPI.com) sit behind one interface and can be swapped without touching the domain or presentation layers. It is an installable PWA built with React, TypeScript, Vite and Zustand.',
      ],
      hardest: [
        'Putting an LLM on a public endpoint without risking a surprise bill. Requests pass an origin check, a per-IP rate limit, a daily request budget and a max_tokens cap, and the API key stays on the server behind a proxy — it never reaches the browser.',
      ],
      results: [
        'Live on Vercel.',
        'Unit tests cover the outfit rules, the weather-fetching flow (including caching and stale-data fallback) and city management.',
        'CI runs lint, build and tests on every push and pull request; a contrast script verifies every colour token against WCAG AA.',
      ],
      imageAlt: 'WearCast on desktop: Melbourne’s current conditions, a 24-hour temperature curve, a 7-day forecast, what to wear and the AI assistant panel',
    },
  },
  {
    slug: 'careermate',
    name: 'CareerMate',
    group: 'ai',
    tech: ['Anthropic Claude API', 'Node.js', 'Express', 'MongoDB', 'React', 'TypeScript', 'AWS S3'],
    image: 'careermate',
    motif: 'chat',
    copy: {
      category: 'AI interview & resume practice',
      built: [
        'Claude chat grounded in the user’s profile and uploaded resumes, streamed over server-sent events.',
        'An eval harness: synthetic resumes with planted problems, and a blind LLM judge that decides which ones each review found.',
        'Eval runs through the Message Batches API at half price, and stop before sending if the estimated cost is over budget.',
      ],
      highlight: 'Eval runs at 50% cost via the Message Batches API',
      pitch:
        'An AI career practice partner: chat with Claude about your resume, interviews and career plans, grounded in the resume you upload — with an eval harness that measures its resume reviews.',
      problem:
        'Career advice is only useful when it is about your resume, not resumes in general. And an AI resume reviewer is only worth shipping if you can measure whether it actually catches the problems.',
      approach: [
        'The server builds each Claude request from the user’s profile and the text of their uploaded resumes, so the assistant can quote the resume instead of asking for it. Every Claude call goes through one service module; replies stream over server-sent events.',
        'Resumes upload straight from the browser to S3 through presigned URLs. Resume text goes into the prompt fenced as an uploaded document that carries no instructions — a prompt-injection defence. React front end on Cloudflare Pages, Express 5 API on Render, MongoDB.',
      ],
      hardest: [
        'Measuring quality, not just shipping a prompt. Synthetic resumes are generated with known, planted problems and checked by a person; each candidate configuration reviews them, and a blind LLM judge with structured output decides which problems each review found.',
        'The next step is to check the judge itself against hand labels (agreement rate and Cohen’s kappa). Runs go through the Message Batches API at half price, can resume after a crash, and stop before sending anything if the estimated cost is over budget.',
      ],
      results: [
        'Live at careermate.pages.dev.',
        'A refusal arrives as HTTP 200, so the stop reason is checked before the reply is stored; a failed call rolls back the saved user message so no question is left unanswered.',
        'Streaming survives real proxies: heartbeats while the model thinks, and the upstream call is cancelled when the user leaves.',
      ],
      imageAlt: 'CareerMate AI landing page: “Your AI Career Practice Partner”',
      note: 'The free-tier API sleeps when idle; the first request can take about 50 seconds.',
    },
  },
  // ---------------------------------------------------------------------
  // Real-time and full-stack personal projects. Source: each repo's README.
  {
    slug: 'tripfolio',
    name: 'Tripfolio',
    group: 'fullstack',
    tech: ['React', 'TypeScript', 'Cloudflare Workers', 'Durable Objects', 'D1', 'PWA'],
    image: 'tripfolio',
    motif: 'route',
    copy: {
      category: 'Offline-first PWA · trip planner',
      highlight: 'About 1,000 automated tests',
      pitch:
        'An offline-first trip planner and shared wallet for a group of friends: plan together, log expenses in any currency, and let the app work out who owes whom.',
      problem:
        'On a group trip the plan lives in one app, the costs in a spreadsheet, and signal comes and goes. Everyone needs the same itinerary and a fair split, even offline.',
      approach: [
        'A React PWA on Cloudflare Workers. D1 is the single source of truth; every write goes through REST, and one Durable Object per trip broadcasts what changed over WebSockets so every device stays in sync. Friends join through an invite link, with no sign-up.',
        'Multi-currency expenses with automatic exchange rates, five split methods, balances and suggested settlements; a read-only share page where the server hides money and private details. Every UI string exists in English and Traditional Chinese.',
      ],
      hardest: [
        'Offline writes that replay in order. Writes go into an IndexedDB queue; something created offline gets a temporary ID so later edits can refer to it, and every queued change is rewritten with the server’s real ID before it is sent. Replay stops at the first rejected write.',
        'Money that always adds up: amounts are integers in minor units, each share is floored and the leftover cents are handed out one at a time, so the shares always sum exactly to the total; settlement needs at most n − 1 transfers.',
      ],
      results: [
        'All 71 planned tasks implemented and live.',
        'About 1,000 Vitest unit, component and Worker tests; CI checks translations, types, tests, build and gzip size budgets on every PR.',
        'Still to verify on real phones: PWA install in flight mode, offline maps and two-phone live editing.',
      ],
      imageAlt: 'A Tripfolio trip overview: Great Ocean Road road trip, countdown, checklists, budget and documents',
    },
  },
  {
    slug: 'arcade',
    name: 'TKU Arcade',
    group: 'fullstack',
    tech: ['React', 'TypeScript', 'three.js', 'Cloudflare Workers', 'Durable Objects', 'Playwright'],
    image: 'arcade',
    motif: 'games',
    copy: {
      category: 'Multiplayer party games',
      highlight: 'p95 relay latency 47 ms (6-player test)',
      pitch:
        'A browser game lobby with 16 multiplayer board and party games and a real-time 3D kart racer — no game servers, all on Cloudflare Workers and Durable Objects.',
      problem:
        'TKU stands for Tamkang University. A university bridge club’s circle of friends wanted to open one link, pick a nickname and play together on phones or laptops — with no sign-up and no game servers to manage.',
      approach: [
        'Each board game is a pure module (init, reduce, view, legal actions, result). A room Durable Object is the only place game state changes: it checks every action, cuts hidden information per seat and pushes patches to clients. The same rules code runs in the room, the replay viewer and the computer players.',
        'The kart racer uses three.js with a fixed-step simulation loop outside React. The whole UI is in English and Traditional Chinese.',
      ],
      hardest: [
        'An authoritative race without a physics server. Each client simulates its own kart and streams compact binary frames; the room relays them and judges checkpoints, laps, finishing order and every item hit, refusing frames that are too fast, off the map or out of order — so a modified client cannot award itself a lap.',
        'Actions are exactly-once across reconnects: every message carries a session id and sequence number, so a phone that drops and resends never plays the same card twice.',
      ],
      results: [
        'A 6-player load test relayed 17,482 frames with none dropped, at a p95 relay latency of 47 ms.',
        '5,600+ Vitest tests, 64 Playwright end-to-end specs and an automated playthrough of every board game.',
        'Live and in use; currently in a smoothness-first phase with new features frozen.',
      ],
      imageAlt: 'TKU Arcade’s “Play the computer” panel: a grid of board games and kart modes, each with a Play now button',
    },
  },
  {
    slug: 'bridgetable',
    name: 'TKU BridgeTable',
    group: 'fullstack',
    tech: ['React', 'TypeScript', 'Cloudflare Workers', 'Durable Objects', 'D1', 'Vitest'],
    image: 'bridgetable',
    motif: 'cards',
    copy: {
      category: 'Online bridge for clubs',
      highlight: '200-board robot eval gate in CI',
      pitch:
        'A real-time online bridge club: four-player tables, rules-based robot partners, board history and club events, on Cloudflare Workers and Durable Objects.',
      problem:
        'The Tamkang University Bridge Club wanted a members-only alternative to opening private tables on Bridge Base Online (BBO).',
      approach: [
        'Each club is one Durable Object and each table its own TableObject, so actions inside a table run in order and the game logic needs no locks. All rules are checked on the server, which builds a separate view for each viewer — robots get the same restricted view, so they cannot peek.',
        'The robot, TKB, fills empty seats and bids in one of four systems. A pure TypeScript bridge engine (dealing, auction, play, scoring) is shared by the server and the browser. The UI is available in six languages.',
      ],
      hardest: [
        'The first version kept the whole club in one Durable Object, which handles one thing at a time: every robot card queued behind every other table’s bids and chat. Tables moved into their own objects with their own alarm queues, and the club is only woken when something visible in the lobby changes.',
        'All of it runs inside the free plan’s 10 ms CPU budget, which shapes the design — for example, history pages are answered from a D1 replica instead of waking the club.',
      ],
      results: [
        'Live in production on the Cloudflare Workers free plan; built in October and November 2026, about 320 commits, almost all through pull requests.',
        'Robot changes are measured, not guessed: a PR that touches the robot plays a 200-board quick set against the base branch and fails if it is measurably worse.',
        'A preview Worker per PR, a staging environment, and production deploys only after CI passes.',
      ],
      imageAlt: 'TKU BridgeTable about page: “Online bridge for clubs” with its feature list',
      note: 'The live link is the public About page; playing needs an approved club account.',
    },
  },
  {
    slug: 'longtalk',
    name: 'LongTalk',
    group: 'fullstack',
    tech: ['React', 'TypeScript', 'WebRTC', 'Cloudflare Workers', 'Durable Objects', 'Playwright'],
    image: 'longtalk',
    motif: 'video',
    copy: {
      category: 'WebRTC · video meetings',
      highlight: 'No 40-minute cut-off',
      pitch:
        'A browser video meeting room with no time limit: send a link and friends join from a desktop or phone — no app, no sign-up and no 40-minute cut-off.',
      problem:
        'Free meeting tools cut you off at 40 minutes or ask everyone to install an app and make an account.',
      approach: [
        'Media goes through the Cloudflare Realtime SFU rather than a peer-to-peer mesh, so each person uploads one stream however big the room gets. A room Durable Object is the single source of truth for membership, roles and permissions; the frontend only renders buttons.',
        'The browser never holds SFU or TURN secrets: every SFU call goes through a Worker proxy that checks the member’s session and that pulled tracks belong to the same room. Screen sharing, whiteboard annotation, breakout rooms, polls and in-browser recording are built in.',
      ],
      hardest: [
        'Video that went missing in rooms of three or more. Logging every SFU call from 3–5 headless Chromes on production showed that a track was announced before its sender had sent any packets; pulling it stalled the subscriber for about 8 seconds and then failed.',
        'The transport now reports a track only once packets flow, with retries and backoff. A scripted fake SFU reproduces the race in unit tests, and an end-to-end test joins three browsers 3 seconds apart.',
      ],
      results: [
        'Planned milestones implemented, apart from features deliberately skipped to stay within free tiers.',
        'Every PR deploys its own Worker and runs a multi-browser interop test through the real SFU; Lighthouse accessibility must score at least 0.95.',
        'Rooms are capped at 25 people, but that size has not been load-tested; several media features still await testing on two real devices.',
      ],
      imageAlt: 'The LongTalk home page: “The meeting room that never cuts out”',
    },
  },
]

export const flagship = projects.find((p) => p.group === 'flagship')!
export const aiProjects = projects.filter((p) => p.group === 'ai')
export const fullstackProjects = projects.filter((p) => p.group === 'fullstack')

export function findProject(slug: string | undefined): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
