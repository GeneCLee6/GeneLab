import styled from 'styled-components'
import { Button } from '../ui/Button'
import { ExternalIcon, GitHubIcon } from '../ui/icons'
import { projectLinks } from '../../data/links'
import type { ProjectSlug } from '../../data/projects'
import { site } from '../../content/site'

// Live + GitHub buttons, read from data/links.ts. A null URL renders
// nothing; `membersOnly` hides the Live button (no login walls).

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space[2]};
`

export function ProjectActions({
  slug,
  name,
  compact = false,
  showExtraRepos = false,
}: {
  slug: ProjectSlug
  name: string
  compact?: boolean
  showExtraRepos?: boolean
}) {
  const links = projectLinks[slug]
  const live = links.membersOnly ? null : links.live
  if (!live && !links.repo) return null
  const newTab = <span className="visually-hidden"> {site.a11y.opensInNewTab}</span>

  return (
    <Row>
      {live && (
        <Button href={live} target="_blank" rel="noreferrer" $compact={compact}>
          {compact ? site.work.live : site.project.visitLive}
          <span className="visually-hidden">: {name}</span>
          {newTab}
          <ExternalIcon />
        </Button>
      )}
      {links.repo && (
        <Button href={links.repo} target="_blank" rel="noreferrer" $variant="secondary" $compact={compact}>
          <GitHubIcon size={15} />
          {compact ? site.work.github : site.project.viewRepo}
          <span className="visually-hidden">: {name}</span>
          {newTab}
        </Button>
      )}
      {showExtraRepos &&
        links.extraRepos?.map((r) => (
          <Button key={r.url} href={r.url} target="_blank" rel="noreferrer" $variant="secondary" $compact={compact}>
            <GitHubIcon size={15} />
            {r.label}
            {newTab}
          </Button>
        ))}
    </Row>
  )
}
