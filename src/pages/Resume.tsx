import styled from 'styled-components'
import {
  Container,
  DashList,
  DefList,
  Grid,
  LinkRow,
  Main,
  Meta,
  PageTitle,
  Prose,
  RailLabel,
  Section,
  Stack,
} from '../components/layout/Section'
import { ExtLink, FileLink } from '../components/ui/TextLink'
import { summary, experience, otherExperience, education, training } from '../data/resume'
import { skillGroups } from '../data/skills'
import { social, location } from '../data/social'
import { site } from '../content/site'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

// The resume mirrors the PDF word for word (src/data/resume.ts), on the same
// grid as every other page: block labels in the rail, entries in the main
// column, dates right-aligned in mono.

const Head = styled(Grid)`
  padding-top: ${({ theme }) => theme.space[8]};

  @media (max-width: 760px) {
    padding-top: ${({ theme }) => theme.space[7]};
  }
`

const Role = styled.p`
  margin: ${({ theme }) => theme.space[2]} 0 0;
  font-size: ${({ theme }) => theme.size.lg};
  color: ${({ theme }) => theme.color.text[2]};
`

const Contacts = styled(LinkRow)`
  margin-top: ${({ theme }) => theme.space[5]};

  > span {
    font-weight: 400;
    color: ${({ theme }) => theme.color.text[3]};
  }
`

const Summary = styled(Prose)`
  margin-top: ${({ theme }) => theme.space[6]};
`

const Block = styled(Section)`
  margin-top: ${({ theme }) => theme.space[8]};

  @media (max-width: 760px) {
    margin-top: ${({ theme }) => theme.space[7]};
  }
`

const Entry = styled.article`
  & + & {
    margin-top: ${({ theme }) => theme.space[7]};
  }
`

const EntryHead = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  column-gap: ${({ theme }) => theme.space[5]};
  row-gap: ${({ theme }) => theme.space[1]};
`

const EntryTitle = styled.h3`
  font-size: ${({ theme }) => theme.size.md};
  font-weight: 600;
  line-height: 1.5;

  span {
    font-weight: 400;
    color: ${({ theme }) => theme.color.text[2]};
  }
`

const Period = styled.span`
  flex-shrink: 0;
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 12.5px;
  color: ${({ theme }) => theme.color.text[3]};
`

const EntryMeta = styled(Meta)`
  margin: 0 0 ${({ theme }) => theme.space[3]};
`

const EntryStack = styled(Stack)`
  margin-top: ${({ theme }) => theme.space[3]};
`

const Rows = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    padding: ${({ theme }) => theme.space[2]} 0;
    border-top: 1px solid ${({ theme }) => theme.color.border};
  }

  li:first-child {
    border-top: none;
    padding-top: 0;
  }
`

const RowTitle = styled.p`
  margin: 0;
  font-size: ${({ theme }) => theme.size.sm};
  font-weight: 500;
  color: ${({ theme }) => theme.color.text[1]};

  span {
    font-weight: 400;
    color: ${({ theme }) => theme.color.text[2]};
  }
`

function SimpleRows({ items }: { items: readonly { title: string; org: string; period: string }[] }) {
  return (
    <Rows>
      {items.map((item) => (
        <li key={`${item.title}-${item.period}`}>
          <EntryHead>
            <RowTitle>
              {item.title} <span>· {item.org}</span>
            </RowTitle>
            <Period>{item.period}</Period>
          </EntryHead>
        </li>
      ))}
    </Rows>
  )
}

export function Resume() {
  useDocumentMeta(site.meta.resumeTitle)

  return (
    <Container>
      <Head as="header">
        <RailLabel as="p">{site.nav.resume}</RailLabel>
        <Main>
          <PageTitle>{site.resume.title}</PageTitle>
          <Role>{site.resume.role}</Role>
          <Contacts>
            <span>{location}</span>
            <a href={social.email.url}>{social.email.label}</a>
            <ExtLink href={social.linkedin.url}>{site.resume.linkedin}</ExtLink>
            <ExtLink href={social.github.url}>{site.resume.github}</ExtLink>
            <FileLink href={social.resume.url}>{site.resume.downloadPdf}</FileLink>
          </Contacts>
          <Summary>
            <p>{summary}</p>
          </Summary>
        </Main>
      </Head>

      <Block aria-labelledby="r-experience">
        <Grid>
          <RailLabel id="r-experience">{site.resume.experience}</RailLabel>
          <Main>
            {experience.map((role) => (
              <Entry key={`${role.org}-${role.period}`}>
                <EntryHead>
                  <EntryTitle>
                    {role.title} <span>· {role.org}</span>
                  </EntryTitle>
                  <Period>{role.period}</Period>
                </EntryHead>
                <EntryMeta>{role.meta}</EntryMeta>
                <DashList>
                  {role.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </DashList>
                {role.stack && <EntryStack>{role.stack.join(' · ')}</EntryStack>}
              </Entry>
            ))}
          </Main>
        </Grid>
      </Block>

      <Block aria-labelledby="r-skills">
        <Grid>
          <RailLabel id="r-skills">{site.resume.skills}</RailLabel>
          <Main>
            <DefList>
              {skillGroups.map((g) => (
                <div key={g.category}>
                  <dt>{site.about.groups[g.category]}</dt>
                  <dd>{g.skills.join(' · ')}</dd>
                </div>
              ))}
            </DefList>
          </Main>
        </Grid>
      </Block>

      <Block aria-labelledby="r-other">
        <Grid>
          <RailLabel id="r-other">{site.resume.otherExperience}</RailLabel>
          <Main>
            <SimpleRows items={otherExperience.map((o) => ({ title: o.role, org: o.org, period: o.period }))} />
          </Main>
        </Grid>
      </Block>

      <Block aria-labelledby="r-education">
        <Grid>
          <RailLabel id="r-education">{site.resume.education}</RailLabel>
          <Main>
            <SimpleRows items={education} />
          </Main>
        </Grid>
      </Block>

      <Block aria-labelledby="r-training">
        <Grid>
          <RailLabel id="r-training">{site.resume.training}</RailLabel>
          <Main>
            <SimpleRows items={training} />
          </Main>
        </Grid>
      </Block>
    </Container>
  )
}
