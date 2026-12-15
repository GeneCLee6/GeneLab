import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { site } from '../content/site'
import { projectLinks } from './links'
import { projects } from './projects'
import { isRegisteredTech } from './tech'

describe('project content', () => {
  it('has exactly one flagship, listed first', () => {
    expect(projects.filter((p) => p.group === 'flagship').map((p) => p.slug)).toEqual(['oncallops'])
    expect(projects[0].group).toBe('flagship')
  })

  it('features the four interview projects, in order, then the rest', () => {
    expect(projects.filter((p) => p.featured).map((p) => p.slug)).toEqual([
      'oncallops',
      'bridgehall',
      'wearcast',
      'careermate',
    ])
    expect(projects.filter((p) => !p.featured).map((p) => p.slug)).toEqual([
      'tripfolio',
      'arcade',
      'bridgetable',
      'longtalk',
    ])
  })

  it('has a links entry for every project, and every personal project has a live site and a repo', () => {
    for (const p of projects) {
      const links = projectLinks[p.slug]
      expect(links, p.slug).toBeDefined()
      if (p.group === 'flagship') {
        // Confidential commercial codebase: never link the repo. The public
        // product site is fine.
        expect(links.live).toBe('https://oncallops.com.au/')
        expect(links.repo).toBeNull()
      } else {
        expect(links.live, p.slug).toMatch(/^https:\/\//)
        // Open every live app in English.
        expect(links.live, p.slug).toMatch(/\?lang=en$/)
        expect(links.repo, p.slug).toMatch(/^https:\/\/github\.com\//)
      }
    }
    expect(Object.keys(projectLinks).sort()).toEqual(projects.map((p) => p.slug).sort())
  })

  it('gives every personal project one concrete highlight figure', () => {
    for (const p of projects.filter((x) => x.group !== 'flagship')) {
      expect(p.copy.highlight, p.slug).toMatch(/\d/)
    }
  })

  it('gives every project a one-line value statement, and every featured project 2–3 built bullets', () => {
    for (const p of projects) {
      expect(p.copy.oneLiner.length, p.slug).toBeGreaterThan(20)
      expect(p.copy.oneLiner.length, p.slug).toBeLessThanOrEqual(170)
      if (p.featured) {
        expect(p.copy.built?.length, p.slug).toBeGreaterThanOrEqual(2)
        expect(p.copy.built?.length, p.slug).toBeLessThanOrEqual(3)
      } else {
        expect(p.copy.built, p.slug).toBeUndefined()
      }
    }
  })

  it('keeps the hero in step with the flagship facts', () => {
    expect(site.hero.now).toContain('OnCallOps')
    expect(site.hero.now).toContain('nine')
    const team = projects[0].copy.facts?.find((f) => f.label === 'Team')?.value
    expect(team).toMatch(/^9 /)
  })

  it('lists every project page in the sitemap', () => {
    const sitemap = readFileSync(resolve(__dirname, '../../public/sitemap.xml'), 'utf8')
    for (const p of projects) expect(sitemap, p.slug).toContain(`/projects/${p.slug}<`)
  })

  it('points every screenshot at a file that exists in public/', () => {
    for (const p of projects) {
      for (const w of [640, 1280]) {
        const file = resolve(__dirname, '../../public/projects', `${p.image}-${w}.webp`)
        expect(existsSync(file), file).toBe(true)
      }
    }
  })

  it('registers every technology tag in tech.ts', () => {
    const unregistered = projects.flatMap((p) => p.tech).filter((t) => !isRegisteredTech(t))
    expect(unregistered).toEqual([])
  })
})

// The site is English only: no CJK characters anywhere in the source or
// public text files (screenshots were checked separately when captured).
describe('english only', () => {
  const CJK = /[\u3000-\u30ff\u3400-\u9fff\uf900-\ufaff\uff00-\uffef]/
  const walk = (dir: string): string[] =>
    readdirSync(dir).flatMap((name) => {
      const full = join(dir, name)
      return statSync(full).isDirectory() ? walk(full) : [full]
    })

  it('has no CJK characters in src/, index.html or public text files', () => {
    const root = resolve(__dirname, '../..')
    const files = [
      ...walk(join(root, 'src')),
      join(root, 'index.html'),
      ...walk(join(root, 'public')).filter((f) => /\.(xml|txt|svg|json|webmanifest)$/.test(f)),
    ]
    const offenders = files.filter((f) => CJK.test(readFileSync(f, 'utf8')))
    expect(offenders).toEqual([])
  })
})
