import { Link, NavLink } from 'react-router-dom'
import styled from 'styled-components'
import { Signature } from '../ui/Signature'
import { Container } from './Section'
import { site } from '../../content/site'
import { social } from '../../data/social'

// A thin sticky bar: the signature on the left edge of the grid, four text
// links on the right. Short enough to fit a 320px phone without a menu.

const Bar = styled.header`
  position: sticky;
  top: 0;
  z-index: 20;
  /* Translucent form of theme.color.bg (#FBFAF7): the backdrop blur needs an
     alpha value, which a solid token cannot express. */
  background: rgba(251, 250, 247, 0.88);
  backdrop-filter: saturate(180%) blur(10px);
  border-bottom: 1px solid ${({ theme }) => theme.color.border};
`

const Inner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space[4]};
  height: 60px;
`

const Home = styled(Link)`
  display: flex;
  color: ${({ theme }) => theme.color.text[1]};

  &:hover {
    color: ${({ theme }) => theme.color.text[1]};
  }
`

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[5]};

  @media (max-width: 420px) {
    gap: ${({ theme }) => theme.space[4]};
  }

  a {
    font-size: ${({ theme }) => theme.size.sm};
    font-weight: 450;
    color: ${({ theme }) => theme.color.text[2]};
    text-decoration: none;
  }

  a:hover,
  a.active {
    color: ${({ theme }) => theme.color.text[1]};
    text-decoration: underline;
    text-decoration-color: ${({ theme }) => theme.color.borderStrong};
  }
`

export function Header() {
  return (
    <Bar>
      <Container>
        <Inner>
          <Home to="/" aria-label={site.nav.home}>
            <Signature height={28} animate />
          </Home>
          <Nav aria-label={site.a11y.primaryNav}>
            {/* Plain hash links: NavLink would mark both "active" on "/". */}
            <Link to="/#work">{site.nav.work}</Link>
            <Link to="/#about">{site.nav.about}</Link>
            <NavLink to="/resume">{site.nav.resume}</NavLink>
            <a href={social.email.url}>{site.nav.contact}</a>
          </Nav>
        </Inner>
      </Container>
    </Bar>
  )
}
