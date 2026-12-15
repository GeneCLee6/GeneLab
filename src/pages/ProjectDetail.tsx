import styled from 'styled-components'
import { Link, useParams } from 'react-router-dom'
import { Container } from '../components/layout/Section'
import { SectionEyebrow } from '../components/ui/SectionEyebrow'
import { Tag } from '../components/ui/Tag'
import { Reveal } from '../components/ui/Reveal'
import { ArrowIcon, ArrowLeftIcon } from '../components/ui/icons'
import { ProjectActions } from '../components/project/ProjectActions'
import { ProjectMedia } from '../components/project/ProjectMedia'
import { TechTags } from '../components/project/TechTags'
import { findProject, projects } from '../data/projects'
import { site } from '../content/site'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { NotFound } from './NotFound'

const Head = styled.header`
  padding: ${({ theme }) => theme.space[7]} 0 ${({ theme }) => theme.space[6]};
  background: ${({ theme }) => theme.color.bg};
`

const Back = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: ${({ theme }) => theme.space[6]};
  font-size: 14.5px;
  font-weight: 600;
  color: ${({ theme }) => theme.color.text[2]};

  &:hover {
    color: ${({ theme }) => theme.color.accent};
  }
`

const Badge = styled.span<{ $flagship: boolean }>`
  display: inline-flex;
  padding: 4px 10px;
  border-radius: ${({ theme }) => theme.radius.sm};
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  background: ${({ theme, $flagship }) => ($flagship ? theme.color.accent : theme.color.accentSoft)};
  color: ${({ theme, $flagship }) => ($flagship ? theme.color.onAccent : theme.color.accentHover)};
`

const Title = styled.h1`
  margin: ${({ theme }) => theme.space[4]} 0 0;
  font-size: clamp(52px, 8vw, 96px);
  font-weight: 330;
  letter-spacing: -0.035em;
  line-height: 0.95;
  font-variation-settings: 'opsz' 144;
  color: ${({ theme }) => theme.color.text[1]};
`

const Lede = styled.p`
  margin: ${({ theme }) => theme.space[5]} 0 0;
  font-family: ${({ theme }) => theme.font.display};
  font-size: clamp(19px, 2vw, 23px);
  font-weight: 350;
  line-height: 1.5;
  color: ${({ theme }) => theme.color.text[1]};
  max-width: 62ch;
  text-wrap: pretty;
`

const Meta = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[4]};
  margin-top: ${({ theme }) => theme.space[6]};
`

const Note = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 12.5px;
  color: ${({ theme }) => theme.color.text[3]};
`

const Shot = styled.figure`
  margin: ${({ theme }) => theme.space[2]} 0 0;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.lg};
  background: ${({ theme }) => theme.color.subtle};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top left;
  }
`

const Facts = styled.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: ${({ theme }) => theme.space[4]};
  margin: ${({ theme }) => theme.space[2]} 0 0;
  padding: ${({ theme }) => theme.space[5]};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.color.surface};

  dt {
    font-family: ${({ theme }) => theme.font.mono};
    font-size: 11.5px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: ${({ theme }) => theme.color.text[3]};
  }

  dd {
    margin: 2px 0 0;
    font-size: 15px;
    font-weight: 500;
    color: ${({ theme }) => theme.color.text[1]};
  }
`

const Body = styled.div`
  padding: ${({ theme }) => theme.space[8]} 0 ${({ theme }) => theme.space[9]};
`

const Block = styled.section`
  & + & {
    margin-top: ${({ theme }) => theme.space[7]};
    padding-top: ${({ theme }) => theme.space[7]};
    border-top: 1px solid ${({ theme }) => theme.color.border};
  }

  h2 {
    margin: 0 0 ${({ theme }) => theme.space[4]};
    font-size: 32px;
    font-weight: 380;
    letter-spacing: -0.015em;
    color: ${({ theme }) => theme.color.text[1]};
  }

  p,
  li {
    font-size: 17px;
    line-height: 1.75;
    color: ${({ theme }) => theme.color.text[2]};
    text-wrap: pretty;
  }

  p {
    margin: 0 0 ${({ theme }) => theme.space[4]};
  }

  p:last-child {
    margin-bottom: 0;
  }

  ul {
    margin: 0;
    padding-left: 1.25em;
  }

  li + li {
    margin-top: ${({ theme }) => theme.space[2]};
  }

  li::marker {
    color: ${({ theme }) => theme.color.accent};
  }
`

const NextCard = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space[4]};
  margin-top: ${({ theme }) => theme.space[8]};
  padding: ${({ theme }) => theme.space[5]} ${({ theme }) => theme.space[6]};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.color.band};
  color: ${({ theme }) => theme.color.text[1]};
  transition: border-color 0.18s ease, box-shadow 0.18s ease;

  small {
    display: block;
    font-family: ${({ theme }) => theme.font.mono};
    font-size: 11.5px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: ${({ theme }) => theme.color.text[3]};
  }

  strong {
    font-family: ${({ theme }) => theme.font.display};
    font-size: 28px;
    font-weight: 380;
    letter-spacing: -0.015em;
  }

  svg {
    color: ${({ theme }) => theme.color.accent};
    transition: transform 0.18s ease;
  }

  &:hover {
    color: ${({ theme }) => theme.color.text[1]};
    border-color: ${({ theme }) => theme.color.accentBorder};
    box-shadow: ${({ theme }) => theme.shadow.md};
  }

  &:hover svg {
    transform: translateX(3px);
  }
`

export function ProjectDetail() {
  const { slug } = useParams()
  const project = findProject(slug)
  if (!project) return <NotFound />
  return <ProjectPage key={project.slug} slug={project.slug} />
}

function ProjectPage({ slug }: { slug: string }) {
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]
  const copy = project.copy
  const isFlagship = project.group === 'flagship'
  useDocumentMeta(`${project.name} — ${site.project.caseStudy} — ${site.meta.suffix}`, copy.pitch)

  return (
    <article>
      <Head>
        <Container $narrow>
          <Back to="/#work">
            <ArrowLeftIcon size={15} />
            {site.project.backToWork}
          </Back>
          <Reveal>
            <Badge $flagship={isFlagship}>{copy.category}</Badge>
            <Title>{project.name}</Title>
            <Lede>{copy.pitch}</Lede>
          </Reveal>
          <Reveal delay={80}>
            <Meta>
              {copy.status && (
                <div>
                  <Tag $status>{copy.status}</Tag>
                </div>
              )}
              <ProjectActions slug={project.slug} name={project.name} showExtraRepos />
              {copy.note && <Note>{copy.note}</Note>}
              {isFlagship && <Note>{site.flagship.privateNote}</Note>}
            </Meta>
          </Reveal>
        </Container>
      </Head>

      <Container $narrow>
        <Reveal delay={120}>
          {copy.facts ? (
            <Facts aria-label={site.project.keyFacts}>
              {copy.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </Facts>
          ) : (
            <Shot>
              <ProjectMedia project={project} eager />
            </Shot>
          )}
        </Reveal>

        <Body>
          <Block aria-labelledby="problem">
            <SectionEyebrow>{site.project.caseStudy}</SectionEyebrow>
            <h2 id="problem">{site.project.problem}</h2>
            <p>{copy.problem}</p>
          </Block>
          <Block aria-labelledby="approach">
            <h2 id="approach">{site.project.approach}</h2>
            {copy.approach.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Block>
          <Block aria-labelledby="hardest">
            <h2 id="hardest">{site.project.hardest}</h2>
            {copy.hardest.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Block>
          <Block aria-labelledby="results">
            <h2 id="results">{site.project.results}</h2>
            <ul>
              {copy.results.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </Block>
          <Block aria-labelledby="stack">
            <h2 id="stack">{site.project.techStack}</h2>
            <TechTags tech={project.tech} label={site.project.techStack} />
          </Block>

          <NextCard to={`/projects/${next.slug}`}>
            <span>
              <small>{site.project.next}</small>
              <strong>{next.name}</strong>
            </span>
            <ArrowIcon size={20} />
          </NextCard>
        </Body>
      </Container>
    </article>
  )
}
