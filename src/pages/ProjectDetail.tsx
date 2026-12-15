import styled from 'styled-components'
import { Link, useParams } from 'react-router-dom'
import { Container, DefList, Grid, Lede, Main, Meta, PageTitle, Prose, RailLabel, Section, Stack } from '../components/layout/Section'
import { Reveal } from '../components/ui/Reveal'
import { ArrowLeftIcon } from '../components/ui/icons'
import { PageLink } from '../components/ui/TextLink'
import { ProjectLinks } from '../components/project/ProjectLinks'
import { ProjectMedia } from '../components/project/ProjectMedia'
import { findProject, projects } from '../data/projects'
import { site } from '../content/site'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { NotFound } from './NotFound'

// A case study uses the home page's grid: the rail carries the back link and
// each block's label; everything else sits in the main column.

const Head = styled(Grid)`
  padding-top: ${({ theme }) => theme.space[8]};

  @media (max-width: 760px) {
    padding-top: ${({ theme }) => theme.space[7]};
  }
`

const Back = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  align-self: start;
  padding-top: 3px;
  font-size: ${({ theme }) => theme.size.xs};
  font-weight: 500;
  color: ${({ theme }) => theme.color.text[2]};
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.color.accent};
  }
`

const Category = styled(Meta)`
  margin-bottom: ${({ theme }) => theme.space[3]};
`

const Links = styled(ProjectLinks)`
  margin-top: ${({ theme }) => theme.space[5]};
`

const Note = styled(Meta)`
  margin-top: ${({ theme }) => theme.space[2]};
`

const Shot = styled(Grid)`
  margin-top: ${({ theme }) => theme.space[7]};
`

const Block = styled(Section)`
  margin-top: ${({ theme }) => theme.space[8]};

  @media (max-width: 760px) {
    margin-top: ${({ theme }) => theme.space[7]};
  }
`

const Results = styled.ul`
  margin: 0;
  padding-left: 1.1em;
  max-width: ${({ theme }) => theme.layout.measure};

  li + li {
    margin-top: ${({ theme }) => theme.space[2]};
  }

  li::marker {
    color: ${({ theme }) => theme.color.text[3]};
  }
`

const NextName = styled.p`
  margin: 0;
  font-size: ${({ theme }) => theme.size.lg};
  font-weight: 600;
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
  useDocumentMeta(`${project.name} — ${site.project.caseStudy} — ${site.meta.suffix}`, copy.pitch)

  return (
    <Container as="article">
      <Head as="header">
        <Back to="/#work">
          <ArrowLeftIcon />
          {site.project.backToWork}
        </Back>
        <Main>
          <Reveal>
            <Category>
              {site.project.caseStudy} · {copy.category}
            </Category>
            <PageTitle>{project.name}</PageTitle>
            <Lede>{copy.pitch}</Lede>
            <Links project={project} caseStudy={false} extraRepos />
            {copy.status && <Note>{copy.status}</Note>}
            {copy.note && <Note>{copy.note}</Note>}
          </Reveal>
        </Main>
      </Head>

      <Shot>
        <Main>
          <ProjectMedia project={project} eager />
        </Main>
      </Shot>

      {copy.facts && (
        <Block aria-labelledby="facts">
          <Grid>
            <RailLabel id="facts">{site.project.keyFacts}</RailLabel>
            <Main>
              <DefList>
                {copy.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </DefList>
            </Main>
          </Grid>
        </Block>
      )}

      <Block aria-labelledby="problem">
        <Grid>
          <RailLabel id="problem">{site.project.problem}</RailLabel>
          <Main>
            <Prose>
              <p>{copy.problem}</p>
            </Prose>
          </Main>
        </Grid>
      </Block>

      <Block aria-labelledby="approach">
        <Grid>
          <RailLabel id="approach">{site.project.approach}</RailLabel>
          <Main>
            <Prose>
              {copy.approach.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Prose>
          </Main>
        </Grid>
      </Block>

      <Block aria-labelledby="hardest">
        <Grid>
          <RailLabel id="hardest">{site.project.hardest}</RailLabel>
          <Main>
            <Prose>
              {copy.hardest.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Prose>
          </Main>
        </Grid>
      </Block>

      <Block aria-labelledby="results">
        <Grid>
          <RailLabel id="results">{site.project.results}</RailLabel>
          <Main>
            <Results>
              {copy.results.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </Results>
          </Main>
        </Grid>
      </Block>

      <Block aria-labelledby="stack">
        <Grid>
          <RailLabel id="stack">{site.project.techStack}</RailLabel>
          <Main>
            <Stack>{project.tech.join(' · ')}</Stack>
          </Main>
        </Grid>
      </Block>

      <Block aria-label={site.project.next}>
        <Grid>
          <RailLabel as="p">{site.project.next}</RailLabel>
          <Main>
            <NextName>
              <PageLink to={`/projects/${next.slug}`}>{next.name}</PageLink>
            </NextName>
            <Meta>{next.copy.oneLiner}</Meta>
          </Main>
        </Grid>
      </Block>
    </Container>
  )
}
