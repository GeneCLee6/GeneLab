import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { compareTrees } from '../i18n/compareTrees'
import { projectLinks } from './links'
import { projects } from './projects'
import { isRegisteredTech } from './tech'

describe('project content', () => {
  it('has complete, parallel English and Chinese copy for every project', () => {
    const problems = projects.flatMap((p) => compareTrees(p.copy.en, p.copy.zh, p.slug))
    expect(problems).toEqual([])
  })

  it('has exactly one flagship, listed first', () => {
    expect(projects.filter((p) => p.group === 'flagship').map((p) => p.slug)).toEqual(['oncallops'])
    expect(projects[0].group).toBe('flagship')
  })

  it('keeps the requested order of personal projects', () => {
    expect(projects.filter((p) => p.group !== 'flagship').map((p) => p.slug)).toEqual([
      'wearcast',
      'bridgehall',
      'careermate',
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
        // Confidential commercial codebase: never link it.
        expect(links.live).toBeNull()
        expect(links.repo).toBeNull()
      } else {
        expect(links.live, p.slug).toMatch(/^https:\/\//)
        expect(links.repo, p.slug).toMatch(/^https:\/\/github\.com\//)
      }
    }
    expect(Object.keys(projectLinks).sort()).toEqual(projects.map((p) => p.slug).sort())
  })

  it('gives every personal project one concrete highlight figure in both languages', () => {
    for (const p of projects.filter((x) => x.group !== 'flagship')) {
      expect(p.copy.en.highlight, p.slug).toMatch(/\d/)
      expect(p.copy.zh.highlight, p.slug).toMatch(/\d/)
    }
  })

  it('lists every project page in the sitemap', () => {
    const sitemap = readFileSync(resolve(__dirname, '../../public/sitemap.xml'), 'utf8')
    for (const p of projects) expect(sitemap, p.slug).toContain(`/projects/${p.slug}<`)
  })

  it('points every screenshot at a file that exists in public/', () => {
    for (const p of projects) {
      if (p.image) expect(existsSync(resolve(__dirname, '../../public', p.image.slice(1))), p.image).toBe(true)
    }
  })

  it('registers every technology tag in tech.ts', () => {
    const unregistered = projects.flatMap((p) => p.tech).filter((t) => !isRegisteredTech(t))
    expect(unregistered).toEqual([])
  })
})
