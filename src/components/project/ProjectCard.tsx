import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { Tag } from '../ui/Tag'
import { ArrowIcon } from '../ui/icons'
import { ProjectMedia } from './ProjectMedia'
import { ProjectActions } from './ProjectActions'
import { TechTags } from './TechTags'
import type { Project } from '../../data/projects'
import { useI18n } from '../../i18n/useI18n'

const Card = styled.article`
  display: flex;
  flex-direction: column;
  height: 100%;
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  overflow: hidden;
  transition: box-shadow 0.22s ease, border-color 0.22s ease;

  &:hover {
    box-shadow: ${({ theme }) => theme.shadow.lg};
    border-color: ${({ theme }) => theme.color.borderStrong};
  }
`

const Media = styled(Link)`
  display: block;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: ${({ theme }) => theme.color.subtle};
  border-bottom: 1px solid ${({ theme }) => theme.color.border};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top left;
    transition: transform 0.4s ease;
  }

  ${Card}:hover & img {
    transform: scale(1.02);
  }

  @media (prefers-reduced-motion: reduce) {
    ${Card}:hover & img {
      transform: none;
    }
  }
`

const Body = styled.div<{ $compact: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme, $compact }) => ($compact ? theme.space[2] : theme.space[3])};
  flex: 1;
  padding: ${({ theme, $compact }) => ($compact ? theme.space[4] : theme.space[5])};
`

// The one concrete figure per card, quoted from the project's README.
const Highlight = styled.p`
  display: flex;
  align-items: baseline;
  gap: ${({ theme }) => theme.space[2]};
  margin: 0;
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.45;
  color: ${({ theme }) => theme.color.text[1]};

  &::before {
    content: '';
    flex-shrink: 0;
    width: 6px;
    height: 6px;
    border-radius: 2px;
    background: ${({ theme }) => theme.color.accent};
    transform: translateY(-1px);
  }
`

const Category = styled.p`
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.color.text[3]};
`

const Title = styled.h3<{ $compact: boolean }>`
  margin: 0;
  font-size: ${({ $compact }) => ($compact ? '17.5px' : '20px')};
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.3;

  a {
    color: ${({ theme }) => theme.color.text[1]};
  }

  a:hover {
    color: ${({ theme }) => theme.color.accent};
  }
`

const Pitch = styled.p<{ $compact: boolean }>`
  margin: 0;
  font-size: ${({ $compact }) => ($compact ? '14px' : '15px')};
  line-height: 1.6;
  color: ${({ theme }) => theme.color.text[2]};
  text-wrap: pretty;

  /* Compact cards keep a row of four even: the full pitch is on the detail page. */
  ${({ $compact }) =>
    $compact &&
    `
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  `}
`

const Footer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[4]};
  margin-top: auto;
  padding-top: ${({ theme }) => theme.space[2]};
`

const ActionRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space[3]};
  padding-top: ${({ theme }) => theme.space[4]};
  border-top: 1px solid ${({ theme }) => theme.color.border};
`

const DetailsLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14.5px;
  font-weight: 600;

  svg {
    transition: transform 0.18s ease;
  }

  &:hover svg {
    transform: translateX(3px);
  }
`

export function ProjectCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  const { t, lang } = useI18n()
  const copy = project.copy[lang]
  const href = `/projects/${project.slug}`

  return (
    <Card>
      {/* Decorative duplicate of the title link: hidden from the tab order and
          from screen readers so each card has one link to its detail page. */}
      <Media to={href} tabIndex={-1} aria-hidden="true">
        <ProjectMedia project={project} />
      </Media>
      <Body $compact={compact}>
        <Title $compact={compact}>
          <Link to={href}>{project.name}</Link>
        </Title>
        <Category>{copy.category}</Category>
        <Pitch $compact={compact}>{copy.pitch}</Pitch>
        {copy.highlight && <Highlight>{copy.highlight}</Highlight>}
        {copy.status && (
          <div>
            <Tag $status>{copy.status}</Tag>
          </div>
        )}
        <Footer>
          {!compact && <TechTags tech={project.tech} label={t.project.techStack} />}
          <ActionRow>
            <ProjectActions slug={project.slug} name={project.name} compact />
            {/* Compact cards are linked through their title; a third control
                would wrap onto its own line at four-up width. */}
            {!compact && (
              <DetailsLink to={href}>
                {t.work.details}
                <span className="visually-hidden">: {project.name}</span>
                <ArrowIcon size={15} />
              </DetailsLink>
            )}
          </ActionRow>
        </Footer>
      </Body>
    </Card>
  )
}
