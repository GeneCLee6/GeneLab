import styled from 'styled-components'
import { Container } from '../components/layout/Section'
import { Button } from '../components/ui/Button'
import { Tag, TagList } from '../components/ui/Tag'
import { DownloadIcon } from '../components/ui/icons'
import { TechTags } from '../components/project/TechTags'
import { summary, experience, otherExperience, education, training } from '../data/resume'
import { skillGroups } from '../data/skills'
import { social, location } from '../data/social'
import { useI18n } from '../i18n/useI18n'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { HTML_LANG } from '../i18n/lang'

// The resume itself stays in English in both languages — it mirrors the PDF
// word for word (src/data/resume.ts). Only the page chrome is translated.

const Page = styled.div`
  padding: ${({ theme }) => theme.space[8]} 0 ${({ theme }) => theme.space[9]};

  @media (max-width: 640px) {
    padding: ${({ theme }) => theme.space[7]} 0 ${({ theme }) => theme.space[8]};
  }
`

const Sheet = styled.div`
  max-width: ${({ theme }) => theme.maxWidth.resume};
  margin: 0 auto;
  padding: ${({ theme }) => theme.space[7]};
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.md};

  @media (max-width: 640px) {
    padding: ${({ theme }) => theme.space[5]};
    border-radius: ${({ theme }) => theme.radius.md};
  }
`

const TopRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space[5]};

  @media (max-width: 640px) {
    flex-direction: column;
  }
`

const Name = styled.h1`
  margin: 0;
  font-size: clamp(32px, 4.5vw, 44px);
  font-weight: 800;
  letter-spacing: -0.035em;
  line-height: 1.1;
  color: ${({ theme }) => theme.color.text[1]};
`

const Role = styled.p`
  margin: ${({ theme }) => theme.space[2]} 0 0;
  font-size: 18px;
  font-weight: 600;
  color: ${({ theme }) => theme.color.accent};
`

const LangNote = styled.p`
  margin: ${({ theme }) => theme.space[4]} 0 0;
  font-size: 14px;
  color: ${({ theme }) => theme.color.text[3]};
`

const Contacts = styled.dl`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.space[3]} ${({ theme }) => theme.space[5]};
  margin: ${({ theme }) => theme.space[6]} 0 0;
  padding: ${({ theme }) => theme.space[5]} 0;
  border-top: 1px solid ${({ theme }) => theme.color.border};
  border-bottom: 1px solid ${({ theme }) => theme.color.border};

  div {
    min-width: 0;
  }

  dt {
    font-size: 12.5px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: ${({ theme }) => theme.color.text[3]};
  }

  dd {
    margin: 2px 0 0;
    font-size: 15px;
    color: ${({ theme }) => theme.color.text[1]};
    overflow-wrap: anywhere;
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`

const Summary = styled.p`
  margin: ${({ theme }) => theme.space[6]} 0 0;
  font-size: 16.5px;
  line-height: 1.75;
  color: ${({ theme }) => theme.color.text[2]};
  max-width: 68ch;
  text-wrap: pretty;
`

const Block = styled.section`
  margin-top: ${({ theme }) => theme.space[8]};

  @media (max-width: 640px) {
    margin-top: ${({ theme }) => theme.space[7]};
  }
`

const BlockTitle = styled.h2`
  margin: 0 0 ${({ theme }) => theme.space[5]};
  padding-bottom: ${({ theme }) => theme.space[3]};
  border-bottom: 2px solid ${({ theme }) => theme.color.text[1]};
  font-size: 15px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.color.text[1]};
`

const RoleItem = styled.article`
  & + & {
    margin-top: ${({ theme }) => theme.space[7]};
  }
`

const RoleHead = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space[4]};

  @media (max-width: 640px) {
    flex-direction: column;
    gap: ${({ theme }) => theme.space[1]};
  }
`

const RoleTitle = styled.h3`
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: ${({ theme }) => theme.color.text[1]};

  span {
    font-weight: 600;
    color: ${({ theme }) => theme.color.accent};
  }
`

const Period = styled.span`
  flex-shrink: 0;
  font-size: 14px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: ${({ theme }) => theme.color.text[3]};
`

const RoleMeta = styled.p`
  margin: ${({ theme }) => theme.space[1]} 0 ${({ theme }) => theme.space[4]};
  font-size: 14.5px;
  color: ${({ theme }) => theme.color.text[3]};
`

const Bullets = styled.ul`
  margin: 0 0 ${({ theme }) => theme.space[4]};
  padding-left: 1.2em;

  li {
    font-size: 15.5px;
    line-height: 1.7;
    color: ${({ theme }) => theme.color.text[2]};
    max-width: 70ch;
    text-wrap: pretty;
  }

  li + li {
    margin-top: ${({ theme }) => theme.space[2]};
  }

  li::marker {
    color: ${({ theme }) => theme.color.accent};
  }
`

const Row = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space[4]};
  padding: ${({ theme }) => theme.space[3]} 0;
  border-bottom: 1px solid ${({ theme }) => theme.color.border};

  &:last-child {
    border-bottom: none;
  }

  @media (max-width: 640px) {
    flex-direction: column;
    gap: ${({ theme }) => theme.space[1]};
  }
`

const RowMain = styled.div`
  font-size: 15.5px;
  font-weight: 500;
  color: ${({ theme }) => theme.color.text[1]};

  span {
    font-weight: 400;
    color: ${({ theme }) => theme.color.text[2]};
  }
`

const SkillRow = styled.div`
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: ${({ theme }) => theme.space[4]};
  padding: ${({ theme }) => theme.space[4]} 0;
  border-bottom: 1px solid ${({ theme }) => theme.color.border};

  &:last-child {
    border-bottom: none;
  }

  h3 {
    margin: 4px 0 0;
    font-size: 15px;
    font-weight: 700;
    color: ${({ theme }) => theme.color.text[1]};
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.space[3]};
  }
`

export function Resume() {
  const { t, lang } = useI18n()
  useDocumentMeta(t.meta.resumeTitle)

  return (
    <Page>
      <Container>
        <Sheet>
          <TopRow>
            <div>
              <Name>{t.resume.title}</Name>
              <Role>{t.resume.role}</Role>
            </div>
            <Button href={social.resume.url} download $variant="secondary">
              {t.resume.downloadPdf}
              <DownloadIcon />
            </Button>
          </TopRow>
          {lang !== 'en' && <LangNote>{t.resume.languageNote}</LangNote>}

          <Contacts>
            <div>
              <dt>{t.resume.location}</dt>
              <dd>{location}</dd>
            </div>
            <div>
              <dt>{t.resume.email}</dt>
              <dd>
                <a href={social.email.url}>{social.email.label}</a>
              </dd>
            </div>
            <div>
              <dt>{t.resume.linkedin}</dt>
              <dd>
                <a href={social.linkedin.url} target="_blank" rel="noreferrer">
                  {social.linkedin.label}
                  <span className="visually-hidden"> {t.a11y.opensInNewTab}</span>
                </a>
              </dd>
            </div>
            <div>
              <dt>{t.resume.github}</dt>
              <dd>
                <a href={social.github.url} target="_blank" rel="noreferrer">
                  {social.github.label}
                  <span className="visually-hidden"> {t.a11y.opensInNewTab}</span>
                </a>
              </dd>
            </div>
          </Contacts>

          <Summary lang="en">{summary}</Summary>

          <Block aria-labelledby="r-experience">
            <BlockTitle id="r-experience">{t.resume.experience}</BlockTitle>
            {experience.map((role) => (
              <RoleItem key={`${role.org}-${role.period}`} lang="en">
                <RoleHead>
                  <RoleTitle>
                    {role.title} <span>· {role.org}</span>
                  </RoleTitle>
                  <Period>{role.period}</Period>
                </RoleHead>
                <RoleMeta>{role.meta}</RoleMeta>
                <Bullets>
                  {role.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </Bullets>
                {role.stack && <TechTags tech={role.stack} label={t.project.techStack} />}
              </RoleItem>
            ))}
          </Block>

          <Block aria-labelledby="r-skills">
            <BlockTitle id="r-skills">{t.resume.skills}</BlockTitle>
            {skillGroups.map((group) => (
              <SkillRow key={group.category}>
                <h3>{t.stack.groups[group.category]}</h3>
                <TagList>
                  {group.skills.map((s) => (
                    <li key={s}>
                      <Tag $ai={group.category === 'ai'}>{s}</Tag>
                    </li>
                  ))}
                </TagList>
              </SkillRow>
            ))}
          </Block>

          <Block aria-labelledby="r-other" lang="en">
            <BlockTitle id="r-other" lang={HTML_LANG[lang]}>
              {t.resume.otherExperience}
            </BlockTitle>
            {otherExperience.map((item) => (
              <Row key={`${item.role}-${item.period}`}>
                <RowMain>
                  {item.role} <span>· {item.org}</span>
                </RowMain>
                <Period>{item.period}</Period>
              </Row>
            ))}
          </Block>

          <Block aria-labelledby="r-education" lang="en">
            <BlockTitle id="r-education" lang={HTML_LANG[lang]}>
              {t.resume.education}
            </BlockTitle>
            {education.map((item) => (
              <Row key={item.title}>
                <RowMain>
                  {item.title} <span>· {item.org}</span>
                </RowMain>
                <Period>{item.period}</Period>
              </Row>
            ))}
          </Block>

          <Block aria-labelledby="r-training" lang="en">
            <BlockTitle id="r-training" lang={HTML_LANG[lang]}>
              {t.resume.training}
            </BlockTitle>
            {training.map((item) => (
              <Row key={item.title}>
                <RowMain>
                  {item.title} <span>· {item.org}</span>
                </RowMain>
                <Period>{item.period}</Period>
              </Row>
            ))}
          </Block>
        </Sheet>
      </Container>
    </Page>
  )
}
