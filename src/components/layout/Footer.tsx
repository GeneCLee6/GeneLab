import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'
import { Signature } from '../ui/Signature'
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from '../ui/icons'
import { Container } from './Section'
import { social } from '../../data/social'
import { site } from '../../content/site'

// A big closing call to action over a soft mesh, then a slim footer bar.

const Wrap = styled.footer`
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(50% 80% at 85% 0%, ${({ theme }) => theme.color.meshViolet}2e 0%, transparent 70%),
    radial-gradient(40% 70% at 10% 100%, ${({ theme }) => theme.color.meshCyan}2e 0%, transparent 70%),
    ${({ theme }) => theme.color.band};
  border-top: 1px solid ${({ theme }) => theme.color.border};
`

const Cta = styled.div`
  padding: ${({ theme }) => theme.space[10]} 0 ${({ theme }) => theme.space[9]};

  @media (max-width: 760px) {
    padding: ${({ theme }) => theme.space[8]} 0;
  }
`

const CtaTitle = styled.h2`
  margin: 0;
  font-size: clamp(40px, 6.4vw, 84px);
  font-weight: 800;
  letter-spacing: -0.045em;
  line-height: 0.98;
  color: ${({ theme }) => theme.color.text[1]};
  max-width: 14ch;
`

const CtaText = styled.p`
  margin: ${({ theme }) => theme.space[5]} 0 0;
  font-size: 18px;
  line-height: 1.6;
  color: ${({ theme }) => theme.color.text[2]};
  max-width: 54ch;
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
  font-size: 14px;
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
