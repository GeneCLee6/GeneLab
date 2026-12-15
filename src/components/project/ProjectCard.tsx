import styled, { css } from 'styled-components'
import { Link } from 'react-router-dom'
import { Tag } from '../ui/Tag'
import { ArrowIcon } from '../ui/icons'
import { Button } from '../ui/Button'
import { ProjectMedia } from './ProjectMedia'
import { ProjectActions } from './ProjectActions'
import { TechTags } from './TechTags'
import type { Project } from '../../data/projects'
import { site } from '../../content/site'
import { Category } from './parts'

// Two sizes, one anatomy (secondary projects use ProjectRow instead):
//   feature   full-width tile: copy left, large screenshot right
//   standard  half-width tile: screenshot well on top, copy below
export type CardSize = 'feature' | 'standard'

const Card = styled.article<{ $size: CardSize }>`
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  overflow: hidden;
  transition: transform 0.35s ${({ theme }) => theme.ease.out}, box-shadow 0.35s ease, border-color 0.35s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${({ theme }) => theme.shadow.lg};
    border-color: ${({ theme }) => theme.color.borderStrong};
  }

  ${({ $size }) =>
    $size === 'feature' &&
    css`
      display: grid;
      grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);

      @media (max-width: 900px) {
        display: flex;
        flex-direction: column-reverse;
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    &:hover {
      transform: none;
    }
  }
`

// Screenshot sits in a tinted well, inset with its own radius and shadow, so
// a flat screenshot reads as a framed product shot.
const Well = styled(Link)<{ $size: CardSize }>`
  display: block;
  position: relative;
  /* Same inset as the card body, so the screenshot and the text below it
     share one left edge. */
  padding: ${({ theme }) => `${theme.space[5]} ${theme.space[5]} 0`};
  background:
    radial-gradient(80% 90% at 100% 0%, ${({ theme }) => theme.color.meshViolet}2b 0%, transparent 60%),
    radial-gradient(70% 80% at 0% 100%, ${({ theme }) => theme.color.meshIndigo}33 0%, transparent 60%),
    ${({ theme }) => theme.color.band};
  border-bottom: 1px solid ${({ theme }) => theme.color.border};
  overflow: hidden;

  ${({ $size, theme }) =>
    $size === 'feature' &&
    css`
      padding: ${theme.space[7]} 0 0 ${theme.space[7]};
      border-bottom: none;
      border-left: 1px solid ${theme.color.border};

      @media (max-width: 900px) {
        padding: ${theme.space[5]} ${theme.space[5]} 0;
        border-left: none;
        border-bottom: 1px solid ${theme.color.border};
      }
    `}

  @media (max-width: 640px) {
    padding: ${({ theme }) => `${theme.space[5]} ${theme.space[5]} 0`};
  }
`

const Shot = styled.div<{ $size: CardSize }>`
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radius.md} ${({ theme }) => theme.radius.md} 0 0;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-bottom: none;
  box-shadow: ${({ theme }) => theme.shadow.md};
  background: ${({ theme }) => theme.color.surface};
  transition: transform 0.5s ${({ theme }) => theme.ease.out};

  ${({ $size, theme }) =>
    $size === 'feature' &&
    css`
      height: 100%;
      min-height: 360px;
      aspect-ratio: auto;
      border-right: none;
      border-radius: ${theme.radius.md} 0 0 0;

      @media (max-width: 900px) {
        min-height: 0;
        aspect-ratio: 16 / 10;
        border-right: 1px solid ${theme.color.border};
        border-radius: ${theme.radius.md} ${theme.radius.md} 0 0;
      }
    `}

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top left;
  }

  ${Card}:hover & {
    transform: translateY(-6px);
  }

  @media (prefers-reduced-motion: reduce) {
    ${Card}:hover & {
      transform: none;
    }
  }
`

const Body = styled.div<{ $size: CardSize }>`
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: ${({ theme, $size }) => ($size === 'feature' ? theme.space[7] : theme.space[5])};

  @media (max-width: 640px) {
    padding: ${({ theme }) => theme.space[5]};
  }
`


const Title = styled.h3<{ $size: CardSize }>`
  margin: ${({ theme }) => theme.space[3]} 0 0;
  font-size: ${({ theme, $size }) => ($size === 'feature' ? theme.type.h3Feature : theme.type.h3)};
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.15;

  a {
    color: ${({ theme }) => theme.color.text[1]};
  }

  /* Stretch the title link over the whole card for a big click target;
     the action buttons sit above it. */
  a::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
  }
`

const Pitch = styled.p`
  margin: ${({ theme }) => theme.space[3]} 0 0;
  font-size: ${({ theme }) => theme.type.body};
  line-height: 1.6;
  color: ${({ theme }) => theme.color.text[2]};
  text-wrap: pretty;
`

// The one concrete figure per card, quoted from the project's README.
const Highlight = styled.p`
  display: inline-flex;
  align-self: flex-start;
  align-items: center;
  min-height: 32px;
  margin: ${({ theme }) => theme.space[4]} 0 0;
  padding: ${({ theme }) => `${theme.space[1]} ${theme.space[3]}`};
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.color.accentSoft};
  font-size: ${({ theme }) => theme.type.caption};
  font-weight: 600;
  line-height: 1.4;
  color: ${({ theme }) => theme.color.accentHover};
`

const Status = styled.div`
  margin-top: ${({ theme }) => theme.space[4]};
`

const Foot = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[5]};
  margin-top: auto;
  padding-top: ${({ theme }) => theme.space[5]};
`

const Actions = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space[2]};

  /* Let the Live / GitHub buttons flow in the same row as Case study. */
  > div {
    display: contents;
  }
`

export function ProjectCard({ project, size = 'standard' }: { project: Project; size?: CardSize }) {
  const { copy } = project
  const href = `/projects/${project.slug}`
  const sizes = size === 'feature' ? '(max-width: 900px) 100vw, 700px' : '(max-width: 900px) 100vw, 560px'

  // Decorative duplicate of the title link: out of the tab order and hidden
  // from screen readers, so each card exposes one link to its case study.
  const media = (
    <Well to={href} $size={size} tabIndex={-1} aria-hidden="true">
      <Shot $size={size}>
        <ProjectMedia project={project} sizes={sizes} />
      </Shot>
    </Well>
  )

  return (
    <Card $size={size}>
      {size !== 'feature' && media}
      <Body $size={size}>
        <Category>{copy.category}</Category>
        <Title $size={size}>
          <Link to={href}>{project.name}</Link>
        </Title>
        <Pitch>{copy.pitch}</Pitch>
        {copy.highlight && <Highlight>{copy.highlight}</Highlight>}
        {copy.status && (
          <Status>
            <Tag $status>{copy.status}</Tag>
          </Status>
        )}
        <Foot>
          <TechTags tech={project.tech} label={site.project.techStack} />
          <Actions>
            <ProjectActions slug={project.slug} name={project.name} compact />
            {/* Visible, clickable duplicate of the title link (the card's one
                accessible link), so it stays out of the tab order. */}
            <Button as={Link} to={href} $variant="secondary" $compact tabIndex={-1} aria-hidden="true">
              {site.work.caseStudy}
              <ArrowIcon size={14} />
            </Button>
          </Actions>
        </Foot>
      </Body>
      {size === 'feature' && media}
    </Card>
  )
}
