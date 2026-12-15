// All site copy outside the project data (src/data/projects.ts) and the
// resume (src/data/resume.ts). English only. Components import `site`
// rather than inlining strings, so wording is edited in one place.

export const site = {
  meta: {
    homeTitle: 'Gene Lee — AI Engineer & Full-Stack Developer, Melbourne',
    homeDescription:
      'Gene Lee is an AI Engineer and full-stack developer in Melbourne, building LLM agents, Claude-powered apps and real-time systems.',
    resumeTitle: 'Resume — Gene Lee',
    notFoundTitle: 'Page not found — Gene Lee',
    suffix: 'Gene Lee',
  },
  a11y: {
    skipToContent: 'Skip to content',
    opensInNewTab: '(opens in a new tab)',
    primaryNav: 'Primary',
  },
  nav: {
    home: 'Gene Lee — home',
    work: 'Work',
    about: 'About',
    resume: 'Resume',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  hero: {
    name: 'Gene Lee',
    role: 'AI Engineer · Melbourne',
    // Set in the serif: the one literary line on the page. `*word*` is italic.
    intro: 'I build AI products that behave *predictably* in production — LLM agents wrapped in hard guardrails, and Claude-powered apps with real evals.',
    now: 'Right now I’m a backend contributor on OnCallOps, a commercial multi-tenant AI voice agent, in a team of nine.',
    available: 'Open to AI Engineer roles in Melbourne',
    resume: 'Resume',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    email: 'Email',
    portraitAlt: 'Gene Lee, arms crossed, in a plaid shirt and glasses',
  },
  work: {
    featuredLabel: 'Featured AI work',
    featuredNote: 'The projects I talk about in interviews.',
    builtLabel: 'What I built',
    otherLabel: 'Also built',
    otherNote: 'Real-time and full-stack apps on Cloudflare Workers and Durable Objects.',
    live: 'Live',
    code: 'Code',
    privateCode: 'Private code',
    caseStudy: 'Case study',
    product: 'oncallops.com.au',
  },
  about: {
    label: 'About',
    paragraphs: [
      'I started in full-stack web development in Hobart — a customer ordering system with PayPal payments at My IT Studio, then front-end feature work at the University of Tasmania, both in React and Node.',
      'I then spent some time outside tech, in warehouse management and driving buses in Tasmania and Melbourne. I came back deliberately, into the part of the field I want to be in: getting language models to behave predictably inside real systems.',
      'That is what OnCallOps is. Making an AI agent safe to put in front of a paying customer turns out to be a backend correctness problem as much as a prompting one: holds that cannot double-book, confirmations that survive a retry, and hard guards on what the model may promise. In my own time I build complete products end to end — every project on this site is deployed.',
    ],
    skillsLabel: 'Skills',
    learning: 'Learning',
    groups: {
      ai: 'AI / LLM',
      backend: 'Backend',
      frontend: 'Frontend',
      cloud: 'Cloud & tooling',
    },
  },
  footer: {
    label: 'Contact',
    // Serif, like the hero intro. `*word*` is italic.
    line: 'Let’s build something *reliable*.',
    text: 'Open to AI Engineer and Full-Stack roles in Melbourne. Happy to talk about agent reliability, backend correctness, or anything on this site.',
    resumePdf: 'Resume (PDF)',
  },
  project: {
    backToWork: 'All projects',
    caseStudy: 'Case study',
    problem: 'The problem',
    approach: 'The approach',
    hardest: 'The hardest part',
    results: 'Results',
    techStack: 'Tech stack',
    visitLive: 'Visit live site',
    viewRepo: 'View on GitHub',
    next: 'Next project',
    keyFacts: 'Key facts',
  },
  resume: {
    title: 'Gene Lee',
    role: 'AI Engineer · Full-Stack Developer',
    downloadPdf: 'Download PDF',
    location: 'Location',
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    experience: 'Experience',
    skills: 'Skills',
    otherExperience: 'Other experience',
    education: 'Education',
    training: 'Training',
  },
  notFound: {
    title: 'Page not found',
    text: 'That page does not exist — it may have moved.',
    home: 'Back to home',
  },
} as const
