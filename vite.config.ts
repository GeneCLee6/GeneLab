import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import react from '@vitejs/plugin-react'
import { createServer, defineConfig, type Plugin } from 'vite'

const ORIGIN = 'https://genelee.dev'

interface RouteProject {
  slug: string
  name: string
  copy: { pitch: string }
}
interface RouteSite {
  meta: { resumeTitle: string; suffix: string }
  project: { caseStudy: string }
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// This is an SPA, so every route used to serve the home page's <head>.
// After the build, write a copy of index.html per route with that route's
// title, description, canonical URL and social tags, so search engines and
// link previews (LinkedIn, Slack) see the right page without running JS.
// Vercel serves these static files before the SPA rewrite.
function routeMeta(): Plugin {
  return {
    name: 'route-meta',
    apply: 'build',
    async closeBundle() {
      // Load the site's own content modules through Vite, so titles and
      // descriptions come from the same source as the pages.
      const server = await createServer({ configFile: false, appType: 'custom', server: { middlewareMode: true }, logLevel: 'silent' })
      const { projects } = (await server.ssrLoadModule('/src/data/projects.ts')) as { projects: RouteProject[] }
      const { site } = (await server.ssrLoadModule('/src/content/site.ts')) as { site: RouteSite }
      await server.close()
      const dist = join(process.cwd(), 'dist')
      const base = readFileSync(join(dist, 'index.html'), 'utf8')
      const routes = [
        {
          path: '/resume',
          title: site.meta.resumeTitle,
          description: `Resume of Gene Lee, AI Engineer and full-stack developer in Melbourne: LLM agents, Claude API, LangGraph, TypeScript, React and Node.js.`,
        },
        ...projects.map((p) => ({
          path: `/projects/${p.slug}`,
          title: `${p.name} — ${site.project.caseStudy} — ${site.meta.suffix}`,
          description: p.copy.pitch,
        })),
      ]
      for (const r of routes) {
        const url = `${ORIGIN}${r.path}`
        const t = esc(r.title)
        const d = esc(r.description)
        const html = base
          .replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`)
          .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${d}$2`)
          .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${t}$2`)
          .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${d}$2`)
          .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${t}$2`)
          .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${d}$2`)
        if (html === base) throw new Error(`route-meta: no tags replaced for ${r.path}`)
        const file = join(dist, r.path, 'index.html')
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, html)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-styled-components', { displayName: true, fileName: false }]],
      },
    }),
    routeMeta(),
  ],
})
