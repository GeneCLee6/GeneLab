import styled from 'styled-components'
import { Button } from '../ui/Button'
import { ExternalIcon, GitHubIcon } from '../ui/icons'
import { projectLinks } from '../../data/links'
import type { ProjectSlug } from '../../data/projects'
import { useI18n } from '../../i18n/useI18n'

// Live + GitHub buttons for a project, read from data/links.ts. A null URL
// renders nothing, so a private project simply has no buttons.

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
  const { t, lang } = useI18n()
  const links = projectLinks[slug]
  const live = links.membersOnly ? null : links.live
  if (!live && !links.repo) return null
  const newTab = <span className="visually-hidden"> {t.a11y.opensInNewTab}</span>

  return (
    <Row>
      {live && (
        <Button href={live} target="_blank" rel="noreferrer" $compact={compact}>
          {compact ? t.work.live : t.project.visitLive}
          <span className="visually-hidden">: {name}</span>
          {newTab}
          <ExternalIcon />
        </Button>
      )}
      {links.repo && (
        <Button href={links.repo} target="_blank" rel="noreferrer" $variant="secondary" $compact={compact}>
          <GitHubIcon size={15} />
          {compact ? t.work.github : t.project.viewRepo}
          <span className="visually-hidden">: {name}</span>
          {newTab}
        </Button>
      )}
      {showExtraRepos &&
        links.extraRepos?.map((r) => (
          <Button key={r.url} href={r.url} target="_blank" rel="noreferrer" $variant="secondary" $compact={compact}>
            <GitHubIcon size={15} />
            {r.label[lang]}
            {newTab}
          </Button>
        ))}
    </Row>
  )
}
