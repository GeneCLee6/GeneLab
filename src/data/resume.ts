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
  'AI engineer with a full-stack background, a Master of IT and 2+ years of hands-on development experience, including commercial web applications and AI products. Skilled in taking large language model (LLM) features from idea to production, including RAG, AI agents, guardrails and evaluation, on a strong base of TypeScript, React and Node.js. Used to working in cross-functional Agile teams with code review, automated testing and CI/CD. Communicates clearly with clients and teammates, and takes care over quality.'

export const experience: ResumeRole[] = [
  {
    title: 'AI Engineer',
    org: 'DOVIK',
    meta: 'Melbourne (remote)',
    period: 'Aug 2026 – Present',
    bullets: [
      'Develop back-end features for an AI voice agent product in a cross-functional team of nine.',
      'Take the booking features (availability, slot holds, confirmation, rescheduling and cancellation) from written requirements to merged code, with tests and documentation, so the voice agent can offer callers real appointment times.',
      'Define the booking interface the call flow uses to check availability, hold a slot and confirm a booking, agreed with the teammates who own the call flow and audio.',
      'Ship every change through pull requests with peer code review and CI, keeping a shared codebase stable.',
      'Use AI coding agents every day to plan, write and test code, and check their output against the specification and the tests.',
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
      'Turned user cases and client needs into working screens, working closely with the back-end developers.',
      'Connected the front end to back-end REST APIs, and tested the endpoints with Postman.',
      'Built reusable components and page routing with React Router, and kept styles consistent with Less.',
      'Reported progress to the client and project manager every week, and tracked tasks on Trello.',
    ],
    stack: ['React', 'JavaScript', 'Ant Design', 'Lodash', 'Less', 'MongoDB', 'Docker', 'Postman'],
  },
  {
    title: 'Web Developer',
    org: 'My IT Studio',
    meta: 'Hobart, TAS',
    period: 'May 2022 – Apr 2023',
    bullets: [
      "Designed and built an online ordering system for a restaurant client from the client's requirements, with a Next.js front end and a NestJS back end, launched for the restaurant's customers to order online.",
      'Integrated PayPal so customers could pay online.',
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
      'Built the JobPin company website from business analyst requirements and UI designs, using React, TypeScript and static site generation.',
      'Connected pages to back-end APIs to support user interactions.',
      "Added features to JR Academy's existing learning and survey platforms, working with business analysts and DevOps engineers.",
      'Worked in two-week Scrum sprints with daily stand-ups, refinement and retrospectives, and demonstrated the work at the end of each sprint.',
      'Found problems in the existing website and proposed fixes to the team.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'styled-components', 'Ant Design', 'MongoDB', 'Jira', 'Bitbucket'],
  },
]

export const resumeProjects: ResumeProject[] = [
  {
    slug: 'oncallops',
    title: 'OnCallOps: AI voice agent for trade businesses (team project at DOVIK, in pilot)',
    bullets: [
      'Own the booking subsystem of an AI voice agent that answers phone calls for trade businesses, with 105 pull requests merged.',
      'Moved the call flow to LangGraph with saved state, so a call continues after a server restart without repeating a booking.',
      'Built guardrails around the LLM: eight ordered checks decide whether a booking is allowed, and any failure goes to a person instead of a false promise to the caller.',
      'Built booking logic in Python and PostgreSQL that prevents double bookings and releases expired holds, tested on a real database with four callers competing for three slots and with repeated requests.',
      'Kept each business\'s data separate with row-level security on 11 tables, and wrote 600+ automated tests that run in CI.',
    ],
  },
  {
    slug: 'bridgehall',
    title: 'TKU BridgeHall: handbook with RAG question answering (independent)',
    bullets: [
      'Built retrieval-augmented Q&A over about 300 handbook sections: keyword (BM25) retrieval, answers with a citation for each claim, and a clear "not found" when the handbook has no answer.',
      'Controlled cost with a per-member daily limit, a daily spending cap and a 24-hour answer cache; wrote an evaluation script for retrieval, citation and refusal accuracy.',
      'Built an AI import that turns Word and PDF files into structured, editable content for human review.',
    ],
  },
  {
    slug: 'careermate',
    title: 'CareerMate: AI career assistant (independent)',
    bullets: [
      'Built a chat assistant that has read the user\'s resume, with streamed replies and clean recovery when an AI call fails.',
      'Defended against prompt injection by giving uploaded resumes to the model as labelled data that carries no instructions, covered by tests; added daily AI usage limits for each account and the whole site.',
      'Designed an evaluation harness that tests the assistant on synthetic resumes with planted problems, using a second model as judge.',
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
