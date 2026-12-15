import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { Container, DashList, DefList, Grid, Lede, LinkRow, Main, Meta, NARROW, PageTitle, Prose, RailLabel, Section, Stack } from '../components/layout/Section'
import { Reveal } from '../components/ui/Reveal'
import { Emph } from '../components/ui/Emph'
import { ExtLink, PageLink } from '../components/ui/TextLink'
import { ProjectMedia } from '../components/project/ProjectMedia'
import { ProjectLinks } from '../components/project/ProjectLinks'
import { featuredProjects, otherProjects, type Project } from '../data/projects'
import { learning, skillGroups } from '../data/skills'
import { social } from '../data/social'
import { site } from '../content/site'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

// Home: hero → Featured AI work → Also built → About & skills. Contact is the
// footer on every page. Layout rules are in DESIGN.md §3: one grid (rail +
// main column), two left edges, labels small, the name the only large type.

// ---------------------------------------------------------------- Hero

const Hero = styled.header`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 248px;
  column-gap: ${({ theme }) => theme.layout.gutter};
  align-items: end;
  padding-top: ${({ theme }) => theme.space[8]};
  /* The portrait's straight bottom edge stands on this rule. */
  border-bottom: 1px solid ${({ theme }) => theme.color.borderStrong};

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
    padding-top: ${({ theme }) => theme.space[7]};
  }
`

const HeroText = styled.div`
  padding-bottom: ${({ theme }) => theme.space[7]};
  min-width: 0;

  @media (max-width: 760px) {
    padding-bottom: ${({ theme }) => theme.space[6]};
  }
`

const Available = styled.p`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]};
  margin: 0 0 ${({ theme }) => theme.space[5]};
  font-size: ${({ theme }) => theme.size.xs};
  color: ${({ theme }) => theme.color.text[3]};

  &::before {
    content: '';
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({ theme }) => theme.color.accent};
  }
`

const Role = styled.p`
  margin: ${({ theme }) => theme.space[2]} 0 0;
  font-size: ${({ theme }) => theme.size.lg};
  line-height: 1.4;
  color: ${({ theme }) => theme.color.text[2]};
`

// Intro and the line under it share one right edge.
const Intro = styled(Lede)`
  margin-top: ${({ theme }) => theme.space[6]};
  max-width: 560px;
`

const Now = styled.p`
  margin: ${({ theme }) => theme.space[4]} 0 0;
  max-width: 560px;
`

const HeroLinks = styled(LinkRow)`
  margin-top: ${({ theme }) => theme.space[6]};
`

// The cut-out's arms meet the photo's left and right edges, so it sits in a
// paper-tinted frame of exactly the photo's natural 589×669 ratio: the cut
// edges become the frame's edges, and the straight bottom edge stands on the
// hero's rule. Never squashed, never masked.
const Portrait = styled.div`
  width: 248px;
  aspect-ratio: 589 / 669;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radius.md} ${({ theme }) => theme.radius.md} 0 0;
  background: ${({ theme }) => theme.color.subtle};

  img {
    width: 100%;
    height: 100%;
  }

  @media (max-width: 760px) {
    width: 168px;
    justify-self: end;
  }
`

// ---------------------------------------------------------------- Sections

const SectionHead = styled(Grid)`
  margin-bottom: ${({ theme }) => theme.space[7]};

  @media (max-width: ${NARROW}) {
    margin-bottom: ${({ theme }) => theme.space[6]};
  }
`

const Note = styled(Meta)`
  font-size: ${({ theme }) => theme.size.sm};
  padding-top: 1px;
`

// ------------------------------------------------------- Featured project

const Featured = styled(Grid)`
  & + & {
    margin-top: ${({ theme }) => theme.space[9]};

    @media (max-width: ${NARROW}) {
      margin-top: ${({ theme }) => theme.space[8]};
    }
  }
`

const ProjectRail = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[1]};
  padding-top: 5px;
  font-size: ${({ theme }) => theme.size.xs};
  line-height: 1.5;
  color: ${({ theme }) => theme.color.text[3]};

  @media (max-width: ${NARROW}) {
    flex-direction: row;
    flex-wrap: wrap;
    column-gap: ${({ theme }) => theme.space[3]};
    padding-top: 0;
  }
`

const Index = styled.span`
  font-family: ${({ theme }) => theme.font.mono};
  color: ${({ theme }) => theme.color.text[1]};
`

const ProjectName = styled.h3`
  font-size: ${({ theme }) => theme.size.lg};
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.01em;

  a {
    text-decoration: none;
  }
`

const OneLiner = styled.p`
  margin: ${({ theme }) => theme.space[1]} 0 0;
  max-width: ${({ theme }) => theme.layout.measure};
`

const Shot = styled.div`
  margin-top: ${({ theme }) => theme.space[5]};
`

const BuiltLabel = styled.h4`
  margin: ${({ theme }) => theme.space[5]} 0 ${({ theme }) => theme.space[2]};
  font-size: ${({ theme }) => theme.size.xs};
  font-weight: 500;
  color: ${({ theme }) => theme.color.text[1]};
`

const ProjectStack = styled(Stack)`
  margin-top: ${({ theme }) => theme.space[4]};
`

const ProjectActions = styled(ProjectLinks)`
  margin-top: ${({ theme }) => theme.space[3]};
`

const ProjectNote = styled(Meta)`
  margin-top: ${({ theme }) => theme.space[2]};
`

function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const { copy } = project
  const period = copy.facts?.find((f) => f.label === 'Period')?.value
  const team = copy.facts?.find((f) => f.label === 'Team')?.value
  return (
    <Featured as="article" aria-labelledby={`p-${project.slug}`}>
      <ProjectRail>
        <Index>{String(index + 1).padStart(2, '0')}</Index>
        <span>{copy.category}</span>
        {period && <span>{period}</span>}
        {team && <span>{team}</span>}
        {copy.highlight && <span>{copy.highlight}</span>}
      </ProjectRail>
      <Main>
        <ProjectName id={`p-${project.slug}`}>
          <Link to={`/projects/${project.slug}`}>{project.name}</Link>
        </ProjectName>
        <OneLiner>{copy.oneLiner}</OneLiner>
        <Shot>
          <ProjectMedia project={project} eager={index === 0} />
        </Shot>
        {copy.built && (
          <>
            <BuiltLabel>{site.work.builtLabel}</BuiltLabel>
            <DashList>
              {copy.built.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </DashList>
          </>
        )}
        <ProjectStack>{project.tech.join(' · ')}</ProjectStack>
        <ProjectActions project={project} />
        {copy.note && <ProjectNote>{copy.note}</ProjectNote>}
      </Main>
    </Featured>
  )
}

// ------------------------------------------------------------ Also built

const List = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
`

const Row = styled.li`
  padding: ${({ theme }) => theme.space[4]} 0;
  border-bottom: 1px solid ${({ theme }) => theme.color.border};

  &:first-child {
    padding-top: 0;
  }

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
`

const RowTop = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  column-gap: ${({ theme }) => theme.space[5]};
  row-gap: ${({ theme }) => theme.space[1]};
`

const RowName = styled.h3`
  font-size: ${({ theme }) => theme.size.md};
  font-weight: 600;
  line-height: 1.5;

  a {
    text-decoration: none;
  }
`

const RowLine = styled.p`
  margin: 2px 0 0;
  max-width: ${({ theme }) => theme.layout.measure};
  font-size: ${({ theme }) => theme.size.sm};
  line-height: 1.6;
`

const RowLinks = styled(ProjectLinks)`
  font-size: ${({ theme }) => theme.size.xs};
`

// ----------------------------------------------------------------- About

const SkillsRow = styled(Grid)`
  margin-top: ${({ theme }) => theme.space[7]};
`

const Learning = styled.dd`
  color: ${({ theme }) => theme.color.text[3]};
`

export function Home() {
  useDocumentMeta(site.meta.homeTitle, site.meta.homeDescription)
  const h = site.hero

  return (
    <Container>
      <Hero>
        <HeroText>
          <Reveal>
            <Available>{h.available}</Available>
            <PageTitle>{h.name}</PageTitle>
            <Role>{h.role}</Role>
          </Reveal>
          <Reveal delay={80}>
            <Intro>
              <Emph text={h.intro} />
            </Intro>
            <Now>{h.now}</Now>
            <HeroLinks>
              <PageLink to="/resume">{h.resume}</PageLink>
              <ExtLink href={social.github.url}>{h.github}</ExtLink>
              <ExtLink href={social.linkedin.url}>{h.linkedin}</ExtLink>
              <a href={social.email.url}>{social.email.label}</a>
            </HeroLinks>
          </Reveal>
        </HeroText>
        <Portrait>
          <img
            src="/portrait-960.webp"
            srcSet="/portrait-560.webp 589w, /portrait-960.webp 1010w"
            sizes="(max-width: 760px) 168px, 248px"
            width={589}
            height={669}
            alt={h.portraitAlt}
            fetchPriority="high"
          />
        </Portrait>
      </Hero>

      <Section id="work" aria-labelledby="work-title">
        <SectionHead>
          <RailLabel id="work-title">{site.work.featuredLabel}</RailLabel>
          <Main>
            <Note>{site.work.featuredNote}</Note>
          </Main>
        </SectionHead>
        {featuredProjects.map((p, i) => (
          <FeaturedProject key={p.slug} project={p} index={i} />
        ))}
      </Section>

      <Section aria-labelledby="also-title">
        <SectionHead>
          <RailLabel id="also-title">{site.work.otherLabel}</RailLabel>
          <Main>
            <Note>{site.work.otherNote}</Note>
          </Main>
        </SectionHead>
        <Grid>
          <Main>
            <List>
              {otherProjects.map((p) => (
                <Row key={p.slug}>
                  <RowTop>
                    <RowName>
                      <Link to={`/projects/${p.slug}`}>{p.name}</Link>
                    </RowName>
                    <RowLinks project={p} />
                  </RowTop>
                  <RowLine>{p.copy.oneLiner}</RowLine>
                </Row>
              ))}
            </List>
          </Main>
        </Grid>
      </Section>

      <Section id="about" aria-labelledby="about-title">
        <Grid>
          <RailLabel id="about-title">{site.about.label}</RailLabel>
          <Main>
            <Prose>
              {site.about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Prose>
          </Main>
        </Grid>
        <SkillsRow>
          <RailLabel as="h3">{site.about.skillsLabel}</RailLabel>
          <Main>
            <DefList>
              {skillGroups.map((g) => (
                <div key={g.category}>
                  <dt>{site.about.groups[g.category]}</dt>
                  <dd>{g.skills.join(' · ')}</dd>
                </div>
              ))}
              <div>
                <dt>{site.about.learning}</dt>
                <Learning>{learning.join(' · ')}</Learning>
              </div>
            </DefList>
          </Main>
        </SkillsRow>
      </Section>
    </Container>
  )
}
