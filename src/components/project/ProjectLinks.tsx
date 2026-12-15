import styled from 'styled-components'
import { LinkRow } from '../layout/Section'
import { ExtLink, PageLink } from '../ui/TextLink'
import { projectLinks } from '../../data/links'
import type { Project } from '../../data/projects'
import { site } from '../../content/site'

// Live ↗ · Code ↗ · Case study →, read from data/links.ts. A null URL
// renders nothing; `membersOnly` hides Live (never link a login wall).
// OnCallOps has no public repository: it says "Private code" instead.

const Private = styled.span`
  font-weight: 400;
  color: ${({ theme }) => theme.color.text[3]};
`

export function ProjectLinks({
  project,
  caseStudy = true,
  extraRepos = false,
  className,
}: {
  project: Project
  caseStudy?: boolean
  extraRepos?: boolean
  className?: string
}) {
  const links = projectLinks[project.slug]
  const live = links.membersOnly ? null : links.live
  const isFlagship = project.group === 'flagship'
  return (
    <LinkRow className={className}>
      {live && (
        <ExtLink href={live} label={project.name}>
          {isFlagship ? site.work.product : site.work.live}
        </ExtLink>
      )}
      {links.repo && (
        <ExtLink href={links.repo} label={project.name}>
          {site.work.code}
        </ExtLink>
      )}
      {extraRepos &&
        links.extraRepos?.map((r) => (
          <ExtLink key={r.url} href={r.url} label={project.name}>
            {r.label}
          </ExtLink>
        ))}
      {isFlagship && <Private>{site.work.privateCode}</Private>}
      {caseStudy && (
        <PageLink to={`/projects/${project.slug}`} label={project.name}>
          {site.work.caseStudy}
        </PageLink>
      )}
    </LinkRow>
  )
}
