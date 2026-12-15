import styled, { css } from 'styled-components'
import { Link } from 'react-router-dom'
import { Tag } from '../ui/Tag'
import { ArrowIcon } from '../ui/icons'
import { ProjectMedia } from './ProjectMedia'
import { ProjectActions } from './ProjectActions'
import { TechTags } from './TechTags'
import type { Project } from '../../data/projects'
import { site } from '../../content/site'

// Three sizes, one anatomy:
//   feature   full-width bento tile: copy left, large screenshot right
//   standard  half-width bento tile: screenshot well on top, copy below
//   compact   quarter-width card for "More projects"
export type CardSize = 'feature' | 'standard' | 'compact'

const Card = styled.article<{ $size: CardSize }>`
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: ${({ theme, $size }) => ($size === 'compact' ? theme.radius.lg : theme.radius.xl)};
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
  padding: ${({ $size }) => ($size === 'compact' ? '14px 14px 0' : '28px 28px 0')};
  background:
    radial-gradient(80% 90% at 100% 0%, ${({ theme }) => theme.color.meshViolet}33 0%, transparent 60%),
    radial-gradient(70% 80% at 0% 100%, ${({ theme }) => theme.color.meshCyan}33 0%, transparent 60%),
    ${({ theme }) => theme.color.band};
  border-bottom: 1px solid ${({ theme }) => theme.color.border};
  overflow: hidden;

  ${({ $size }) =>
    $size === 'feature' &&
    css`
      padding: 40px 0 0 40px;
      border-bottom: none;
      border-left: 1px solid ${({ theme }) => theme.color.border};

      @media (max-width: 900px) {
        padding: 24px 24px 0;
        border-left: none;
        border-bottom: 1px solid ${({ theme }) => theme.color.border};
      }
    `}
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

  ${({ $size }) =>
    $size === 'feature' &&
    css`
      height: 100%;
      min-height: 360px;
      aspect-ratio: auto;
      border-right: none;
      border-radius: ${({ theme }) => theme.radius.md} 0 0 0;

      @media (max-width: 900px) {
        min-height: 0;
        aspect-ratio: 16 / 10;
        border-right: 1px solid ${({ theme }) => theme.color.border};
        border-radius: ${({ theme }) => theme.radius.md} ${({ theme }) => theme.radius.md} 0 0;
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
  gap: ${({ theme, $size }) => ($size === 'compact' ? theme.space[2] : theme.space[3])};
  flex: 1;
  padding: ${({ $size }) => ($size === 'compact' ? '20px' : $size === 'feature' ? '44px' : '32px')};

  @media (max-width: 640px) {
    padding: ${({ $size }) => ($size === 'compact' ? '20px' : '24px')};
  }
`

const Category = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.color.text[3]};
`

const Title = styled.h3<{ $size: CardSize }>`
  margin: 0;
  font-size: ${({ $size }) => ($size === 'feature' ? 'clamp(30px, 3.2vw, 40px)' : $size === 'compact' ? '21px' : '28px')};
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.1;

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

const Pitch = styled.p<{ $size: CardSize }>`
  margin: 0;
  font-size: ${({ $size }) => ($size === 'compact' ? '14.5px' : '16px')};
  line-height: 1.6;
  color: ${({ theme }) => theme.color.text[2]};
  text-wrap: pretty;

  ${({ $size }) =>
    $size === 'compact' &&
    css`
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    `}
`

// The one concrete figure per card, quoted from the project's README.
const Highlight = styled.p`
  display: inline-flex;
  align-self: flex-start;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]};
  margin: ${({ theme }) => theme.space[1]} 0 0;
  padding: 6px 12px;
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.color.accentSoft};
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.4;
  color: ${({ theme }) => theme.color.accentHover};
`

const Foot = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[4]};
  margin-top: auto;
  padding-top: ${({ theme }) => theme.space[3]};
`

const Actions = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space[3]};
`

const More = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14.5px;
  font-weight: 600;
  color: ${({ theme }) => theme.color.accent};

  svg {
    transition: transform 0.2s ease;
  }

  ${Card}:hover & svg {
    transform: translateX(3px);
  }
`

export function ProjectCard({ project, size = 'standard' }: { project: Project; size?: CardSize }) {
  const { copy } = project
  const href = `/projects/${project.slug}`
  const compact = size === 'compact'
  const sizes =
    size === 'feature'
      ? '(max-width: 900px) 100vw, 700px'
      : compact
        ? '(max-width: 640px) 100vw, 300px'
        : '(max-width: 900px) 100vw, 560px'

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
        <Pitch $size={size}>{copy.pitch}</Pitch>
        {copy.highlight && <Highlight>{copy.highlight}</Highlight>}
        {copy.status && (
          <div>
            <Tag $status>{copy.status}</Tag>
          </div>
        )}
        <Foot>
          {!compact && <TechTags tech={project.tech} label={site.project.techStack} />}
          <Actions>
            <ProjectActions slug={project.slug} name={project.name} compact />
            {!compact && (
              <More aria-hidden="true">
                {site.work.caseStudy}
                <ArrowIcon size={15} />
              </More>
            )}
          </Actions>
        </Foot>
      </Body>
      {size === 'feature' && media}
    </Card>
  )
}
