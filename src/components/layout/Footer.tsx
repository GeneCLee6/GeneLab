import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'
import { Signature } from '../ui/Signature'
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from '../ui/icons'
import { Container, sectionPadding } from './Section'
import { social } from '../../data/social'
import { site } from '../../content/site'

// A big closing call to action over the page's one tinted gradient panel,
// then a slim footer bar.

const Wrap = styled.footer`
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(55% 90% at 90% 0%, ${({ theme }) => theme.color.meshViolet}47 0%, transparent 70%),
    radial-gradient(45% 80% at 0% 100%, ${({ theme }) => theme.color.meshIndigo}59 0%, transparent 70%),
    linear-gradient(180deg, ${({ theme }) => theme.color.accentSoft} 0%, ${({ theme }) => theme.color.bg} 100%);
  border-top: 1px solid ${({ theme }) => theme.color.border};
`

const Cta = styled.div`
  ${sectionPadding}
`

const CtaTitle = styled.h2`
  margin: 0 0 0 -0.03em;
  font-size: ${({ theme }) => theme.type.h1};
  font-weight: 800;
  letter-spacing: -0.045em;
  line-height: 1;
  color: ${({ theme }) => theme.color.text[1]};
  max-width: 14ch;
`

const CtaText = styled.p`
  margin: ${({ theme }) => theme.space[5]} 0 0;
  font-size: ${({ theme }) => theme.type.lede};
  line-height: 1.6;
  color: ${({ theme }) => theme.color.text[2]};
  max-width: 60ch;
`

const Actions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.space[3]};
  flex-wrap: wrap;
  margin-top: ${({ theme }) => theme.space[6]};
`

const Bar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space[4]};
  padding: ${({ theme }) => theme.space[5]} 0;
  border-top: 1px solid ${({ theme }) => theme.color.border};
  font-size: ${({ theme }) => theme.type.small};
  color: ${({ theme }) => theme.color.text[3]};
`

const Brand = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]};
  font-weight: 600;
  color: ${({ theme }) => theme.color.text[1]};

  &:hover {
    color: ${({ theme }) => theme.color.text[1]};
  }
`

const Socials = styled.ul`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[1]};
  list-style: none;
  margin: 0;
  padding: 0;

  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    color: ${({ theme }) => theme.color.text[2]};
    transition: color 0.18s ease, background-color 0.18s ease;
  }

  a:hover {
    color: ${({ theme }) => theme.color.text[1]};
    background: ${({ theme }) => theme.color.subtle};
  }
`

export function Footer() {
  return (
    <Wrap>
      <Container>
        <Cta>
          <CtaTitle>{site.footer.ctaTitle}</CtaTitle>
          <CtaText>{site.footer.ctaText}</CtaText>
          <Actions>
            <Button href={social.email.url}>
              <MailIcon />
              {site.footer.getInTouch}
            </Button>
            <Button href={social.resume.url} $variant="secondary" download>
              {site.footer.downloadResume}
              <DownloadIcon />
            </Button>
          </Actions>
        </Cta>
        <Bar>
          <Brand to="/">
            <Signature height={24} />
            <span>© {new Date().getFullYear()} Gene Lee</span>
          </Brand>
          <Socials>
            <li>
              <a href={social.github.url} target="_blank" rel="noreferrer" aria-label={`GitHub ${site.a11y.opensInNewTab}`}>
                <GitHubIcon size={18} />
              </a>
            </li>
            <li>
              <a href={social.linkedin.url} target="_blank" rel="noreferrer" aria-label={`LinkedIn ${site.a11y.opensInNewTab}`}>
                <LinkedInIcon size={18} />
              </a>
            </li>
            <li>
              <a href={social.email.url} aria-label={social.email.label}>
                <MailIcon size={18} />
              </a>
            </li>
          </Socials>
        </Bar>
      </Container>
    </Wrap>
  )
}
