import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { Signature } from '../ui/Signature'
import { Emph } from '../ui/Emph'
import { ExtLink, FileLink } from '../ui/TextLink'
import { Container, Grid, LinkRow, Main, Prose, RailLabel } from './Section'
import { social } from '../../data/social'
import { site } from '../../content/site'

// Contact, on every page: a section row like any other (label in the rail),
// a serif closing line, then a slim bar with the signature.

const Wrap = styled.footer`
  margin-top: ${({ theme }) => theme.space[9]};
  border-top: 1px solid ${({ theme }) => theme.color.border};

  @media (max-width: 760px) {
    margin-top: ${({ theme }) => theme.space[8]};
  }
`

const Contact = styled(Grid)`
  padding: ${({ theme }) => theme.space[5]} 0 ${({ theme }) => theme.space[8]};
`

const Line = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.font.serif};
  font-size: ${({ theme }) => theme.size.xl};
  line-height: 1.35;
  color: ${({ theme }) => theme.color.text[1]};
`

const Text = styled(Prose)`
  margin-top: ${({ theme }) => theme.space[3]};
`

const Links = styled(LinkRow)`
  margin-top: ${({ theme }) => theme.space[5]};
`

const Bar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space[4]};
  padding: ${({ theme }) => theme.space[5]} 0;
  border-top: 1px solid ${({ theme }) => theme.color.border};
  font-size: ${({ theme }) => theme.size.xs};
  color: ${({ theme }) => theme.color.text[3]};

  a {
    display: flex;
    color: ${({ theme }) => theme.color.text[1]};
  }
`

export function Footer() {
  return (
    <Wrap id="contact">
      <Container>
        <Contact>
          <RailLabel>{site.footer.label}</RailLabel>
          <Main>
            <Line>
              <Emph text={site.footer.line} />
            </Line>
            <Text>
              <p>{site.footer.text}</p>
            </Text>
            <Links>
              <a href={social.email.url}>{social.email.label}</a>
              <ExtLink href={social.linkedin.url}>{site.hero.linkedin}</ExtLink>
              <ExtLink href={social.github.url}>{site.hero.github}</ExtLink>
              <FileLink href={social.resume.url}>{site.footer.resumePdf}</FileLink>
            </Links>
          </Main>
        </Contact>
        <Bar>
          <Link to="/" aria-label={site.nav.home}>
            <Signature height={22} />
          </Link>
          <span>
            © {new Date().getFullYear()} Gene Lee · {site.hero.role}
          </span>
        </Bar>
      </Container>
    </Wrap>
  )
}
