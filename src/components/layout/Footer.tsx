import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'
import { LogoMark } from '../ui/LogoMark'
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from '../ui/icons'
import { Container } from './Section'
import { social } from '../../data/social'
import { useI18n } from '../../i18n/useI18n'

// A closing call to action, then a slim footer bar. The page ends by saying
// what it wants and making contact one click away.

const Wrap = styled.footer`
  background: ${({ theme }) => theme.color.band};
  border-top: 1px solid ${({ theme }) => theme.color.border};
`

const Cta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space[6]};
  padding: ${({ theme }) => theme.space[8]} 0;

  @media (max-width: 820px) {
    flex-direction: column;
    align-items: flex-start;
    gap: ${({ theme }) => theme.space[5]};
  }
`

const CtaTitle = styled.h2`
  font-size: clamp(24px, 3vw, 30px);
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.25;
  color: ${({ theme }) => theme.color.text[1]};
  margin: 0 0 ${({ theme }) => theme.space[2]};
  max-width: 24ch;

  html[lang^='zh'] & {
    letter-spacing: 0;
  }
`

const CtaText = styled.p`
  font-size: 16px;
  color: ${({ theme }) => theme.color.text[2]};
  margin: 0;
  max-width: 52ch;
`

const Actions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.space[3]};
  flex-wrap: wrap;
  flex-shrink: 0;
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

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
  }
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
  gap: ${({ theme }) => theme.space[2]};
  list-style: none;
  margin: 0;
  padding: 0;

  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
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
  const { t } = useI18n()
  return (
    <Wrap>
      <Container>
        <Cta>
          <div>
            <CtaTitle>{t.footer.ctaTitle}</CtaTitle>
            <CtaText>{t.footer.ctaText}</CtaText>
          </div>
          <Actions>
            <Button href={social.email.url}>
              <MailIcon />
              {t.footer.getInTouch}
            </Button>
            <Button href={social.resume.url} $variant="secondary" download>
              {t.footer.downloadResume}
              <DownloadIcon />
            </Button>
          </Actions>
        </Cta>
        <Bar>
          <Brand to="/">
            <LogoMark size={22} />
            <span>© {new Date().getFullYear()} Gene Lee</span>
          </Brand>
          <Socials>
            <li>
              <a href={social.github.url} target="_blank" rel="noreferrer" aria-label={`GitHub ${t.a11y.opensInNewTab}`}>
                <GitHubIcon size={18} />
              </a>
            </li>
            <li>
              <a href={social.linkedin.url} target="_blank" rel="noreferrer" aria-label={`LinkedIn ${t.a11y.opensInNewTab}`}>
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
