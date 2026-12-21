// Resume content for the /resume page. It mirrors public/Gene_Lee_Resume.pdf
// word for word. Both come from Gene's local resume folder (Resume/2026-12/
// build.py, the AI Engineer version, without phone number or suburb): if a
// date, title or bullet changes there, change it here in the same pass.
//
// Everything below is checked against Gene's earlier resumes, his LinkedIn
// profile, and the repositories themselves. Nothing here is inferred.

export interface ResumeRole {
  title: string
  org: string
  meta: string
  period: string
  bullets: string[]
  /** Technologies for this role, rendered as domain-coloured tags. */
  stack?: string[]
}

export interface ResumeProject {
  /** Matches the slug in projects.ts, for the case study link. */
  slug: string
  title: string
  bullets: string[]
}

export const summary =
  'AI engineer with about two years of hands-on development experience (commercial web work in 2022–23, AI products in 2026) and a Master of IT. I own the booking subsystem of a multi-tenant AI voice agent in a team of nine: 105 merged pull requests and 600+ automated tests. I have also designed and shipped seven live products of my own, three of them centred on Claude, covering RAG, tool use, guardrails, evaluation and cost limits. I work with AI coding agents every day, under my own specifications, code review and tests.'

export const experience: ResumeRole[] = [
  {
    title: 'AI Engineer',
    org: 'OnCallOps',
    meta: 'DOVIK · Melbourne (remote) · team of nine',
    period: 'Aug 2026 – Present',
    bullets: [
      'Own the jobs and booking subsystem of a multi-tenant AI voice agent that answers overflow and after-hours calls for trade businesses; 105 pull requests merged in a team of nine.',
      'Moved the call decision flow onto a compiled LangGraph graph with database checkpoints, so a call can resume after a restart without repeating a booking.',
      'Implemented an ordered chain of deterministic guards (whitelist, authority, address, service area, safety priority, capacity) around the LLM; a failed check goes to human review instead of a false promise to the caller.',
      'Built atomic slot holds and idempotent booking confirmation in PostgreSQL, proven by race tests in which 4 callers compete for 3 slots on a real database.',
      'Enabled row-level security on 11 booking tables for tenant isolation, and added hashed, rate-limited OTP challenges.',
      'Wrote 600+ automated tests; all work ships through code review and CI.',
    ],
    stack: ['Python', 'LangGraph', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'pytest', 'GitHub Actions'],
  },
  {
    title: 'Frontend Developer',
    org: 'University of Tasmania',
    meta: 'Freelance · Hobart, TAS',
    period: 'Jul 2022 – Apr 2023',
    bullets: [
      'Built React and Ant Design features for a client project, working to weekly deliverables.',
      'Joined daily syncs with front-end and back-end developers to work through use cases, and weekly progress meetings with the client and project manager.',
    ],
    stack: ['React', 'Ant Design', 'Less', 'Lodash', 'MongoDB', 'Docker', 'Postman'],
  },
  {
    title: 'Web Developer',
    org: 'My IT Studio',
    meta: 'Internship, then subcontractor · Hobart, TAS',
    period: 'May 2022 – Apr 2023',
    bullets: [
      'Built and maintained an online ordering system for a restaurant client, including PayPal payments and bug fixes.',
      'Improved SEO on a Shopify storefront; kept on as a subcontractor after the three-month internship.',
    ],
    stack: ['Next.js', 'Nest.js', 'styled-components', 'Chakra UI', 'MongoDB', 'Vercel'],
  },
  {
    title: 'Full Stack Developer',
    org: 'JR Academy',
    meta: 'Internship · Remote',
    period: 'Feb 2022 – Apr 2022',
    bullets: [
      'Built the JobPin company website from business requirements and UI designs, with server-generated static pages and back-end API integration.',
      'Worked in two-week sprints with business analysts and DevOps, demonstrating the work at the end of each sprint.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'styled-components', 'MongoDB'],
  },
]

export const resumeProjects: ResumeProject[] = [
  {
    slug: 'bridgehall',
    title: 'TKU BridgeHall: handbook with RAG question answering',
    bullets: [
      'Built retrieval-augmented Q&A over about 300 handbook sections: BM25 retrieval, Claude Haiku answers with a citation for each claim, and an explicit "not found" when the source has no answer.',
      'Controlled cost with a per-member daily limit, a daily spending cap and a 24-hour answer cache; wrote an evaluation script for recall@k, MRR, citation and refusal accuracy.',
      'Built an AI import that turns Word and PDF files into structured, editable content for human review.',
    ],
  },
  {
    slug: 'careermate',
    title: 'CareerMate: AI career assistant',
    bullets: [
      'Built resume-grounded chat on the Claude API with replies streamed over server-sent events, refusal handling, and rollback so a failed call never leaves a question without an answer.',
      'Fenced uploaded resume text as untrusted data to defend against prompt injection, and capped daily AI use per account and site-wide with atomic counters.',
      'Designed an evaluation harness: synthetic resumes with planted problems and a blind LLM judge, run through the Message Batches API with a budget check.',
    ],
  },
  {
    slug: 'wearcast',
    title: 'WearCast: weather assistant with tool use',
    bullets: [
      'Built a Claude assistant that answers weather questions through typed tool calls, sharing one set of outfit rules with the interface so both give the same advice.',
      'Protected the public endpoint with an origin check, a per-IP rate limit and a daily request budget.',
    ],
  },
  {
    slug: 'tripfolio',
    title: 'Tripfolio: offline-first trip planner and shared wallet',
    bullets: [
      'Built live itinerary sync over WebSockets with one Durable Object per trip and field-level merging, so two people editing the same item do not overwrite each other.',
      'Built an offline write queue in IndexedDB that replays edits in order, and exact multi-currency expense splitting in integer cents.',
      'Set up a preview deployment for every pull request, with about 1,000 unit tests plus Playwright end-to-end tests.',
    ],
  },
]

// One line each, no bullets: an honest record of these years, without
// competing with the engineering work.
export const otherExperience = [
  { role: 'Bus Driver', org: 'Ventura Bus Lines, Melbourne', period: 'Sep 2025 – Jun 2026' },
  { role: 'Bus Driver', org: 'Metro Tasmania, Launceston', period: 'Jun 2024 – Apr 2025' },
  { role: 'Warehouse Manager', org: 'Nierinna Produce, Hobart', period: 'May 2023 – Feb 2024' },
]

export const education = [
  { title: 'Master of Information Technology and Systems', org: 'University of Tasmania', period: '2019 – 2021' },
  { title: 'Bachelor of Mathematics', org: 'Tamkang University, Taiwan', period: '2011 – 2016' },
]

export const training = [
  { title: 'AI Engineering program', org: 'JR Academy, remote', period: 'May 2026 – Present' },
  { title: 'Full Stack Developer program', org: 'JR Academy, remote', period: 'Sep 2021 – Jan 2022' },
  { title: 'ACS Professional Year (ICT)', org: 'QIBA, Hobart', period: 'Aug 2021 – Aug 2022' },
]
