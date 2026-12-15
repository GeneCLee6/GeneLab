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

// Three sizes, one anatomy:
//   feature   full-width tile: copy left, large screenshot right
//   standard  half-width tile: screenshot on top, copy below
//   compact   quarter-width card for "More projects"
// Anatomy: screenshot in a paper frame, then a mono index + category line,
// serif title (stretched link over the card), pitch, one highlight figure
// quoted from the README, optional status, tech tags, Live / GitHub / Case
// study.
export type CardSize = 'feature' | 'standard' | 'compact'

const Card = styled.article<{ $size: CardSize }>`
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  overflow: hidden;
  transition: transform 0.45s ${({ theme }) => theme.ease.out}, box-shadow 0.45s ease, border-color 0.3s ease;

  &:hover {
    transform: translateY(-3px);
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

// The screenshot sits in a paper frame with a faint dot grid, inset with its
// own hairline, so a flat screenshot reads as a mounted plate.
const Frame = styled(Link)<{ $size: CardSize }>`
  display: block;
  position: relative;
  padding: ${({ $size }) => ($size === 'compact' ? '14px 14px 0' : '28px 28px 0')};
  background-color: ${({ theme }) => theme.color.band};
  background-image: radial-gradient(${({ theme }) => theme.color.borderStrong} 1px, transparent 1px);
  background-size: 14px 14px;
  border-bottom: 1px solid ${({ theme }) => theme.color.border};
  overflow: hidden;

  ${({ $size }) =>
    $size === 'feature' &&
    css`
      padding: 44px 0 0 44px;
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
  border: 1px solid ${({ theme }) => theme.color.borderStrong};
  border-bottom: none;
  box-shadow: ${({ theme }) => theme.shadow.md};
  background: ${({ theme }) => theme.color.surface};
  transition: transform 0.6s ${({ theme }) => theme.ease.out};

  ${({ $size }) =>
    $size === 'feature' &&
    css`
      height: 100%;
      min-height: 380px;
      aspect-ratio: auto;
      border-right: none;
      border-radius: ${({ theme }) => theme.radius.md} 0 0 0;

      @media (max-width: 900px) {
        min-height: 0;
        aspect-ratio: 16 / 10;
        border-right: 1px solid ${({ theme }) => theme.color.borderStrong};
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
  gap: ${({ theme, $size }) => ($size === 'compact' ? theme.space[3] : theme.space[4])};
  flex: 1;
  padding: ${({ $size }) => ($size === 'compact' ? '22px 22px 24px' : $size === 'feature' ? '44px' : '32px 32px 34px')};

  @media (max-width: 640px) {
    padding: ${({ $size }) => ($size === 'compact' ? '20px' : '24px')};
  }
`

const Meta = styled.p`
  display: flex;
  gap: 10px;
  margin: 0;
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 11.5px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  line-height: 1.5;
  color: ${({ theme }) => theme.color.text[3]};

  b {
    flex-shrink: 0;
    font-weight: 500;
    color: ${({ theme }) => theme.color.accent};
  }
`

const Title = styled.h3<{ $size: CardSize }>`
  margin: 0;
  font-size: ${({ $size }) => ($size === 'feature' ? 'clamp(36px, 3.8vw, 52px)' : $size === 'compact' ? '25px' : 'clamp(30px, 2.6vw, 36px)')};
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1.05;

  a {
    color: ${({ theme }) => theme.color.text[1]};
    transition: color 0.2s ease;
  }

  ${Card}:hover & a {
    color: ${({ theme }) => theme.color.accent};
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
  font-size: ${({ $size }) => ($size === 'compact' ? '14.5px' : $size === 'feature' ? '17px' : '16px')};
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
  margin: 0;
  padding: 2px 0 2px 12px;
  border-left: 2px solid ${({ theme }) => theme.color.accent};
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.5;
  color: ${({ theme }) => theme.color.accentHover};
`

const Foot = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[4]};
  margin-top: auto;
  padding-top: ${({ theme }) => theme.space[2]};
`

const Actions = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space[2]};
`

export function ProjectCard({
  project,
  size = 'standard',
  index,
}: {
  project: Project
  size?: CardSize
  /** Printed before the category, e.g. "02.1". */
  index?: string
}) {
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
    <Frame to={href} $size={size} tabIndex={-1} aria-hidden="true">
      <Shot $size={size}>
        <ProjectMedia project={project} sizes={sizes} />
      </Shot>
    </Frame>
  )

  return (
    <Card $size={size}>
      {size !== 'feature' && media}
      <Body $size={size}>
        <Meta>
          {index && <b>{index}</b>}
          <span>{copy.category}</span>
        </Meta>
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
