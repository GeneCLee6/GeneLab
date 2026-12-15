import styled, { keyframes } from 'styled-components'
import { Link } from 'react-router-dom'
import { Container, Section, SectionHead, SectionIntro, SectionTitle, sectionPadding } from '../components/layout/Section'
import { SectionEyebrow } from '../components/ui/SectionEyebrow'
import { Button } from '../components/ui/Button'
import { Tag, TagList } from '../components/ui/Tag'
import { Reveal } from '../components/ui/Reveal'
import { ArrowIcon, GitHubIcon, LinkedInIcon, MailIcon, PinIcon } from '../components/ui/icons'
import { ProjectCard } from '../components/project/ProjectCard'
import { ProjectRow } from '../components/project/ProjectRow'
import { RowList } from '../components/project/parts'
import { TechTags } from '../components/project/TechTags'
import { aiProjects, flagship, fullstackProjects } from '../data/projects'
import { projectLinks } from '../data/links'
import { learning, skillGroups } from '../data/skills'
import { social, location } from '../data/social'
import { site } from '../content/site'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

const newTab = <span className="visually-hidden"> {site.a11y.opensInNewTab}</span>

// ---- Hero ---------------------------------------------------------------

const Hero = styled.section`
  position: relative;
  overflow: hidden;
  isolation: isolate;
  border-bottom: 1px solid ${({ theme }) => theme.color.border};

  /* Faint grid, faded out towards the edges. */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -2;
    background-image:
      linear-gradient(${({ theme }) => theme.color.border} 1px, transparent 1px),
      linear-gradient(90deg, ${({ theme }) => theme.color.border} 1px, transparent 1px);
    background-size: 56px 56px;
    mask-image: radial-gradient(70% 80% at 60% 40%, #000 0%, transparent 75%);
    opacity: 0.7;
  }
`

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  align-items: end;
  gap: ${({ theme }) => theme.space[6]};
  min-height: min(840px, calc(100vh - ${({ theme }) => theme.headerHeight}));

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    min-height: 0;
    gap: 0;
  }
`

const HeroText = styled.div`
  align-self: center;
  padding: ${({ theme }) => theme.space[9]} 0;

  @media (max-width: 900px) {
    order: 2;
    padding: ${({ theme }) => theme.space[6]} 0 ${({ theme }) => theme.space[8]};
  }
`

// Copy below the name shares one measure, so the intro, the button row and
// the stats rule end on the same right edge.
const Measure = styled.div`
  max-width: 600px;
`

const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(79, 70, 229, 0.45); }
  70% { box-shadow: 0 0 0 8px rgba(79, 70, 229, 0); }
  100% { box-shadow: 0 0 0 0 rgba(79, 70, 229, 0); }
`

const Eyebrow = styled.p`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]};
  height: ${({ theme }) => theme.control.heightCompact};
  margin: 0 0 ${({ theme }) => theme.space[6]};
  padding: 0 ${({ theme }) => theme.space[4]} 0 ${({ theme }) => theme.space[3]};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: ${({ theme }) => theme.radius.pill};
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(8px);
  box-shadow: ${({ theme }) => theme.shadow.sm};
  font-size: ${({ theme }) => theme.type.small};
  font-weight: 500;
  color: ${({ theme }) => theme.color.text[2]};

  span {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({ theme }) => theme.color.accent};
    animation: ${pulse} 2.4s ease-out infinite;
  }
`

const Name = styled.h1`
  margin: 0;
  /* Optical alignment: pull the G's side bearing back to the shared edge. */
  margin-left: -0.04em;
  font-size: ${({ theme }) => theme.type.display};
  font-weight: 800;
  letter-spacing: -0.05em;
  line-height: 0.95;
  color: ${({ theme }) => theme.color.text[1]};
`

const Role = styled.p`
  margin: ${({ theme }) => theme.space[5]} 0 0;
  font-family: ${({ theme }) => theme.font.display};
  font-size: clamp(24px, 2.6vw, 36px);
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.2;
  color: ${({ theme }) => theme.color.text[1]};

  em {
    font-style: normal;
    background: ${({ theme }) => theme.gradient.accent};
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
`

const Intro = styled.p`
  margin: ${({ theme }) => theme.space[5]} 0 0;
  font-size: ${({ theme }) => theme.type.lede};
  line-height: 1.65;
  color: ${({ theme }) => theme.color.text[2]};
  text-wrap: pretty;
`

const Ctas = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space[3]};
  margin-top: ${({ theme }) => theme.space[6]};
`

const Stats = styled.dl`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${({ theme }) => theme.space[5]};
  margin: ${({ theme }) => theme.space[7]} 0 0;
  padding-top: ${({ theme }) => theme.space[5]};
  border-top: 1px solid ${({ theme }) => theme.color.border};

  dt {
    order: 2;
    font-size: ${({ theme }) => theme.type.small};
    line-height: 1.4;
    color: ${({ theme }) => theme.color.text[3]};
  }

  dd {
    order: 1;
    margin: 0 0 ${({ theme }) => theme.space[2]};
    font-family: ${({ theme }) => theme.font.display};
    font-size: clamp(32px, 3.4vw, 44px);
    font-weight: 800;
    letter-spacing: -0.04em;
    line-height: 1;
    color: ${({ theme }) => theme.color.text[1]};
  }

  div {
    display: flex;
    flex-direction: column;
  }

  @media (max-width: 480px) {
    gap: ${({ theme }) => theme.space[3]};
  }
`

// Portrait column: an arch of accent gradient behind a background-removed
// cut-out, bleeding off the bottom edge of the hero.
const PortraitCol = styled.div`
  position: relative;
  align-self: stretch;
  min-height: 600px;

  @media (max-width: 900px) {
    order: 1;
    min-height: 0;
    display: flex;
    justify-content: center;
    margin-top: ${({ theme }) => theme.space[6]};
  }
`

const Arch = styled.div`
  position: absolute;
  left: 50%;
  bottom: 0;
  transform: translateX(-50%);
  width: 92%;
  height: 78%;
  border-radius: 999px 999px 0 0;
  background:
    radial-gradient(70% 55% at 75% 15%, ${({ theme }) => theme.color.meshViolet}80 0%, transparent 70%),
    ${({ theme }) => theme.gradient.accent};
  box-shadow: 0 40px 120px -32px rgba(79, 70, 229, 0.5);

  /* Inner ring for depth. */
  &::after {
    content: '';
    position: absolute;
    inset: 16px 16px 0;
    border-radius: inherit;
    border: 1px solid rgba(255, 255, 255, 0.28);
    border-bottom: none;
  }
`

const portraitIn = keyframes`
  from { opacity: 0; transform: translate(-50%, 40px) scale(0.97); }
  to { opacity: 1; transform: translate(-50%, 0) scale(1); }
`

const Portrait = styled.img`
  animation: ${portraitIn} 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both;
  position: absolute;
  left: 50%;
  bottom: 0;
  transform: translateX(-50%);
  display: block;
  width: auto;
  height: 92%;
  max-width: none;
  object-fit: contain;
  filter: drop-shadow(0 20px 40px rgba(11, 13, 30, 0.22));
  /* The cut-out's sleeves end in straight vertical edges where the photo was
     cropped; fade the outer sides so no hard edge shows. */
  mask-image: linear-gradient(90deg, transparent 0%, #000 12%, #000 88%, transparent 100%);

  @media (max-width: 900px) {
    position: relative;
    left: auto;
    transform: none;
    height: auto;
    width: min(88vw, 420px);
    animation-name: none;
    mask-image: none;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

const NowCard = styled.div`
  position: absolute;
  left: 0;
  bottom: ${({ theme }) => theme.space[7]};
  z-index: 2;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[3]};
  padding: ${({ theme }) => `${theme.space[3]} ${theme.space[4]}`};
  border-radius: ${({ theme }) => theme.radius.md};
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(10px);
  border: 1px solid ${({ theme }) => theme.color.border};
  box-shadow: ${({ theme }) => theme.shadow.lg};
  font-size: ${({ theme }) => theme.type.caption};
  line-height: 1.4;
  color: ${({ theme }) => theme.color.text[2]};

  strong {
    display: block;
    font-size: ${({ theme }) => theme.type.small};
    color: ${({ theme }) => theme.color.text[1]};
  }

  i {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: ${({ theme }) => theme.radius.sm};
    background: ${({ theme }) => theme.color.accent};
    color: ${({ theme }) => theme.color.onAccent};
    font-style: normal;
    font-weight: 700;
    font-size: ${({ theme }) => theme.type.caption};
  }

  @media (max-width: 900px) {
    left: 50%;
    bottom: 20px;
    transform: translateX(-50%);
    white-space: nowrap;
  }
`

// ---- Flagship (the one dark section) -------------------------------------

const Dark = styled.section`
  position: relative;
  overflow: hidden;
  isolation: isolate;
  ${sectionPadding}
  background: ${({ theme }) => theme.color.dark.bg};
  color: ${({ theme }) => theme.color.dark.text1};

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    /* One indigo glow from the top right, the same hue as the accent. */
    background: radial-gradient(55% 60% at 85% 0%, rgba(79, 70, 229, 0.4) 0%, transparent 70%);
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background-image:
      linear-gradient(${({ theme }) => theme.color.dark.wash} 1px, transparent 1px),
      linear-gradient(90deg, ${({ theme }) => theme.color.dark.wash} 1px, transparent 1px);
    background-size: 56px 56px;
    mask-image: linear-gradient(180deg, #000 0%, transparent 80%);
  }
`

const FlagHead = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: ${({ theme }) => theme.space[8]};
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.space[6]};
  }
`

const FlagName = styled.h2`
  margin: 0 0 0 -0.03em;
  font-size: ${({ theme }) => theme.type.h1};
  font-weight: 800;
  letter-spacing: -0.045em;
  line-height: 1;
  color: ${({ theme }) => theme.color.dark.text1};
`

const FlagPitch = styled.p`
  margin: ${({ theme }) => theme.space[5]} 0 0;
  font-size: ${({ theme }) => theme.type.lede};
  line-height: 1.6;
  color: ${({ theme }) => theme.color.dark.text2};
  max-width: 52ch;
  text-wrap: pretty;
`

const Facts = styled.dl`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  margin: 0;
  border-radius: ${({ theme }) => theme.radius.lg};
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.color.dark.border};
  background: ${({ theme }) => theme.color.dark.border};

  div {
    padding: ${({ theme }) => theme.space[4]} ${({ theme }) => theme.space[5]};
    background: ${({ theme }) => theme.color.dark.surface};
  }

  dt {
    font-family: ${({ theme }) => theme.font.mono};
    font-size: ${({ theme }) => theme.type.eyebrow};
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: ${({ theme }) => theme.color.dark.text3};
  }

  dd {
    margin: ${({ theme }) => theme.space[2]} 0 0;
    font-size: ${({ theme }) => theme.type.body};
    font-weight: 500;
    line-height: 1.4;
    color: ${({ theme }) => theme.color.dark.text1};
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`

const FlowLabel = styled.p`
  margin: ${({ theme }) => theme.space[8]} 0 ${({ theme }) => theme.space[5]};
  font-family: ${({ theme }) => theme.font.mono};
  font-size: ${({ theme }) => theme.type.eyebrow};
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: ${({ theme }) => theme.color.dark.text3};

  @media (max-width: 760px) {
    margin-top: ${({ theme }) => theme.space[7]};
  }
`

const Flow = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: ${({ theme }) => theme.space[5]};
  counter-reset: step;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`

const Step = styled.li`
  position: relative;
  padding: ${({ theme }) => theme.space[5]};
  border-radius: ${({ theme }) => theme.radius.lg};
  border: 1px solid ${({ theme }) => theme.color.dark.border};
  background: ${({ theme }) => theme.color.dark.surface};
  counter-increment: step;
  transition: border-color 0.3s ease, transform 0.35s ${({ theme }) => theme.ease.out};

  &:hover {
    border-color: ${({ theme }) => theme.color.dark.borderStrong};
    transform: translateY(-3px);
  }

  &::before {
    content: '0' counter(step);
    display: block;
    margin-bottom: ${({ theme }) => theme.space[5]};
    font-family: ${({ theme }) => theme.font.mono};
    font-size: ${({ theme }) => theme.type.caption};
    line-height: 1;
    color: ${({ theme }) => theme.color.dark.accent};
  }

  /* Connector to the next step on wide screens. */
  &:not(:last-child)::after {
    content: '';
    position: absolute;
    /* Spans the 24px gap, level with the step number. */
    top: 30px;
    right: -25px;
    width: 24px;
    height: 1px;
    background: ${({ theme }) => theme.color.dark.borderStrong};
  }

  strong {
    display: block;
    font-family: ${({ theme }) => theme.font.display};
    font-size: ${({ theme }) => theme.type.h4};
    line-height: 1.3;
    letter-spacing: -0.02em;
    color: ${({ theme }) => theme.color.dark.text1};
  }

  span {
    display: block;
    margin-top: ${({ theme }) => theme.space[2]};
    font-size: ${({ theme }) => theme.type.small};
    line-height: 1.6;
    color: ${({ theme }) => theme.color.dark.text2};
  }

  @media (max-width: 900px) {
    &:not(:last-child)::after {
      display: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    &:hover {
      transform: none;
    }
  }
`

const FlagFoot = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space[5]};
  margin-top: ${({ theme }) => theme.space[7]};
  padding-top: ${({ theme }) => theme.space[6]};
  border-top: 1px solid ${({ theme }) => theme.color.dark.border};
`

const FlagCta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.space[4]};

  p {
    margin: 0;
    font-size: ${({ theme }) => theme.type.small};
    color: ${({ theme }) => theme.color.dark.text3};
  }
`

// ---- Work ---------------------------------------------------------------

// Featured AI work: three equal cards in one row, so titles, figures and
// action rows line up across the row (top and bottom).
const Bento = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${({ theme }) => theme.space[5]};
  list-style: none;
  margin: 0;
  padding: 0;

  > li > div {
    height: 100%;
  }

  @media (max-width: 1000px) {
    grid-template-columns: 1fr;
    max-width: 640px;
  }
`

// ---- Stack --------------------------------------------------------------

const StackGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: ${({ theme }) => theme.space[5]};

  @media (max-width: 1000px) {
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
    font-size: ${({ theme }) => theme.type.h4};
    font-weight: 700;
    letter-spacing: -0.02em;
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
    font-family: ${({ theme }) => theme.font.mono};
    font-size: ${({ theme }) => theme.type.eyebrow};
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: ${({ theme }) => theme.color.text[3]};
  }
`

// ---- About --------------------------------------------------------------

const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: ${({ theme }) => theme.space[8]};
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.space[6]};
  }
`

const Prose = styled.div`
  p {
    margin: 0 0 ${({ theme }) => theme.space[5]};
    font-size: ${({ theme }) => theme.type.lede};
    line-height: 1.7;
    color: ${({ theme }) => theme.color.text[2]};
    text-wrap: pretty;
  }

  p:first-child {
    font-size: 22px;
    line-height: 1.55;
    color: ${({ theme }) => theme.color.text[1]};
  }

  p:last-child {
    margin-bottom: 0;
  }
`

const ContactList = styled.ul`
  list-style: none;
  margin: ${({ theme }) => theme.space[6]} 0 0;
  padding: 0;
  border-top: 1px solid ${({ theme }) => theme.color.border};

  li {
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.space[3]};
    min-height: ${({ theme }) => theme.control.height};
    border-bottom: 1px solid ${({ theme }) => theme.color.border};
    font-size: ${({ theme }) => theme.type.body};
    color: ${({ theme }) => theme.color.text[2]};
    min-width: 0;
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
  useDocumentMeta(site.meta.homeTitle, site.meta.homeDescription)
  const f = flagship.copy

  return (
    <>
      <Hero aria-labelledby="hero-name">
        <Container>
          <HeroGrid>
            <HeroText>
              <Reveal>
                <Eyebrow>
                  <span aria-hidden="true" />
                  {site.hero.eyebrow}
                </Eyebrow>
              </Reveal>
              <Reveal delay={60}>
                <Name id="hero-name">{site.hero.name}</Name>
                <Role>
                  <em>AI Engineer</em> &amp; Full-Stack Developer
                </Role>
              </Reveal>
              <Measure>
              <Reveal delay={120}>
                <Intro>{site.hero.intro}</Intro>
              </Reveal>
              <Reveal delay={180}>
                <Ctas>
                  <Button as={Link} to="/#work">
                    {site.hero.viewWork}
                    <ArrowIcon />
                  </Button>
                  <Button as={Link} to="/resume" $variant="secondary">
                    {site.hero.resume}
                  </Button>
                  <Button href={social.github.url} target="_blank" rel="noreferrer" $variant="secondary">
                    <GitHubIcon />
                    {site.hero.github}
                    {newTab}
                  </Button>
                  <Button href={social.linkedin.url} target="_blank" rel="noreferrer" $variant="secondary">
                    <LinkedInIcon />
                    {site.hero.linkedin}
                    {newTab}
                  </Button>
                </Ctas>
              </Reveal>
              <Reveal delay={240}>
                <Stats>
                  {site.hero.stats.map((s) => (
                    <div key={s.label}>
                      <dt>{s.label}</dt>
                      <dd>{s.value}</dd>
                    </div>
                  ))}
                </Stats>
              </Reveal>
              </Measure>
            </HeroText>
            <PortraitCol>
              <Arch aria-hidden="true" />
              <Portrait
                src="/portrait-960.webp"
                srcSet="/portrait-560.webp 590w, /portrait-960.webp 1010w"
                sizes="(max-width: 900px) 88vw, 480px"
                width={1010}
                height={1146}
                alt={site.hero.portraitAlt}
                fetchPriority="high"
              />
              <NowCard>
                <i aria-hidden="true">AI</i>
                <span>
                  <strong>Now · OnCallOps</strong>
                  Multi-tenant AI voice agent
                </span>
              </NowCard>
            </PortraitCol>
          </HeroGrid>
        </Container>
      </Hero>

      <Dark id="work" aria-labelledby="flagship-title">
        <Container>
          <FlagHead>
            <Reveal>
              <SectionEyebrow $dark>{site.flagship.eyebrow}</SectionEyebrow>
              <FlagName id="flagship-title">{flagship.name}</FlagName>
              <FlagPitch>{f.pitch}</FlagPitch>
            </Reveal>
            {f.facts && (
              <Reveal delay={100}>
                <Facts>
                  {f.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </Facts>
              </Reveal>
            )}
          </FlagHead>

          <FlowLabel id="flow-label">{site.flagship.flowLabel}</FlowLabel>
          <Flow aria-labelledby="flow-label">
            {site.flagship.flow.map((step, i) => (
              <Step key={step.title}>
                <Reveal delay={i * 80}>
                  <strong>{step.title}</strong>
                  <span>{step.text}</span>
                </Reveal>
              </Step>
            ))}
          </Flow>

          <FlagFoot>
            <TechTags tech={flagship.tech} label={site.project.techStack} dark />
            <FlagCta>
              <p>{site.flagship.privateNote}</p>
              <Button as={Link} to={`/projects/${flagship.slug}`} $variant="inverse">
                {site.flagship.readCaseStudy}
                <ArrowIcon />
              </Button>
              {projectLinks.oncallops.live && (
                <Button href={projectLinks.oncallops.live} target="_blank" rel="noopener noreferrer" $variant="ghostDark">
                  {site.flagship.visitProduct}
                  <ArrowIcon />
                </Button>
              )}
            </FlagCta>
          </FlagFoot>
        </Container>
      </Dark>

      <Section aria-labelledby="ai-title">
        <Container>
          <Reveal>
            <SectionHead>
              <SectionEyebrow>{site.work.aiEyebrow}</SectionEyebrow>
              <SectionTitle id="ai-title">{site.work.aiTitle}</SectionTitle>
              <SectionIntro>{site.work.aiIntro}</SectionIntro>
            </SectionHead>
          </Reveal>
          <Bento>
            {aiProjects.map((p, i) => (
              <li key={p.slug}>
                <Reveal delay={i * 90}>
                  <ProjectCard project={p} />
                </Reveal>
              </li>
            ))}
          </Bento>
        </Container>
      </Section>

      <Section $band aria-labelledby="more-title">
        <Container>
          <Reveal>
            <SectionHead>
              <SectionEyebrow>{site.work.moreEyebrow}</SectionEyebrow>
              <SectionTitle id="more-title">{site.work.moreTitle}</SectionTitle>
              <SectionIntro>{site.work.moreIntro}</SectionIntro>
            </SectionHead>
          </Reveal>
          <Reveal delay={80}>
            <RowList>
              {fullstackProjects.map((p) => (
                <li key={p.slug}>
                  <ProjectRow project={p} />
                </li>
              ))}
            </RowList>
          </Reveal>
        </Container>
      </Section>

      <Section id="stack" aria-labelledby="stack-title">
        <Container>
          <Reveal>
            <SectionHead>
              <SectionEyebrow>{site.stack.eyebrow}</SectionEyebrow>
              <SectionTitle id="stack-title">{site.stack.title}</SectionTitle>
            </SectionHead>
          </Reveal>
          <Reveal delay={80}>
            <StackGrid>
              {skillGroups.map((group) => (
                <StackCard key={group.category}>
                  <h3>{site.stack.groups[group.category]}</h3>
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
              <h3>{site.stack.learning}</h3>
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

      <Section $band id="about" aria-labelledby="about-title">
        <Container>
          <AboutGrid>
            <Reveal>
              <SectionEyebrow>{site.about.eyebrow}</SectionEyebrow>
              <SectionTitle id="about-title">{site.about.title}</SectionTitle>
              <ContactList aria-label={site.about.contactTitle}>
                <li>
                  <PinIcon />
                  <span>
                    <span className="visually-hidden">{site.about.location}: </span>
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
            </Reveal>
            <Reveal delay={100}>
              <Prose>
                {site.about.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </Prose>
            </Reveal>
          </AboutGrid>
        </Container>
      </Section>
    </>
  )
}
