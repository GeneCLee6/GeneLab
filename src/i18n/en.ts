// English UI strings — the reference dictionary. `Dictionary` is derived
// from this object, so zh.ts fails to compile if it misses or adds a key,
// and src/i18n/dictionary.test.ts also checks for empty strings at runtime.
//
// Project copy lives with the projects (src/data/projects.ts), typed the
// same way; this file is for everything else on the page.

export const en = {
  meta: {
    homeTitle: 'Gene Lee — AI Engineer & Full-Stack Developer, Melbourne',
    homeDescription:
      'Gene Lee is an AI Engineer and full-stack developer in Melbourne, building LLM agents, Claude-powered apps and real-time systems.',
    resumeTitle: 'Resume — Gene Lee',
    notFoundTitle: 'Page not found — Gene Lee',
    caseStudySuffix: 'Gene Lee',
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
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
  },
  hero: {
    eyebrow: 'Melbourne, VIC · Open to AI Engineer roles',
    name: 'Gene Lee',
    role: 'AI Engineer & Full-Stack Developer',
    intro:
      'I build AI products that behave predictably in production — LLM agents wrapped in hard guardrails, Claude-powered apps with real evals, and real-time systems on Cloudflare. Right now I’m a backend contributor on OnCallOps, a commercial multi-tenant AI voice agent.',
    viewWork: 'View work',
    resume: 'Resume',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    avatarAlt: 'Portrait of Gene Lee',
  },
  flagship: {
    eyebrow: 'Flagship',
    title: 'Commercial AI, built in a team',
    contributionTitle: 'What I built',
    readCaseStudy: 'Read the case study',
    privateNote: 'Private codebase — no public demo or repository.',
    flowLabel: 'Where my work sits in a call',
    flow: [
      { title: 'Overflow call', text: 'A trade business’s overflow call is answered by the AI agent.' },
      { title: 'LangGraph runtime', text: 'The conversation runtime, with guardrails around every LLM decision.' },
      { title: 'Deterministic guards', text: 'Service area, address, booking authority, safety priority.' },
      { title: 'Booking & capacity', text: 'Atomic holds and idempotent confirmation — no double-booking.' },
    ],
  },
  work: {
    eyebrow: 'Selected work',
    title: 'Personal projects',
    intro:
      'Complete products I designed, built and shipped on my own, each with its source on GitHub.',
    aiGroup: 'AI-powered apps',
    aiGroupText: 'Claude in production: tool use, streaming, structured outputs and evals.',
    fullstackGroup: 'More projects',
    fullstackGroupText: 'Real-time, offline-first and WebRTC apps on Cloudflare Workers and Durable Objects.',
    live: 'Live',
    github: 'GitHub',
    details: 'Details',
  },
  stack: {
    eyebrow: 'Stack',
    title: 'What I work with',
    learning: 'Currently learning',
    groups: {
      ai: 'AI / LLM',
      backend: 'Backend',
      frontend: 'Frontend',
      cloud: 'Cloud & tooling',
    },
  },
  about: {
    eyebrow: 'About',
    title: 'Background',
    paragraphs: [
      'I started in full-stack web development in Hobart — a customer ordering system with PayPal payments at My IT Studio, then front-end feature work at the University of Tasmania, both in React and Node.',
      'I then spent some time outside tech, in warehouse management and driving buses in Tasmania and Melbourne. I came back deliberately, into the part of the field I want to be in: getting language models to behave predictably inside real systems.',
      'That is what OnCallOps is. Making an AI agent safe to put in front of a paying customer turns out to be a backend correctness problem as much as a prompting one: holds that cannot double-book, confirmations that survive a retry, and hard guards on what the model may promise. In my own time I build complete products end to end — every project above is deployed.',
    ],
    contactTitle: 'Get in touch',
    location: 'Location',
    email: 'Email',
    github: 'GitHub',
    linkedin: 'LinkedIn',
  },
  footer: {
    ctaTitle: 'Open to AI Engineer and Full-Stack roles in Melbourne.',
    ctaText: 'Happy to talk about agent reliability, backend correctness, or anything on this site.',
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
    languageNote: 'The resume is shown in English, matching the PDF.',
  },
  notFound: {
    title: 'Page not found',
    text: 'That page does not exist — it may have moved.',
    home: 'Back to home',
  },
}

export type Dictionary = typeof en
