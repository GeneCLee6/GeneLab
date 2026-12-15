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
    backToTop: 'Back to top',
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
    eyebrow: 'Open to AI Engineer roles · Melbourne',
    name: 'Gene Lee',
    role: 'AI Engineer & Full-Stack Developer',
    // `*word*` is set in italics (see components/ui/Emph.tsx).
    statement: 'AI Engineer & full-stack developer. I build AI products that behave *predictably* in production.',
    intro:
      'LLM agents wrapped in hard guardrails, Claude-powered apps with real evals, and real-time systems on Cloudflare. Right now I’m a backend contributor on OnCallOps, a commercial multi-tenant AI voice agent.',
    // The small typed "prompt → answer" line in the hero.
    prompt: {
      label: 'prompt',
      question: 'What does Gene work on right now?',
      answer: 'The booking and capacity subsystem of a commercial AI voice agent, and the guards that limit what the agent may promise a caller.',
    },
    viewWork: 'View work',
    resume: 'Resume',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    portraitAlt: 'Gene Lee, arms crossed, in a plaid shirt and glasses',
    portraitCaption: 'Fig. 1 — Gene Lee, Melbourne',
    // A "model card" beside the portrait. Facts only from src/data.
    card: {
      title: 'gene-lee / card',
      rows: [
        { label: 'role', value: 'AI & Full-Stack Engineer' },
        { label: 'now', value: 'OnCallOps · backend' },
        { label: 'stack', value: 'Python · LangGraph · Claude API · TS' },
        { label: 'base', value: 'Melbourne, AU' },
      ],
    },
    // Every figure here is countable from this site's own data.
    stats: [
      { value: '9', label: 'person team on a commercial AI product' },
      { value: '7', label: 'personal projects, all deployed' },
      { value: '3', label: 'apps built on the Claude API' },
    ],
  },
  flagship: {
    index: '01',
    label: 'Flagship',
    eyebrow: 'Team project · Commercial',
    figCaption: 'Fig. 2 — The OnCallOps product site',
    readCaseStudy: 'Read the case study',
    privateNote: 'Private codebase. The product site is public.',
    visitProduct: 'Visit oncallops.com.au',
    flowLabel: 'Where my work sits in a call',
    flow: [
      { title: 'Overflow call', text: 'A trade business’s overflow call is answered by the AI agent.' },
      { title: 'LangGraph runtime', text: 'The conversation runtime, with guardrails around every LLM decision.' },
      { title: 'Deterministic guards', text: 'Service area, address, booking authority, safety priority.' },
      { title: 'Booking & capacity', text: 'Atomic holds and idempotent confirmation — no double-booking.' },
    ],
  },
  work: {
    aiIndex: '02',
    aiEyebrow: 'Selected AI work',
    aiTitle: 'Claude, in *production*',
    aiIntro: 'Tool use, streaming, structured outputs and evals — in products I designed, built and shipped on my own.',
    moreIndex: '03',
    moreEyebrow: 'More projects',
    moreTitle: 'Real-time and *full-stack*',
    moreIntro: 'Multiplayer, offline-first and WebRTC apps on Cloudflare Workers and Durable Objects.',
    live: 'Live',
    github: 'GitHub',
    caseStudy: 'Case study',
  },
  stack: {
    index: '04',
    eyebrow: 'Stack',
    title: 'What I *work* with',
    learning: 'Currently learning',
    groups: {
      ai: 'AI / LLM',
      backend: 'Backend',
      frontend: 'Frontend',
      cloud: 'Cloud & tooling',
    },
  },
  about: {
    index: '05',
    eyebrow: 'About',
    title: 'From full-stack web to *reliable* AI systems',
    paragraphs: [
      'I started in full-stack web development in Hobart — a customer ordering system with PayPal payments at My IT Studio, then front-end feature work at the University of Tasmania, both in React and Node.',
      'I then spent some time outside tech, in warehouse management and driving buses in Tasmania and Melbourne. I came back deliberately, into the part of the field I want to be in: getting language models to behave predictably inside real systems.',
      'That is what OnCallOps is. Making an AI agent safe to put in front of a paying customer turns out to be a backend correctness problem as much as a prompting one: holds that cannot double-book, confirmations that survive a retry, and hard guards on what the model may promise. In my own time I build complete products end to end — every project on this site is deployed.',
    ],
    contactTitle: 'Get in touch',
    location: 'Location',
  },
  footer: {
    ctaTitle: 'Let’s build something *reliable*.',
    ctaEyebrow: 'Contact',
    ctaText: 'Open to AI Engineer and Full-Stack roles in Melbourne. Happy to talk about agent reliability, backend correctness, or anything on this site.',
    getInTouch: 'Get in touch',
    downloadResume: 'Download resume',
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
