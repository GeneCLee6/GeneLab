// Which domain each technology belongs to. Round 7 keeps a single accent
// colour, so the domain no longer picks a tag colour; it does two things:
//   - AI / LLM technologies render as accent-tinted tags everywhere, so the
//     AI work stands out on a card at a glance;
//   - the stack section groups skills by domain.
//
// Add new technologies here when they appear in projects.ts, skills.ts or
// resume.ts — src/data/content.test.ts fails on an unregistered project tag.

export type TechCategory = 'ai' | 'backend' | 'frontend' | 'cloud'

const CATEGORY_BY_TECH: Record<string, TechCategory> = {}

function register(category: TechCategory, names: string[]) {
  for (const name of names) CATEGORY_BY_TECH[name.toLowerCase()] = category
}

register('ai', [
  'LangGraph',
  'OpenAI API',
  'Anthropic Claude API',
  'Agent runtimes',
  'LLM guardrail design',
  'Structured extraction',
  'RAG',
  'RAG pipelines',
  'Tool use',
  'Structured outputs',
  'LLM evaluation',
  'Vector search',
  'Model evaluation',
])

register('backend', [
  'Python',
  'FastAPI',
  'Node.js',
  'Express',
  'Nest.js',
  'REST APIs',
  'PostgreSQL',
  'MongoDB',
  'SQLAlchemy',
  'Alembic',
  'JWT',
  'Zod',
  'D1',
  'Durable Objects',
  'WebRTC',
])

register('frontend', [
  'React',
  'React.js',
  'TypeScript',
  'Next.js',
  'styled-components',
  'Styled-components',
  'Ant Design',
  'Chakra UI',
  'Radix UI',
  'Zustand',
  'Vite',
  'Vite PWA',
  'React-Router',
  'Lodash',
  'Less',
  'three.js',
  'PWA',
])

register('cloud', [
  'AWS S3',
  'Elastic Beanstalk',
  'Vercel',
  'Docker',
  'GitHub Actions',
  'Git',
  'pytest',
  'Playwright',
  'Postman',
  'Cloudflare Workers',
  'Vitest',
])

export function techCategory(name: string): TechCategory {
  return CATEGORY_BY_TECH[name.toLowerCase()] ?? 'cloud'
}

export function isRegisteredTech(name: string): boolean {
  return name.toLowerCase() in CATEGORY_BY_TECH
}

export function isAiTech(name: string): boolean {
  return techCategory(name) === 'ai'
}
