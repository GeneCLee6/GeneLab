// Skills, grouped by the same domains that drive tag colour (see tech.ts) so
// the stack section doubles as the legend for every tag elsewhere on the site.
//
// Every entry is backed by shipped code — the AI group by OnCallOps and the
// Claude-powered projects, the cloud group by CareerMate's S3 uploads, the
// Workers apps and the CI pipelines in the sibling repos. Nothing aspirational: anything Gene is still learning stays
// off this list, where a reader would take it as working knowledge.

import type { TechCategory } from './tech'

export interface SkillGroup {
  category: TechCategory
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'ai',
    skills: [
      'LangGraph',
      'Anthropic Claude API',
      'RAG',
      'Tool use',
      'Structured outputs',
      'LLM guardrail design',
      'LLM evaluation',
    ],
  },
  {
    category: 'backend',
    skills: ['Python', 'FastAPI', 'Node.js', 'Express', 'REST APIs', 'PostgreSQL', 'MongoDB', 'SQLAlchemy'],
  },
  {
    category: 'frontend',
    skills: ['TypeScript', 'React', 'Next.js', 'styled-components', 'Ant Design', 'Chakra UI'],
  },
  {
    category: 'cloud',
    skills: ['AWS S3', 'Cloudflare Workers', 'Vercel', 'Docker', 'GitHub Actions', 'pytest', 'Playwright', 'Git'],
  },
]
