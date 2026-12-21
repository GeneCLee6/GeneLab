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
  'AI engineer with a full-stack background, a Master of IT and around 2 years of hands-on development experience across commercial web applications and AI products. Skilled in taking large language model (LLM) features from idea to production, including RAG, AI agents, guardrails and evaluation, on a strong base of TypeScript, React and Node.js. Used to working in cross-functional Agile teams with code review, automated testing and CI/CD. Communicates clearly with clients and teammates, and takes care over quality.'

export const experience: ResumeRole[] = [
  {
    title: 'AI Engineer',
    org: 'OnCallOps',
    meta: 'DOVIK · Melbourne (remote) · team of nine',
    period: 'Aug 2026 – Present',
    bullets: [
      'Own the booking subsystem of an AI voice agent that answers phone calls for trade businesses, in a cross-functional team of nine; 105 pull requests merged.',
      'Moved the call flow to LangGraph with saved state, so a call continues after a server restart without repeating a booking.',
      'Built guardrails around the LLM: eight ordered checks decide whether a booking is allowed, and any failure goes to a person instead of a false promise to the caller.',
      'Built booking logic in Python and PostgreSQL that prevents double bookings, tested with four callers competing for three slots on a real database.',
      'Kept each business\'s data separate with row-level security on 11 tables, and wrote 600+ automated tests that run in CI.',
    ],
    stack: ['Python', 'LangGraph', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'pytest', 'GitHub Actions'],
  },
  {
    title: 'Frontend Developer',
    org: 'University of Tasmania',
    meta: 'Hobart, TAS',
    period: 'Jul 2022 – Apr 2023',
    bullets: [
      'Delivered React and Ant Design features to weekly client deadlines in an Agile team.',
      'Worked daily with front-end and back-end developers to turn user needs into working features.',
      'Reported progress to the client and project manager every week.',
    ],
    stack: ['React', 'Ant Design', 'Less', 'Lodash', 'MongoDB', 'Docker', 'Postman'],
  },
  {
    title: 'Web Developer',
    org: 'My IT Studio',
    meta: 'Hobart, TAS',
    period: 'May 2022 – Apr 2023',
    bullets: [
      'Built and maintained an online ordering system for a restaurant client, including PayPal payments.',
      'Debugged and improved websites from client requests across several projects.',
      'Improved search engine optimisation (SEO) for a Shopify store.',
    ],
    stack: ['Next.js', 'Nest.js', 'styled-components', 'Chakra UI', 'MongoDB', 'Vercel'],
  },
  {
    title: 'Full Stack Developer',
    org: 'JR Academy',
    meta: 'Remote',
    period: 'Feb 2022 – Apr 2022',
    bullets: [
      'Built the JobPin company website from business requirements and UI designs, with static page generation and back-end API integration.',
      'Built reusable React components and presented the work at the end of each two-week sprint.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'styled-components', 'MongoDB'],
  },
]

export const resumeProjects: ResumeProject[] = [
  {
    slug: 'bridgehall',
    title: 'TKU BridgeHall: handbook with RAG question answering',
    bullets: [
      'Built retrieval-augmented Q&A over about 300 handbook sections: keyword (BM25) retrieval, answers with a citation for each claim, and a clear "not found" when the handbook has no answer.',
      'Controlled cost with a per-member daily limit, a daily spending cap and a 24-hour answer cache; wrote an evaluation script for retrieval, citation and refusal accuracy.',
      'Built an AI import that turns Word and PDF files into structured, editable content for human review.',
    ],
  },
  {
    slug: 'careermate',
    title: 'CareerMate: AI career assistant',
    bullets: [
      'Built a chat assistant that has read the user\'s resume, with streamed replies and clean recovery when an AI call fails.',
      'Added a defence against prompt injection in uploaded files, and daily AI usage limits for each account and the whole site.',
      'Designed an evaluation harness that tests the assistant on synthetic resumes with planted problems, using a second model as judge.',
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
