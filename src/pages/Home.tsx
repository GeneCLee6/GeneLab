import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { Container, Section, SectionHead, SectionIntro, SectionTitle } from '../components/layout/Section'
import { SectionEyebrow } from '../components/ui/SectionEyebrow'
import { Button } from '../components/ui/Button'
import { Tag, TagList } from '../components/ui/Tag'
import { Reveal } from '../components/ui/Reveal'
import { ArrowIcon, GitHubIcon, LinkedInIcon, MailIcon, PinIcon } from '../components/ui/icons'
import { ProjectCard } from '../components/project/ProjectCard'
import { TechTags } from '../components/project/TechTags'
import { aiProjects, flagship, fullstackProjects } from '../data/projects'
import { learning, skillGroups } from '../data/skills'
import { social, location } from '../data/social'
import { useI18n } from '../i18n/useI18n'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

// ---- Hero ---------------------------------------------------------------

const Hero = styled.section`
  padding: ${({ theme }) => theme.space[9]} 0 ${({ theme }) => theme.space[9]};
  background:
    radial-gradient(1000px 420px at 85% -10%, ${({ theme }) => theme.color.accentSoft} 0%, transparent 70%),
    ${({ theme }) => theme.color.bg};

  @media (max-width: 760px) {
    padding: ${({ theme }) => theme.space[7]} 0 ${({ theme }) => theme.space[8]};
  }
`

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: ${({ theme }) => theme.space[8]};

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.space[6]};
  }
`

const HeroText = styled.div`
  @media (max-width: 760px) {
    order: 2;
  }
`

const Eyebrow = styled.p`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]};
  margin: 0 0 ${({ theme }) => theme.space[5]};
  padding: 6px 14px 6px 10px;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.color.surface};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  font-size: 14px;
  font-weight: 500;
  color: ${({ theme }) => theme.color.text[2]};
`

// "Open to work" dot. Green would be a second accent, so it uses the one we have.
const Dot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({ theme }) => theme.color.accent};
  box-shadow: 0 0 0 3px ${({ theme }) => theme.color.accentSoft};
`

const Name = styled.h1`
  margin: 0;
  font-size: clamp(44px, 7vw, 76px);
  font-weight: 800;
  letter-spacing: -0.045em;
  line-height: 1;
  color: ${({ theme }) => theme.color.text[1]};
`

const Role = styled.p`
  margin: ${({ theme }) => theme.space[4]} 0 0;
  font-size: clamp(22px, 2.8vw, 30px);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.25;
  color: ${({ theme }) => theme.color.accent};

  html[lang^='zh'] & {
    letter-spacing: 0;
  }
`

const Intro = styled.p`
  margin: ${({ theme }) => theme.space[5]} 0 0;
  font-size: 18px;
  line-height: 1.7;
  color: ${({ theme }) => theme.color.text[2]};
  max-width: 58ch;
  text-wrap: pretty;

  @media (max-width: 640px) {
    font-size: 16.5px;
  }
`

const Ctas = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space[3]};
  margin-top: ${({ theme }) => theme.space[6]};
`

const AvatarWrap = styled.div`
  position: relative;
  width: clamp(200px, 24vw, 280px);
  aspect-ratio: 1;
  border-radius: 50%;
  padding: 6px;
  background: ${({ theme }) => theme.color.surface};
  box-shadow: ${({ theme }) => theme.shadow.lg};
  border: 1px solid ${({ theme }) => theme.color.border};

  img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
  }

  @media (max-width: 760px) {
    width: 132px;
    padding: 4px;
  }
`

// ---- Flagship -----------------------------------------------------------

const FlagshipCard = styled.article`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.md};
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`

const FlagshipMain = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[4]};
  padding: ${({ theme }) => theme.space[7]};

  @media (max-width: 640px) {
    padding: ${({ theme }) => theme.space[5]};
  }
`

const Badge = styled.span`
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]};
  padding: 5px 12px;
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.color.accent};
  color: ${({ theme }) => theme.color.onAccent};
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.01em;
`

const FlagshipName = styled.h3`
  margin: 0;
  font-size: clamp(30px, 3.6vw, 40px);
  font-weight: 800;
  letter-spacing: -0.035em;
  line-height: 1.1;
  color: ${({ theme }) => theme.color.text[1]};
`

const FlagshipPitch = styled.p`
  margin: 0;
  font-size: 17px;
  line-height: 1.65;
  color: ${({ theme }) => theme.color.text[2]};
  text-wrap: pretty;
`

const Facts = styled.dl`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.space[4]} ${({ theme }) => theme.space[5]};
  margin: ${({ theme }) => theme.space[2]} 0;
  padding: ${({ theme }) => theme.space[5]} 0;
  border-top: 1px solid ${({ theme }) => theme.color.border};
  border-bottom: 1px solid ${({ theme }) => theme.color.border};

  dt {
    font-size: 12.5px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: ${({ theme }) => theme.color.text[3]};
  }

  dd {
    margin: 2px 0 0;
    font-size: 14.5px;
    font-weight: 500;
    color: ${({ theme }) => theme.color.text[1]};
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`

const FlagshipFoot = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.space[4]};
  margin-top: ${({ theme }) => theme.space[2]};
`

const PrivateNote = styled.p`
  margin: 0;
  font-size: 13.5px;
  color: ${({ theme }) => theme.color.text[3]};
`

const FlowPanel = styled.div`
  padding: ${({ theme }) => theme.space[7]};
  background:
    radial-gradient(circle at 1px 1px, ${({ theme }) => theme.color.accentBorder} 1px, transparent 0) 0 0 / 20px 20px,
    ${({ theme }) => theme.color.accentSoft};
  border-left: 1px solid ${({ theme }) => theme.color.border};

  @media (max-width: 900px) {
    border-left: none;
    border-top: 1px solid ${({ theme }) => theme.color.border};
  }

  @media (max-width: 640px) {
    padding: ${({ theme }) => theme.space[5]};
  }
`

const FlowLabel = styled.p`
  margin: 0 0 ${({ theme }) => theme.space[4]};
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.color.accentHover};
`

const Flow = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[3]};
  counter-reset: step;
`

const Step = styled.li`
  position: relative;
  display: grid;
  grid-template-columns: 32px 1fr;
  gap: ${({ theme }) => theme.space[3]};
  padding: ${({ theme }) => theme.space[4]};
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.accentBorder};
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  counter-increment: step;

  &::before {
    content: counter(step);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: ${({ theme }) => theme.color.accent};
    color: ${({ theme }) => theme.color.onAccent};
    font-size: 13px;
    font-weight: 700;
  }

  strong {
    display: block;
    font-size: 15px;
    color: ${({ theme }) => theme.color.text[1]};
  }

  span {
    display: block;
    font-size: 13.5px;
    line-height: 1.5;
    color: ${({ theme }) => theme.color.text[2]};
  }
`

// ---- Work grid ----------------------------------------------------------

const Group = styled.div`
  & + & {
    margin-top: ${({ theme }) => theme.space[8]};
  }
`

const GroupHead = styled.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space[2]} ${({ theme }) => theme.space[4]};
  margin-bottom: ${({ theme }) => theme.space[5]};
  padding-bottom: ${({ theme }) => theme.space[4]};
  border-bottom: 1px solid ${({ theme }) => theme.color.border};
`

const GroupTitle = styled.h3`
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.015em;
  color: ${({ theme }) => theme.color.text[1]};
`

const GroupText = styled.p`
  margin: 0;
  font-size: 15px;
  color: ${({ theme }) => theme.color.text[3]};
`

const Grid = styled.ul<{ $cols: number; $compact?: boolean }>`
  display: grid;
  grid-template-columns: repeat(${({ $cols }) => $cols}, minmax(0, 1fr));
  gap: ${({ theme, $compact }) => ($compact ? theme.space[4] : theme.space[5])};
  list-style: none;
  margin: 0;
  padding: 0;

  > li > div {
    height: 100%;
  }

  @media (max-width: 980px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

// ---- Stack --------------------------------------------------------------

const StackGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: ${({ theme }) => theme.space[4]};

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`

const StackCard = styled.div`
  height: 100%;
  padding: ${({ theme }) => theme.space[5]};
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.sm};

  h3 {
    margin: 0 0 ${({ theme }) => theme.space[4]};
    font-size: 16px;
    font-weight: 700;
    color: ${({ theme }) => theme.color.text[1]};
  }
`

const LearningRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.space[3]};
  margin-top: ${({ theme }) => theme.space[6]};

  h3 {
    margin: 0;
    font-size: 14.5px;
    font-weight: 600;
    color: ${({ theme }) => theme.color.text[3]};
  }
`

// ---- About --------------------------------------------------------------

const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);
  gap: ${({ theme }) => theme.space[8]};
  align-items: start;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.space[6]};
  }
`

const Prose = styled.div`
  p {
    margin: 0 0 ${({ theme }) => theme.space[4]};
    font-size: 17px;
    line-height: 1.75;
    color: ${({ theme }) => theme.color.text[2]};
    max-width: 64ch;
    text-wrap: pretty;
  }

  p:last-child {
    margin-bottom: 0;
  }
`

const ContactCard = styled.div`
  padding: ${({ theme }) => theme.space[6]};
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.md};

  h3 {
    margin: 0 0 ${({ theme }) => theme.space[4]};
    font-size: 18px;
    font-weight: 700;
  }
`

const ContactList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;

  li {
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.space[3]};
    padding: ${({ theme }) => theme.space[3]} 0;
    border-bottom: 1px solid ${({ theme }) => theme.color.border};
    font-size: 15px;
    color: ${({ theme }) => theme.color.text[2]};
    min-width: 0;
  }

  li:last-child {
    border-bottom: none;
  }

  svg {
    flex-shrink: 0;
    color: ${({ theme }) => theme.color.text[3]};
  }

  a {
    overflow-wrap: anywhere;
  }
`

export function Home() {
  const { t, lang } = useI18n()
  useDocumentMeta(t.meta.homeTitle, t.meta.homeDescription)
  const f = flagship.copy[lang]
  const newTab = <span className="visually-hidden"> {t.a11y.opensInNewTab}</span>

  return (
    <>
      <Hero aria-labelledby="hero-name">
        <Container>
          <HeroGrid>
            <HeroText>
              <Reveal>
                <Eyebrow>
                  <Dot aria-hidden="true" />
                  {t.hero.eyebrow}
                </Eyebrow>
              </Reveal>
              <Reveal delay={60}>
                <Name id="hero-name">{t.hero.name}</Name>
                <Role>{t.hero.role}</Role>
              </Reveal>
              <Reveal delay={120}>
                <Intro>{t.hero.intro}</Intro>
              </Reveal>
              <Reveal delay={180}>
                <Ctas>
                  <Button as={Link} to="/#work">
                    {t.hero.viewWork}
                    <ArrowIcon />
                  </Button>
                  <Button as={Link} to="/resume" $variant="secondary">
                    {t.hero.resume}
                  </Button>
                  <Button href={social.github.url} target="_blank" rel="noreferrer" $variant="secondary">
                    <GitHubIcon />
                    {t.hero.github}
                    {newTab}
                  </Button>
                  <Button href={social.linkedin.url} target="_blank" rel="noreferrer" $variant="secondary">
                    <LinkedInIcon />
                    {t.hero.linkedin}
                    {newTab}
                  </Button>
                </Ctas>
              </Reveal>
            </HeroText>
            <Reveal>
              <AvatarWrap>
                <img src="/avatar-400.jpg" alt={t.hero.avatarAlt} width={400} height={400} fetchPriority="high" />
              </AvatarWrap>
            </Reveal>
          </HeroGrid>
        </Container>
      </Hero>

      <Section $band id="work" aria-labelledby="flagship-title">
        <Container>
          <SectionHead>
            <Reveal>
              <SectionEyebrow>{t.flagship.eyebrow}</SectionEyebrow>
              <SectionTitle id="flagship-title">{t.flagship.title}</SectionTitle>
            </Reveal>
          </SectionHead>
          <Reveal delay={80}>
            <FlagshipCard>
              <FlagshipMain>
                <Badge>{f.category}</Badge>
                <FlagshipName>{flagship.name}</FlagshipName>
                <FlagshipPitch>{f.pitch}</FlagshipPitch>
                {f.facts && (
                  <Facts>
                    {f.facts.map((fact) => (
                      <div key={fact.label}>
                        <dt>{fact.label}</dt>
                        <dd>{fact.value}</dd>
                      </div>
                    ))}
                  </Facts>
                )}
                <TechTags tech={flagship.tech} label={t.project.techStack} />
                <FlagshipFoot>
                  <Button as={Link} to={`/projects/${flagship.slug}`}>
                    {t.flagship.readCaseStudy}
                    <ArrowIcon />
                  </Button>
                  <PrivateNote>{t.flagship.privateNote}</PrivateNote>
                </FlagshipFoot>
              </FlagshipMain>
              <FlowPanel>
                <FlowLabel id="flow-label">{t.flagship.flowLabel}</FlowLabel>
                <Flow aria-labelledby="flow-label">
                  {t.flagship.flow.map((step) => (
                    <Step key={step.title}>
                      <div>
                        <strong>{step.title}</strong>
                        <span>{step.text}</span>
                      </div>
                    </Step>
                  ))}
                </Flow>
              </FlowPanel>
            </FlagshipCard>
          </Reveal>
        </Container>
      </Section>

      <Section aria-labelledby="projects-title">
        <Container>
          <SectionHead>
            <Reveal>
              <SectionEyebrow>{t.work.eyebrow}</SectionEyebrow>
              <SectionTitle id="projects-title">{t.work.title}</SectionTitle>
              <SectionIntro>{t.work.intro}</SectionIntro>
            </Reveal>
          </SectionHead>

          <Group>
            <GroupHead>
              <GroupTitle>{t.work.aiGroup}</GroupTitle>
              <GroupText>{t.work.aiGroupText}</GroupText>
            </GroupHead>
            <Grid $cols={3}>
              {aiProjects.map((p, i) => (
                <li key={p.slug}>
                  <Reveal delay={i * 70}>
                    <ProjectCard project={p} />
                  </Reveal>
                </li>
              ))}
            </Grid>
          </Group>

          <Group>
            <GroupHead>
              <GroupTitle>{t.work.fullstackGroup}</GroupTitle>
              <GroupText>{t.work.fullstackGroupText}</GroupText>
            </GroupHead>
            <Grid $cols={4} $compact>
              {fullstackProjects.map((p, i) => (
                <li key={p.slug}>
                  <Reveal delay={i * 60}>
                    <ProjectCard project={p} compact />
                  </Reveal>
                </li>
              ))}
            </Grid>
          </Group>
        </Container>
      </Section>

      <Section $band id="stack" aria-labelledby="stack-title">
        <Container>
          <SectionHead>
            <Reveal>
              <SectionEyebrow>{t.stack.eyebrow}</SectionEyebrow>
              <SectionTitle id="stack-title">{t.stack.title}</SectionTitle>
            </Reveal>
          </SectionHead>
          <Reveal delay={80}>
            <StackGrid>
              {skillGroups.map((group) => (
                <StackCard key={group.category}>
                  <h3>{t.stack.groups[group.category]}</h3>
                  <TagList>
                    {group.skills.map((s) => (
                      <li key={s}>
                        <Tag $ai={group.category === 'ai'}>{s}</Tag>
                      </li>
                    ))}
                  </TagList>
                </StackCard>
              ))}
            </StackGrid>
            <LearningRow>
              <h3>{t.stack.learning}</h3>
              <TagList>
                {learning.map((item) => (
                  <li key={item}>
                    <Tag $status>{item}</Tag>
                  </li>
                ))}
              </TagList>
            </LearningRow>
          </Reveal>
        </Container>
      </Section>

      <Section id="about" aria-labelledby="about-title">
        <Container>
          <SectionHead>
            <Reveal>
              <SectionEyebrow>{t.about.eyebrow}</SectionEyebrow>
              <SectionTitle id="about-title">{t.about.title}</SectionTitle>
            </Reveal>
          </SectionHead>
          <AboutGrid>
            <Reveal delay={60}>
              <Prose>
                {t.about.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </Prose>
            </Reveal>
            <Reveal delay={120}>
              <ContactCard>
                <h3>{t.about.contactTitle}</h3>
                <ContactList>
                  <li>
                    <PinIcon />
                    <span>
                      <span className="visually-hidden">{t.about.location}: </span>
                      {location}
                    </span>
                  </li>
                  <li>
                    <MailIcon />
                    <a href={social.email.url}>{social.email.label}</a>
                  </li>
                  <li>
                    <LinkedInIcon />
                    <a href={social.linkedin.url} target="_blank" rel="noreferrer">
                      {social.linkedin.label}
                      {newTab}
                    </a>
                  </li>
                  <li>
                    <GitHubIcon />
                    <a href={social.github.url} target="_blank" rel="noreferrer">
                      {social.github.label}
                      {newTab}
                    </a>
                  </li>
                </ContactList>
              </ContactCard>
            </Reveal>
          </AboutGrid>
        </Container>
      </Section>
    </>
  )
}
