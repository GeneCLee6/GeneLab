import styled, { keyframes } from 'styled-components'
import { Link } from 'react-router-dom'
import { Container, Section, SectionHead, SectionIntro, SectionTitle } from '../components/layout/Section'
import { SectionMark } from '../components/layout/SectionMark'
import { Button } from '../components/ui/Button'
import { Tag, TagList } from '../components/ui/Tag'
import { Reveal } from '../components/ui/Reveal'
import { Emph } from '../components/ui/Emph'
import { PromptLine } from '../components/ui/PromptLine'
import { ArrowIcon, GitHubIcon, LinkedInIcon, MailIcon, PinIcon } from '../components/ui/icons'
import { ProjectCard } from '../components/project/ProjectCard'
import { ProjectMedia } from '../components/project/ProjectMedia'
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

  /* Faint dot grid — a sheet of graph paper, or a field of tokens — fading
     out towards the left where the type sits. */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background-image: radial-gradient(${({ theme }) => theme.color.borderStrong} 1px, transparent 1px);
    background-size: 22px 22px;
    mask-image: radial-gradient(60% 75% at 78% 45%, #000 0%, transparent 80%);
    opacity: 0.75;
  }
`

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: ${({ theme }) => theme.space[8]};
  align-items: end;
  padding: ${({ theme }) => theme.space[8]} 0 0;

  @media (max-width: 1100px) {
    gap: ${({ theme }) => theme.space[6]};
  }

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 0;
    padding-top: ${({ theme }) => theme.space[6]};
  }
`

const HeroText = styled.div`
  align-self: center;
  padding-bottom: ${({ theme }) => theme.space[9]};

  @media (max-width: 900px) {
    order: 2;
    padding: ${({ theme }) => theme.space[7]} 0 ${({ theme }) => theme.space[8]};
  }

  /* Phones: the name comes first, the portrait follows. */
  @media (max-width: 720px) {
    order: 1;
    padding: ${({ theme }) => theme.space[2]} 0 ${({ theme }) => theme.space[7]};
  }
`

const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(79, 70, 229, 0.45); }
  70% { box-shadow: 0 0 0 7px rgba(79, 70, 229, 0); }
  100% { box-shadow: 0 0 0 0 rgba(79, 70, 229, 0); }
`

const Eyebrow = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 ${({ theme }) => theme.space[5]};
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({ theme }) => theme.color.text[2]};

  span {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({ theme }) => theme.color.accent};
    animation: ${pulse} 2.4s ease-out infinite;
  }
`

const Name = styled.h1`
  margin: 0;
  font-size: clamp(64px, 9.5vw, 144px);
  font-weight: 330;
  letter-spacing: -0.04em;
  line-height: 0.88;
  color: ${({ theme }) => theme.color.text[1]};
  /* Optical size pinned to the display cut, whatever the rendered size. */
  font-variation-settings: 'opsz' 144;
`

const Statement = styled.p`
  margin: ${({ theme }) => theme.space[5]} 0 0;
  max-width: 30ch;
  font-family: ${({ theme }) => theme.font.display};
  font-size: clamp(24px, 2.6vw, 36px);
  font-weight: 350;
  letter-spacing: -0.015em;
  line-height: 1.18;
  color: ${({ theme }) => theme.color.text[1]};
  text-wrap: balance;

  em {
    color: ${({ theme }) => theme.color.accent};
  }
`

const Intro = styled.p`
  margin: ${({ theme }) => theme.space[5]} 0 0;
  font-size: 17px;
  line-height: 1.65;
  color: ${({ theme }) => theme.color.text[2]};
  max-width: 56ch;
  text-wrap: pretty;

  @media (max-width: 640px) {
    font-size: 16px;
  }
`

const Ctas = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.space[3]};
  margin-top: ${({ theme }) => theme.space[6]};
`

// Quiet text links after the two real buttons.
const TextLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 6px;
  font-size: 15px;
  font-weight: 500;
  color: ${({ theme }) => theme.color.text[1]};
  text-decoration: underline;
  text-decoration-color: ${({ theme }) => theme.color.borderStrong};
  text-underline-offset: 5px;
  transition: text-decoration-color 0.18s ease, color 0.18s ease;

  &:hover {
    color: ${({ theme }) => theme.color.accent};
    text-decoration-color: currentColor;
  }
`

const Stats = styled.dl`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin: ${({ theme }) => theme.space[7]} 0 0;
  max-width: 600px;
  border-top: 1px solid ${({ theme }) => theme.color.text[1]};

  div {
    display: flex;
    flex-direction: column;
    padding: ${({ theme }) => theme.space[3]} ${({ theme }) => theme.space[4]} 0 0;
  }

  div + div {
    padding-left: ${({ theme }) => theme.space[4]};
    border-left: 1px solid ${({ theme }) => theme.color.border};
  }

  dt {
    order: 2;
    font-family: ${({ theme }) => theme.font.mono};
    font-size: 11.5px;
    line-height: 1.45;
    color: ${({ theme }) => theme.color.text[3]};
  }

  dd {
    order: 1;
    margin: 0 0 6px;
    font-family: ${({ theme }) => theme.font.display};
    font-size: clamp(40px, 4vw, 56px);
    font-weight: 330;
    line-height: 1;
    color: ${({ theme }) => theme.color.text[1]};
  }
`

// Portrait column: a paper plate exactly as wide as the cut-out, so the
// photo's straight left, right and bottom edges sit on the plate's own edges
// and never read as a cut. The image keeps its natural 1010:1146 ratio.
const PortraitCol = styled.figure`
  position: relative;
  margin: 0;
  justify-self: end;
  width: 100%;
  max-width: 480px;

  @media (max-width: 900px) {
    order: 1;
    justify-self: center;
    max-width: 400px;
  }

  @media (max-width: 720px) {
    order: 2;
    max-width: 240px;
  }
`

const Plate = styled.div`
  position: relative;
  overflow: hidden;
  padding-top: 9%;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-bottom: none;
  border-radius: 240px 240px 0 0;
  background:
    radial-gradient(70% 55% at 50% 38%, ${({ theme }) => theme.color.accentSoft} 0%, transparent 75%),
    ${({ theme }) => theme.color.band};
`

const portraitIn = keyframes`
  from { opacity: 0; transform: translateY(28px); }
  to { opacity: 1; transform: none; }
`

const Portrait = styled.img`
  display: block;
  width: 100%;
  height: auto;
  animation: ${portraitIn} 1.1s cubic-bezier(0.16, 1, 0.3, 1) 0.15s both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

const Caption = styled.figcaption`
  display: flex;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space[3]};
  padding: 10px 0 14px;
  border-top: 1px solid ${({ theme }) => theme.color.text[1]};
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 11.5px;
  letter-spacing: 0.04em;
  color: ${({ theme }) => theme.color.text[3]};
`

// The "model card": a few facts in a spec-sheet layout, overlapping the plate.
// The positioned box is the Reveal wrapper itself, so its entrance transform
// never changes what the card is positioned against.
const CardSlot = styled(Reveal)`
  position: absolute;
  left: -56px;
  bottom: 88px;
  z-index: 2;
  width: 272px;

  @media (max-width: 1100px) {
    left: -24px;
  }

  @media (max-width: 900px) {
    left: auto;
    right: -12px;
    bottom: 64px;
    width: 236px;
  }

  @media (max-width: 480px) {
    display: none;
  }
`

const ModelCard = styled.div`
  border: 1px solid ${({ theme }) => theme.color.borderStrong};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.color.surface};
  box-shadow: ${({ theme }) => theme.shadow.lg};
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 11.5px;
  line-height: 1.45;

  p {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 0;
    padding: 8px 12px;
    border-bottom: 1px solid ${({ theme }) => theme.color.border};
    color: ${({ theme }) => theme.color.text[1]};
    font-weight: 500;
  }

  p span {
    display: inline-flex;
    gap: 4px;
  }

  p i {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({ theme }) => theme.color.border};
  }

  p i:first-child {
    background: ${({ theme }) => theme.color.accent};
  }

  dl {
    margin: 0;
    padding: 8px 12px 10px;
  }

  dl div {
    display: grid;
    grid-template-columns: 48px 1fr;
    gap: 8px;
    padding: 3px 0;
  }

  dt {
    color: ${({ theme }) => theme.color.text[3]};
  }

  dd {
    margin: 0;
    color: ${({ theme }) => theme.color.text[1]};
  }
`

// ---- Flagship -------------------------------------------------------------

const FlagGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: ${({ theme }) => theme.space[8]};
  align-items: start;

  @media (max-width: 1000px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.space[7]};
  }
`

const FlagEyebrow = styled.p`
  margin: 0 0 ${({ theme }) => theme.space[4]};
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({ theme }) => theme.color.accent};
`

const FlagName = styled.h2`
  margin: 0;
  font-size: clamp(60px, 8.4vw, 128px);
  font-weight: 330;
  letter-spacing: -0.04em;
  line-height: 0.9;
  font-variation-settings: 'opsz' 144;
  color: ${({ theme }) => theme.color.text[1]};
`

const FlagPitch = styled.p`
  margin: ${({ theme }) => theme.space[5]} 0 0;
  font-family: ${({ theme }) => theme.font.display};
  font-size: clamp(20px, 1.8vw, 24px);
  font-weight: 350;
  line-height: 1.4;
  color: ${({ theme }) => theme.color.text[1]};
  max-width: 34ch;
  text-wrap: pretty;
`

// Spec-sheet facts: mono label, value, hairline between rows.
const Facts = styled.dl`
  margin: ${({ theme }) => theme.space[6]} 0 0;
  border-top: 1px solid ${({ theme }) => theme.color.text[1]};

  div {
    display: grid;
    grid-template-columns: 96px 1fr;
    gap: ${({ theme }) => theme.space[4]};
    padding: 11px 0;
    border-bottom: 1px solid ${({ theme }) => theme.color.borderStrong};
  }

  dt {
    font-family: ${({ theme }) => theme.font.mono};
    font-size: 11.5px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    line-height: 1.9;
    color: ${({ theme }) => theme.color.text[3]};
  }

  dd {
    margin: 0;
    font-size: 15px;
    font-weight: 500;
    line-height: 1.5;
    color: ${({ theme }) => theme.color.text[1]};
  }
`

const FlagCta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.space[3]};
  margin-top: ${({ theme }) => theme.space[6]};
`

const Note = styled.p`
  margin: ${({ theme }) => theme.space[3]} 0 0;
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 12px;
  color: ${({ theme }) => theme.color.text[3]};
`

const FlagFigure = styled.figure`
  margin: 0;

  > div {
    aspect-ratio: 16 / 10;
    overflow: hidden;
    border: 1px solid ${({ theme }) => theme.color.borderStrong};
    border-radius: ${({ theme }) => theme.radius.lg};
    box-shadow: ${({ theme }) => theme.shadow.lg};
    background: ${({ theme }) => theme.color.surface};
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top left;
  }

  figcaption {
    margin-top: ${({ theme }) => theme.space[3]};
    font-family: ${({ theme }) => theme.font.mono};
    font-size: 11.5px;
    letter-spacing: 0.04em;
    color: ${({ theme }) => theme.color.text[3]};
  }
`

const FlowLabel = styled.p`
  margin: ${({ theme }) => theme.space[9]} 0 ${({ theme }) => theme.space[4]};
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({ theme }) => theme.color.text[1]};

  @media (max-width: 760px) {
    margin-top: ${({ theme }) => theme.space[7]};
  }
`

// The four steps of a call as a pipeline: columns between hairlines, each
// with a mono step number and an arrow to the next.
const Flow = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid ${({ theme }) => theme.color.text[1]};
  border-bottom: 1px solid ${({ theme }) => theme.color.borderStrong};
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
  padding: ${({ theme }) => theme.space[5]} ${({ theme }) => theme.space[5]} ${({ theme }) => theme.space[6]};
  counter-increment: step;

  & + & {
    border-left: 1px solid ${({ theme }) => theme.color.borderStrong};
  }

  &::before {
    content: '0' counter(step);
    display: block;
    margin-bottom: ${({ theme }) => theme.space[5]};
    font-family: ${({ theme }) => theme.font.mono};
    font-size: 12px;
    color: ${({ theme }) => theme.color.accent};
  }

  /* Arrow to the next step on wide screens. */
  &:not(:last-child)::after {
    content: '→';
    position: absolute;
    top: 20px;
    right: 16px;
    font-family: ${({ theme }) => theme.font.mono};
    font-size: 13px;
    color: ${({ theme }) => theme.color.text[3]};
  }

  strong {
    display: block;
    font-family: ${({ theme }) => theme.font.display};
    font-size: 22px;
    font-weight: 400;
    letter-spacing: -0.01em;
    line-height: 1.2;
    color: ${({ theme }) => theme.color.text[1]};
  }

  span {
    display: block;
    margin-top: ${({ theme }) => theme.space[2]};
    font-size: 14.5px;
    line-height: 1.55;
    color: ${({ theme }) => theme.color.text[2]};
  }

  @media (max-width: 900px) {
    &:nth-child(3) {
      border-left: none;
    }

    &:nth-child(n + 3) {
      border-top: 1px solid ${({ theme }) => theme.color.borderStrong};
    }

    &:not(:last-child)::after {
      display: none;
    }
  }

  @media (max-width: 520px) {
    & + & {
      border-left: none;
      border-top: 1px solid ${({ theme }) => theme.color.borderStrong};
    }
  }
`

const FlagTags = styled.div`
  margin-top: ${({ theme }) => theme.space[5]};
`

// ---- Work ---------------------------------------------------------------

const HeadRow = styled(SectionHead)`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space[6]};
  flex-wrap: wrap;

  ${SectionIntro} {
    margin: 0;
    max-width: 42ch;
  }
`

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

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`

// ---- Stack --------------------------------------------------------------

// A spec table: serif group name on the left, chips on the right.
const StackTable = styled.div`
  border-top: 1px solid ${({ theme }) => theme.color.text[1]};
`

const StackRow = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);
  gap: ${({ theme }) => theme.space[5]};
  align-items: baseline;
  padding: ${({ theme }) => theme.space[5]} 0;
  border-bottom: 1px solid ${({ theme }) => theme.color.border};

  h3 {
    margin: 0;
    display: flex;
    align-items: baseline;
    gap: ${({ theme }) => theme.space[3]};
    font-size: 24px;
    font-weight: 400;
    letter-spacing: -0.01em;
    color: ${({ theme }) => theme.color.text[1]};
  }

  h3 small {
    font-family: ${({ theme }) => theme.font.mono};
    font-size: 11.5px;
    color: ${({ theme }) => theme.color.text[3]};
  }

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.space[3]};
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
    font-size: 17px;
    line-height: 1.75;
    color: ${({ theme }) => theme.color.text[2]};
    text-wrap: pretty;
  }

  /* Opening paragraph as a serif lede. */
  p:first-child {
    font-family: ${({ theme }) => theme.font.display};
    font-size: clamp(21px, 1.9vw, 25px);
    font-weight: 350;
    line-height: 1.5;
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
  border-top: 1px solid ${({ theme }) => theme.color.text[1]};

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
  const h = site.hero

  return (
    <>
      <Hero aria-labelledby="hero-name">
        <Container>
          <HeroGrid>
            <HeroText>
              <Reveal>
                <Eyebrow>
                  <span aria-hidden="true" />
                  {h.eyebrow}
                </Eyebrow>
                <Name id="hero-name">{h.name}</Name>
              </Reveal>
              <Reveal delay={90}>
                <Statement>
                  <Emph text={h.statement} />
                </Statement>
              </Reveal>
              <Reveal delay={180}>
                <PromptLine label={h.prompt.label} question={h.prompt.question} answer={h.prompt.answer} />
                <Intro>{h.intro}</Intro>
              </Reveal>
              <Reveal delay={260}>
                <Ctas>
                  <Button as={Link} to="/#work">
                    {h.viewWork}
                    <ArrowIcon />
                  </Button>
                  <Button as={Link} to="/resume" $variant="secondary">
                    {h.resume}
                  </Button>
                  <TextLink href={social.github.url} target="_blank" rel="noreferrer">
                    <GitHubIcon size={16} />
                    {h.github}
                    {newTab}
                  </TextLink>
                  <TextLink href={social.linkedin.url} target="_blank" rel="noreferrer">
                    <LinkedInIcon size={16} />
                    {h.linkedin}
                    {newTab}
                  </TextLink>
                </Ctas>
              </Reveal>
              <Reveal delay={340}>
                <Stats>
                  {h.stats.map((s) => (
                    <div key={s.label}>
                      <dt>{s.label}</dt>
                      <dd>{s.value}</dd>
                    </div>
                  ))}
                </Stats>
              </Reveal>
            </HeroText>

            <PortraitCol>
              <Plate>
                <Portrait
                  src="/portrait-960.webp"
                  srcSet="/portrait-560.webp 590w, /portrait-960.webp 1010w"
                  sizes="(max-width: 720px) 240px, (max-width: 900px) 400px, 480px"
                  width={1010}
                  height={1146}
                  alt={h.portraitAlt}
                  fetchPriority="high"
                />
              </Plate>
              <Caption>
                <span>{h.portraitCaption}</span>
              </Caption>
              <CardSlot delay={500}>
                <ModelCard>
                  <p>
                    {h.card.title}
                    <span aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  </p>
                  <dl>
                    {h.card.rows.map((r) => (
                      <div key={r.label}>
                        <dt>{r.label}</dt>
                        <dd>{r.value}</dd>
                      </div>
                    ))}
                  </dl>
                </ModelCard>
              </CardSlot>
            </PortraitCol>
          </HeroGrid>
        </Container>
      </Hero>

      <Section $band id="work" aria-labelledby="flagship-title">
        <Container>
          <Reveal>
            <SectionMark index={site.flagship.index} label={site.flagship.label} note={site.flagship.eyebrow} />
          </Reveal>
          <FlagGrid>
            <Reveal>
              <FlagEyebrow>{f.category}</FlagEyebrow>
              <FlagName id="flagship-title">{flagship.name}</FlagName>
              <FlagPitch>{f.pitch}</FlagPitch>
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
              <FlagCta>
                <Button as={Link} to={`/projects/${flagship.slug}`} $variant="ink">
                  {site.flagship.readCaseStudy}
                  <ArrowIcon />
                </Button>
                {projectLinks.oncallops.live && (
                  <Button href={projectLinks.oncallops.live} target="_blank" rel="noopener noreferrer" $variant="secondary">
                    {site.flagship.visitProduct}
                    {newTab}
                    <ArrowIcon />
                  </Button>
                )}
              </FlagCta>
              <Note>{site.flagship.privateNote}</Note>
            </Reveal>
            <Reveal delay={120}>
              <FlagFigure>
                <div>
                  <ProjectMedia project={flagship} sizes="(max-width: 1000px) 100vw, 680px" />
                </div>
                <figcaption>{site.flagship.figCaption}</figcaption>
              </FlagFigure>
            </Reveal>
          </FlagGrid>

          <FlowLabel id="flow-label">{site.flagship.flowLabel}</FlowLabel>
          <Flow aria-labelledby="flow-label">
            {site.flagship.flow.map((step, i) => (
              <Step key={step.title}>
                <Reveal delay={i * 90}>
                  <strong>{step.title}</strong>
                  <span>{step.text}</span>
                </Reveal>
              </Step>
            ))}
          </Flow>
          <FlagTags>
            <TechTags tech={flagship.tech} label={site.project.techStack} />
          </FlagTags>
        </Container>
      </Section>

      <Section aria-labelledby="ai-title">
        <Container>
          <Reveal>
            <SectionMark index={site.work.aiIndex} label={site.work.aiEyebrow} note={`${aiProjects.length} projects`} />
            <HeadRow>
              <SectionTitle id="ai-title">
                <Emph text={site.work.aiTitle} />
              </SectionTitle>
              <SectionIntro>{site.work.aiIntro}</SectionIntro>
            </HeadRow>
          </Reveal>
          <Bento>
            {aiProjects.map((p, i) => (
              <li key={p.slug}>
                <Reveal delay={i === 0 ? 0 : (i - 1) * 100}>
                  <ProjectCard project={p} size={i === 0 ? 'feature' : 'standard'} index={`${site.work.aiIndex}.${i + 1}`} />
                </Reveal>
              </li>
            ))}
          </Bento>
        </Container>
      </Section>

      <Section $band aria-labelledby="more-title">
        <Container>
          <Reveal>
            <SectionMark
              index={site.work.moreIndex}
              label={site.work.moreEyebrow}
              note={`${fullstackProjects.length} projects`}
            />
            <HeadRow>
              <SectionTitle id="more-title">
                <Emph text={site.work.moreTitle} />
              </SectionTitle>
              <SectionIntro>{site.work.moreIntro}</SectionIntro>
            </HeadRow>
          </Reveal>
          <Grid4>
            {fullstackProjects.map((p, i) => (
              <li key={p.slug}>
                <Reveal delay={i * 80}>
                  <ProjectCard project={p} size="compact" index={`${site.work.moreIndex}.${i + 1}`} />
                </Reveal>
              </li>
            ))}
          </Grid4>
        </Container>
      </Section>

      <Section id="stack" aria-labelledby="stack-title">
        <Container>
          <Reveal>
            <SectionMark index={site.stack.index} label={site.stack.eyebrow} />
            <SectionHead>
              <SectionTitle id="stack-title">
                <Emph text={site.stack.title} />
              </SectionTitle>
            </SectionHead>
          </Reveal>
          <Reveal delay={80}>
            <StackTable>
              {skillGroups.map((group, i) => (
                <StackRow key={group.category}>
                  <h3>
                    <small aria-hidden="true">{String(i + 1).padStart(2, '0')}</small>
                    {site.stack.groups[group.category]}
                  </h3>
                  <TagList>
                    {group.skills.map((s) => (
                      <li key={s}>
                        <Tag $ai={group.category === 'ai'}>{s}</Tag>
                      </li>
                    ))}
                  </TagList>
                </StackRow>
              ))}
              <StackRow>
                <h3>
                  <small aria-hidden="true">→</small>
                  {site.stack.learning}
                </h3>
                <TagList>
                  {learning.map((item) => (
                    <li key={item}>
                      <Tag $status>{item}</Tag>
                    </li>
                  ))}
                </TagList>
              </StackRow>
            </StackTable>
          </Reveal>
        </Container>
      </Section>

      <Section id="about" aria-labelledby="about-title">
        <Container>
          <Reveal>
            <SectionMark index={site.about.index} label={site.about.eyebrow} />
          </Reveal>
          <AboutGrid>
            <Reveal>
              <SectionTitle id="about-title">
                <Emph text={site.about.title} />
              </SectionTitle>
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
