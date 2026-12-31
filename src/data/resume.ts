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
  'AI engineer with a full-stack background, a Master of IT and 2+ years of hands-on development experience, including commercial web applications and AI products. Skilled in taking large language model (LLM) features from idea to production, including RAG, AI agents, guardrails and evaluation, on a strong base of TypeScript, React and Node.js. Used to working in cross-functional teams, from Agile sprints to an AI-driven development lifecycle (AI-DLC), with code review, automated testing and CI/CD. Communicates clearly with clients and teammates, and takes care over quality.'

export const experience: ResumeRole[] = [
  {
    title: 'AI Engineer',
    org: 'DOVIK',
    meta: 'Melbourne (remote)',
    period: 'Aug 2026 – Present',
    bullets: [
      'Develop the booking subsystem of OnCallOps, the company\'s AI voice agent for trade businesses, in a cross-functional team of nine; the product is in an invite-only pilot. See Projects for implementation details.',
      'Delivered the booking features the call flow depends on, from written requirements to merged code: availability, slot holds, confirmation, rescheduling, cancellation, and a hand-off to human review when a check fails.',
      'Write the acceptance criteria for my features, build them with AI coding agents in small pull requests under an AI-driven development lifecycle (AI-DLC), and review the agents\' output against the tests before it merges.',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'LangGraph', 'pytest', 'GitHub Actions'],
  },
  {
    title: 'Frontend Developer',
    org: 'University of Tasmania',
    meta: 'Hobart, TAS',
    period: 'Jul 2022 – Apr 2023',
    bullets: [
      'Built React and Ant Design screens for a client project in an Agile team, delivering new features to the client every week.',
      'Built a desktop-style file manager with a folder tree, copy and paste, and drag-to-select.',
      'Connected the front end to back-end REST APIs, and tested the endpoints with Postman.',
      'Built reusable components and page routing with React Router, and kept styles consistent with Less.',
    ],
    stack: ['React', 'JavaScript', 'Ant Design', 'Lodash', 'Less', 'MongoDB', 'Docker', 'Postman', 'Trello'],
  },
  {
    title: 'Web Developer',
    org: 'My IT Studio',
    meta: 'Hobart, TAS',
    period: 'May 2022 – Apr 2023',
    bullets: [
      "Designed and built an online ordering system for a restaurant client from the client's requirements, with a Next.js front end and a NestJS back end, used by the restaurant's customers to order and pay online through PayPal.",
      'Maintained the system after launch, fixing bugs and shipping changes from client requests, deployed on Vercel.',
      'Worked directly with clients to clarify requirements and explain technical options in plain language.',
      "Improved search engine optimisation (SEO) for a client's Shopify store.",
    ],
    stack: ['Next.js', 'NestJS', 'styled-components', 'Chakra UI', 'Ant Design', 'MongoDB', 'Vercel'],
  },
  {
    title: 'Full Stack Developer',
    org: 'JR Academy',
    meta: 'Remote',
    period: 'Feb 2022 – Apr 2022',
    bullets: [
      'Built two pages of the JobPin company website from business analyst requirements and UI designs, using React, TypeScript and static site generation, and connected them to the back-end API and database.',
      "Added features to JR Academy's existing learning and survey platforms, working with business analysts and DevOps engineers.",
      'Worked in two-week Scrum sprints and demonstrated the work at the end of each sprint.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'styled-components', 'Ant Design', 'MongoDB', 'Jira', 'Bitbucket'],
  },
]

export const resumeProjects: ResumeProject[] = [
  {
    slug: 'oncallops',
    title: 'OnCallOps: AI voice agent for trade businesses (my work at DOVIK, invite-only pilot)',
    bullets: [
      'Owner of the booking subsystem, with over 100 pull requests merged; it gives the voice agent real, bookable times to offer callers.',
      'Moved the call flow to LangGraph with saved checkpoints: after a server restart the call resumes, reconnects the dropped audio stream and never repeats a booking.',
      'Built guardrails around the LLM: eight ordered checks decide whether a booking is allowed, and any failure goes to a person instead of a false promise to the caller.',
      'Built availability, slot holds, confirmation, rescheduling and cancellation in Python and PostgreSQL, with idempotency keys so a lost and retried confirmation never books twice.',
      'Secured rescheduling and cancellation with hashed, rate-limited one-time codes, and kept each business\'s data separate with row-level security on 11 tables.',
      'Wrote 600+ automated tests that run in CI, covering four callers competing for three slots on a real database, expired holds, lost answers, Sydney daylight-saving boundaries and replayed multi-turn calls.',
    ],
  },
  {
    slug: 'bridgehall',
    title: 'TKU BridgeHall: handbook with RAG question answering (independent)',
    bullets: [
      'Built retrieval-augmented Q&A over about 300 handbook sections: BM25 keyword retrieval suited to exact bidding terms, a citation for each claim, and a clear "not found" when there is no answer.',
      'Controlled cost with a per-member daily limit, a daily spending cap and a 24-hour answer cache; wrote an evaluation script for retrieval, citation and refusal accuracy.',
      'Built an AI import that turns Word and PDF files into structured, editable content for human review.',
    ],
  },
  {
    slug: 'careermate',
    title: 'CareerMate: AI career assistant (independent)',
    bullets: [
      "Built a chat assistant that has read the user's resume, with streamed replies and clean recovery when an AI call fails.",
      'Defended against prompt injection by passing uploaded resumes as labelled data with no instructions, tested with a resume that says "ignore your instructions"; added daily AI usage limits.',
      'Designed an evaluation harness: 13 synthetic resumes with planted problems, judged by a second model on problems found, unsupported claims and specificity.',
    ],
  },
]

// One line each, no bullets: an honest record of these years, without
// competing with the engineering work.
export const otherExperience = [
  { role: 'Bus Driver', org: 'Ventura Bus Lines, Melbourne', period: 'Sep 2025 – Jun 2026' },
  { role: 'Career break', org: 'Overseas trip to visit family and friends, then move to Melbourne', period: 'May 2025 – Aug 2025' },
  { role: 'Bus Driver', org: 'Metro Tasmania, Launceston', period: 'Jun 2024 – Apr 2025' },
  { role: 'Job search and training', org: 'Moved to Launceston; completed MR bus licence training', period: 'Mar 2024 – May 2024' },
  { role: 'Warehouse Manager', org: 'Nierinna Produce, Hobart', period: 'May 2023 – Feb 2024' },
]

export const education = [
  { title: 'Master of Information Technology and Systems', org: 'University of Tasmania', period: '2019 – 2021' },
  { title: 'Bachelor of Mathematics', org: 'Tamkang University', period: '2011 – 2016' },
]

export const training = [
  { title: 'AI Engineering program', org: 'JR Academy, remote', period: 'May 2026 – Present' },
  { title: 'Full Stack Developer program', org: 'JR Academy, remote', period: 'Sep 2021 – Jan 2022' },
  { title: 'ACS Professional Year (ICT)', org: 'QIBA, Hobart', period: 'Aug 2021 – Aug 2022' },
]
