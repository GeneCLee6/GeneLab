import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'
import { Signature } from '../ui/Signature'
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from '../ui/icons'
import { Emph } from '../ui/Emph'
import { Container } from './Section'
import { SectionMark } from './SectionMark'
import { social } from '../../data/social'
import { site } from '../../content/site'

// A big serif closing line on the paper band, then a slim footer bar with
// the signature.

const Wrap = styled.footer`
  position: relative;
  overflow: hidden;
  background: ${({ theme }) => theme.color.band};
  border-top: 1px solid ${({ theme }) => theme.color.border};
`

const Cta = styled.div`
  padding: ${({ theme }) => theme.space[9]} 0;

  @media (max-width: 760px) {
    padding: ${({ theme }) => theme.space[8]} 0;
  }
`

const CtaTitle = styled.h2`
  margin: 0;
  font-size: clamp(44px, 7vw, 104px);
  font-weight: 340;
  letter-spacing: -0.03em;
  line-height: 0.98;
  color: ${({ theme }) => theme.color.text[1]};
  max-width: 13ch;

  em {
    color: ${({ theme }) => theme.color.accent};
  }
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
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 12.5px;
  color: ${({ theme }) => theme.color.text[3]};
`

const Brand = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[3]};
  font-weight: 500;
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
    border-radius: ${({ theme }) => theme.radius.sm};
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
          <SectionMark index="→" label={site.footer.ctaEyebrow} />
          <CtaTitle>
            <Emph text={site.footer.ctaTitle} />
          </CtaTitle>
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
