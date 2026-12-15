import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { ArrowIcon } from '../ui/icons'
import { Button } from '../ui/Button'
import { ProjectActions } from './ProjectActions'
import { ProjectMedia } from './ProjectMedia'
import { TechTags } from './TechTags'
import { Category } from './parts'
import { projectLinks } from '../../data/links'
import type { Project } from '../../data/projects'
import { site } from '../../content/site'

// "Featured AI work": one large row per project. The product shot (in a
// browser frame over a tilted tinted plate) takes ~58% of the width and
// alternates sides; the copy takes the rest. Stacked on phones.

const Row = styled.article<{ $flip: boolean }>`
  display: grid;
  grid-template-columns: ${({ $flip }) => ($flip ? 'minmax(0, 5fr) minmax(0, 7fr)' : 'minmax(0, 7fr) minmax(0, 5fr)')};
  align-items: center;
  gap: ${({ theme }) => theme.space[8]};

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.space[6]};
  }
`

const Media = styled.div<{ $flip: boolean }>`
  position: relative;
  order: ${({ $flip }) => ($flip ? 2 : 1)};
  /* Room for the plate behind the frame. */
  padding: ${({ theme }) => theme.space[5]};

  @media (max-width: 960px) {
    order: 1;
    padding: ${({ theme }) => theme.space[4]};
  }
`

// Tinted plate behind the frame, turned a little for layered depth.
const Plate = styled.div<{ $flip: boolean }>`
  position: absolute;
  inset: 0;
  border-radius: ${({ theme }) => theme.radius.lg};
  background:
    radial-gradient(70% 80% at ${({ $flip }) => ($flip ? '0%' : '100%')} 0%, ${({ theme }) => theme.color.meshViolet}40 0%, transparent 65%),
    ${({ theme }) => theme.color.accentSoft};
  border: 1px solid ${({ theme }) => theme.color.accentBorder};
  transform: rotate(${({ $flip }) => ($flip ? '2deg' : '-2deg')});
`

const Frame = styled(Link)`
  position: relative;
  display: block;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.color.border};
  background: ${({ theme }) => theme.color.surface};
  box-shadow: ${({ theme }) => theme.shadow.lg};
  transition: transform 0.45s ${({ theme }) => theme.ease.out}, box-shadow 0.45s ease;

  &:hover {
    transform: translateY(-4px);
  }

  img {
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    object-position: top left;
  }

  @media (prefers-reduced-motion: reduce) {
    &:hover {
      transform: none;
    }
  }
`

// Browser chrome: three dots and the app's address. A frame, not fake UI —
// the screenshot under it is real.
const Chrome = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[3]};
  height: 36px;
  padding: 0 ${({ theme }) => theme.space[4]};
  border-bottom: 1px solid ${({ theme }) => theme.color.border};
  background: ${({ theme }) => theme.color.band};

  i {
    display: flex;
    gap: 6px;
  }

  i span {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: ${({ theme }) => theme.color.borderStrong};
  }

  b {
    flex: 1;
    max-width: 280px;
    margin: 0 auto;
    padding: 2px ${({ theme }) => theme.space[3]};
    border-radius: ${({ theme }) => theme.radius.pill};
    background: ${({ theme }) => theme.color.surface};
    border: 1px solid ${({ theme }) => theme.color.border};
    font-size: 12px;
    font-weight: 500;
    line-height: 1.5;
    color: ${({ theme }) => theme.color.text[3]};
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`

const Text = styled.div<{ $flip: boolean }>`
  order: ${({ $flip }) => ($flip ? 1 : 2)};

  @media (max-width: 960px) {
    order: 2;
  }
`

// Large outlined index number — decorative, so hidden from screen readers.
const Index = styled.span`
  display: block;
  margin-bottom: ${({ theme }) => theme.space[4]};
  font-family: ${({ theme }) => theme.font.display};
  font-size: 64px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.04em;
  color: transparent;
  -webkit-text-stroke: 1.5px ${({ theme }) => theme.color.accent};
`

const Name = styled.h3`
  margin: ${({ theme }) => theme.space[3]} 0 0 -0.02em;
  font-size: ${({ theme }) => theme.type.h3Feature};
  font-weight: 800;
  letter-spacing: -0.035em;
  line-height: 1.1;

  a {
    color: ${({ theme }) => theme.color.text[1]};
  }

  a:hover {
    color: ${({ theme }) => theme.color.accent};
  }
`

const Pitch = styled.p`
  margin: ${({ theme }) => theme.space[4]} 0 0;
  font-size: ${({ theme }) => theme.type.lede};
  line-height: 1.6;
  color: ${({ theme }) => theme.color.text[2]};
  text-wrap: pretty;
`

// The one README figure, given weight.
const Metric = styled.p`
  margin: ${({ theme }) => theme.space[5]} 0 0;
  padding: ${({ theme }) => `${theme.space[3]} ${theme.space[4]}`};
  border-left: 3px solid ${({ theme }) => theme.color.accent};
  border-radius: 0 ${({ theme }) => theme.radius.sm} ${({ theme }) => theme.radius.sm} 0;
  background: ${({ theme }) => theme.color.accentSoft};
  font-family: ${({ theme }) => theme.font.display};
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 1.35;
  color: ${({ theme }) => theme.color.accentHover};
`

const BuiltLabel = styled.p`
  margin: ${({ theme }) => theme.space[5]} 0 ${({ theme }) => theme.space[3]};
  font-family: ${({ theme }) => theme.font.mono};
  font-size: ${({ theme }) => theme.type.eyebrow};
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({ theme }) => theme.color.text[3]};
`

const Built = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;

  li {
    position: relative;
    padding-left: ${({ theme }) => theme.space[5]};
    font-size: ${({ theme }) => theme.type.body};
    line-height: 1.6;
    color: ${({ theme }) => theme.color.text[2]};
    text-wrap: pretty;
  }

  li + li {
    margin-top: ${({ theme }) => theme.space[2]};
  }

  /* Accent tick, centred on the first line. */
  li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.65em;
    width: 12px;
    height: 2px;
    border-radius: 2px;
    background: ${({ theme }) => theme.color.accent};
  }
`

const Foot = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[5]};
  margin-top: ${({ theme }) => theme.space[5]};
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]};

  > div {
    display: contents;
  }
`

function host(url: string | null): string | null {
  if (!url) return null
  try {
    return new URL(url).host
  } catch {
    return null
  }
}

export function FeatureRow({ project, index }: { project: Project; index: number }) {
  const { copy } = project
  const href = `/projects/${project.slug}`
  const flip = index % 2 === 1
  const address = host(projectLinks[project.slug].live)

  return (
    <Row $flip={flip}>
      <Media $flip={flip}>
        <Plate $flip={flip} aria-hidden="true" />
        {/* Decorative duplicate of the title link: out of the tab order. */}
        <Frame to={href} tabIndex={-1} aria-hidden="true">
          <Chrome>
            <i>
              <span />
              <span />
              <span />
            </i>
            {address && <b>{address}</b>}
          </Chrome>
          <ProjectMedia project={project} sizes="(max-width: 960px) 100vw, 680px" />
        </Frame>
      </Media>
      <Text $flip={flip}>
        <Index aria-hidden="true">{String(index + 1).padStart(2, '0')}</Index>
        <Category>{copy.category}</Category>
        <Name>
          <Link to={href}>{project.name}</Link>
        </Name>
        <Pitch>{copy.pitch}</Pitch>
        {copy.highlight && <Metric>{copy.highlight}</Metric>}
        {copy.built && (
          <>
            <BuiltLabel>{site.work.whatIBuilt}</BuiltLabel>
            <Built>
              {copy.built.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </Built>
          </>
        )}
        <Foot>
          <TechTags tech={project.tech} label={site.project.techStack} />
          <Actions>
            <ProjectActions slug={project.slug} name={project.name} compact />
            <Button as={Link} to={href} $variant="secondary" $compact>
              {site.work.caseStudy}
              <span className="visually-hidden">: {project.name}</span>
              <ArrowIcon size={14} />
            </Button>
          </Actions>
        </Foot>
      </Text>
    </Row>
  )
}
