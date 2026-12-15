import styled, { keyframes } from 'styled-components'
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
  min-height: min(820px, calc(100vh - 68px));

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

const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(79, 70, 229, 0.45); }
  70% { box-shadow: 0 0 0 8px rgba(79, 70, 229, 0); }
  100% { box-shadow: 0 0 0 0 rgba(79, 70, 229, 0); }
`

const Eyebrow = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 ${({ theme }) => theme.space[6]};
  padding: 7px 16px 7px 12px;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: ${({ theme }) => theme.radius.pill};
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(8px);
  box-shadow: ${({ theme }) => theme.shadow.sm};
  font-size: 14px;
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
  font-size: clamp(56px, 9vw, 112px);
  font-weight: 800;
  letter-spacing: -0.045em;
  line-height: 0.92;
  color: ${({ theme }) => theme.color.text[1]};
`

const Role = styled.p`
  margin: ${({ theme }) => theme.space[5]} 0 0;
  font-family: ${({ theme }) => theme.font.display};
  font-size: clamp(24px, 3vw, 38px);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.15;
  color: ${({ theme }) => theme.color.text[1]};

  em {
    font-style: normal;
    background: linear-gradient(90deg, ${({ theme }) => theme.color.accent} 0%, #7c3aed 100%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
`

const Intro = styled.p`
  margin: ${({ theme }) => theme.space[5]} 0 0;
  font-size: 18.5px;
  line-height: 1.65;
  color: ${({ theme }) => theme.color.text[2]};
  max-width: 54ch;
  text-wrap: pretty;

  @media (max-width: 640px) {
    font-size: 17px;
  }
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
  max-width: 560px;

  dt {
    order: 2;
    font-size: 13.5px;
    line-height: 1.4;
    color: ${({ theme }) => theme.color.text[3]};
  }

  dd {
    order: 1;
    margin: 0 0 4px;
    font-family: ${({ theme }) => theme.font.display};
    font-size: clamp(34px, 4vw, 44px);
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
    radial-gradient(60% 50% at 30% 20%, ${({ theme }) => theme.color.meshCyan}aa 0%, transparent 70%),
    radial-gradient(70% 60% at 80% 30%, ${({ theme }) => theme.color.meshViolet} 0%, transparent 70%),
    linear-gradient(180deg, #6d63f0 0%, ${({ theme }) => theme.color.accent} 100%);
  box-shadow: 0 40px 120px -30px rgba(79, 70, 229, 0.55);

  /* Inner ring for depth. */
  &::after {
    content: '';
    position: absolute;
    inset: 18px 18px 0;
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
  filter: drop-shadow(0 20px 40px rgba(10, 11, 18, 0.25));

  @media (max-width: 900px) {
    position: relative;
    left: auto;
    transform: none;
    height: auto;
    width: min(88vw, 420px);
    animation-name: none;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

const NowCard = styled.div`
  position: absolute;
  left: -8px;
  bottom: 56px;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[3]};
  padding: 12px 16px;
  border-radius: ${({ theme }) => theme.radius.md};
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(10px);
  border: 1px solid ${({ theme }) => theme.color.border};
  box-shadow: ${({ theme }) => theme.shadow.lg};
  font-size: 13.5px;
  line-height: 1.35;
  color: ${({ theme }) => theme.color.text[2]};

  strong {
    display: block;
    font-size: 14.5px;
    color: ${({ theme }) => theme.color.text[1]};
  }

  i {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    border-radius: 10px;
    background: ${({ theme }) => theme.color.accent};
    color: ${({ theme }) => theme.color.onAccent};
    font-style: normal;
    font-weight: 700;
    font-size: 13px;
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
  padding: ${({ theme }) => theme.space[10]} 0;
  background: ${({ theme }) => theme.color.dark.bg};
  color: ${({ theme }) => theme.color.dark.text1};

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background:
      radial-gradient(50% 60% at 85% 0%, rgba(79, 70, 229, 0.45) 0%, transparent 70%),
      radial-gradient(40% 50% at 0% 100%, rgba(103, 232, 249, 0.12) 0%, transparent 70%);
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background-image:
      linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
    background-size: 56px 56px;
    mask-image: linear-gradient(180deg, #000 0%, transparent 80%);
  }

  @media (max-width: 760px) {
    padding: ${({ theme }) => theme.space[8]} 0;
  }
`

const FlagHead = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: ${({ theme }) => theme.space[8]};
  align-items: end;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.space[6]};
  }
`

const FlagName = styled.h2`
  margin: 0;
  font-size: clamp(52px, 8vw, 104px);
  font-weight: 800;
  letter-spacing: -0.055em;
  line-height: 0.95;
  color: ${({ theme }) => theme.color.dark.text1};
`

const FlagPitch = styled.p`
  margin: ${({ theme }) => theme.space[5]} 0 0;
  font-size: clamp(18px, 1.8vw, 21px);
  line-height: 1.55;
  color: ${({ theme }) => theme.color.dark.text2};
  max-width: 50ch;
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
    font-size: 11.5px;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: ${({ theme }) => theme.color.dark.text3};
  }

  dd {
    margin: 6px 0 0;
    font-size: 15px;
    font-weight: 500;
    line-height: 1.4;
    color: ${({ theme }) => theme.color.dark.text1};
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`

const FlowLabel = styled.p`
  margin: ${({ theme }) => theme.space[9]} 0 ${({ theme }) => theme.space[5]};
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 12.5px;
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
  gap: ${({ theme }) => theme.space[4]};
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
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.02) 100%);
  counter-increment: step;
  transition: border-color 0.3s ease, transform 0.35s ${({ theme }) => theme.ease.out};

  &:hover {
    border-color: rgba(139, 133, 255, 0.5);
    transform: translateY(-3px);
  }

  &::before {
    content: '0' counter(step);
    display: block;
    margin-bottom: ${({ theme }) => theme.space[5]};
    font-family: ${({ theme }) => theme.font.mono};
    font-size: 13px;
    color: ${({ theme }) => theme.color.dark.accent};
  }

  /* Connector to the next step on wide screens. */
  &:not(:last-child)::after {
    content: '';
    position: absolute;
    top: 30px;
    right: -17px;
    width: 18px;
    height: 1px;
    background: rgba(139, 133, 255, 0.6);
  }

  strong {
    display: block;
    font-family: ${({ theme }) => theme.font.display};
    font-size: 19px;
    letter-spacing: -0.02em;
    color: ${({ theme }) => theme.color.dark.text1};
  }

  span {
    display: block;
    margin-top: ${({ theme }) => theme.space[2]};
    font-size: 14.5px;
    line-height: 1.55;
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
    font-size: 14px;
    color: ${({ theme }) => theme.color.dark.text3};
  }
`

// ---- Work ---------------------------------------------------------------

const Bento = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.space[5]};
  list-style: none;
  margin: 0;
  padding: 0;

  > li > div {
    height: 100%;
  }

  > li:first-child {
    grid-column: 1 / -1;
  }

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`

const Grid4 = styled.ul`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: ${({ theme }) => theme.space[4]};
  list-style: none;
  margin: 0;
  padding: 0;

  > li > div {
    height: 100%;
  }

  @media (max-width: 1080px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`

const HeadRow = styled(SectionHead)`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space[6]};
  flex-wrap: wrap;

  ${SectionIntro} {
    margin: 0;
    max-width: 44ch;
  }
`

// ---- Stack --------------------------------------------------------------

const StackGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: ${({ theme }) => theme.space[4]};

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

  h3 {
    margin: 0 0 ${({ theme }) => theme.space[4]};
    font-size: 18px;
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
    font-size: 12.5px;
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
  gap: ${({ theme }) => theme.space[9]};
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.space[6]};
  }
`

const Prose = styled.div`
  p {
    margin: 0 0 ${({ theme }) => theme.space[5]};
    font-size: 18px;
    line-height: 1.75;
    color: ${({ theme }) => theme.color.text[2]};
    text-wrap: pretty;
  }

  p:first-child {
    font-size: 21px;
    line-height: 1.6;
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
    padding: ${({ theme }) => theme.space[3]} 0;
    border-bottom: 1px solid ${({ theme }) => theme.color.border};
    font-size: 15.5px;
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
            <HeadRow>
              <div>
                <SectionEyebrow>{site.work.aiEyebrow}</SectionEyebrow>
                <SectionTitle id="ai-title">{site.work.aiTitle}</SectionTitle>
              </div>
              <SectionIntro>{site.work.aiIntro}</SectionIntro>
            </HeadRow>
          </Reveal>
          <Bento>
            {aiProjects.map((p, i) => (
              <li key={p.slug}>
                <Reveal delay={i === 0 ? 0 : (i - 1) * 90}>
                  <ProjectCard project={p} size={i === 0 ? 'feature' : 'standard'} />
                </Reveal>
              </li>
            ))}
          </Bento>
        </Container>
      </Section>

      <Section $band aria-labelledby="more-title">
        <Container>
          <Reveal>
            <HeadRow>
              <div>
                <SectionEyebrow>{site.work.moreEyebrow}</SectionEyebrow>
                <SectionTitle id="more-title">{site.work.moreTitle}</SectionTitle>
              </div>
              <SectionIntro>{site.work.moreIntro}</SectionIntro>
            </HeadRow>
          </Reveal>
          <Grid4>
            {fullstackProjects.map((p, i) => (
              <li key={p.slug}>
                <Reveal delay={i * 70}>
                  <ProjectCard project={p} size="compact" />
                </Reveal>
              </li>
            ))}
          </Grid4>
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
