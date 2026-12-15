import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { ArrowIcon, ExternalIcon } from '../ui/icons'
import { Category } from './parts'
import { projectLinks } from '../../data/links'
import type { Project } from '../../data/projects'
import { site } from '../../content/site'

// "Also built": a small, light card — thumbnail, name, category, one README
// figure and three text links. Deliberately quieter than the featured rows.

const Card = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: ${({ theme }) => theme.radius.md};
  transition: border-color 0.2s ease, box-shadow 0.25s ease, transform 0.3s ${({ theme }) => theme.ease.out};

  &:hover {
    border-color: ${({ theme }) => theme.color.borderStrong};
    box-shadow: ${({ theme }) => theme.shadow.md};
    transform: translateY(-2px);
  }

  @media (prefers-reduced-motion: reduce) {
    &:hover {
      transform: none;
    }
  }
`

const Thumb = styled.div`
  padding: ${({ theme }) => `${theme.space[3]} ${theme.space[3]} 0`};
  background: ${({ theme }) => theme.color.subtle};
  border-bottom: 1px solid ${({ theme }) => theme.color.border};

  img {
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    object-position: top left;
    border-radius: ${({ theme }) => theme.radius.sm} ${({ theme }) => theme.radius.sm} 0 0;
    border: 1px solid ${({ theme }) => theme.color.border};
    border-bottom: none;
  }
`

const Body = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: ${({ theme }) => theme.space[4]} ${({ theme }) => theme.space[4]} ${({ theme }) => theme.space[4]};
`

const Name = styled.h3`
  margin: 0 0 ${({ theme }) => theme.space[1]};
  font-size: ${({ theme }) => theme.type.h4};
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.3;

  a {
    color: ${({ theme }) => theme.color.text[1]};
  }

  /* The whole card opens the case study; the links below sit above this. */
  a::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
  }
`

const Figure = styled.p`
  margin: ${({ theme }) => theme.space[3]} 0 0;
  font-size: ${({ theme }) => theme.type.small};
  font-weight: 500;
  line-height: 1.5;
  color: ${({ theme }) => theme.color.text[2]};
`

const Links = styled.p`
  position: relative;
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.space[4]};
  margin: auto 0 0;
  padding-top: ${({ theme }) => theme.space[4]};
  font-size: ${({ theme }) => theme.type.small};
  font-weight: 600;

  a {
    display: inline-flex;
    align-items: center;
    gap: ${({ theme }) => theme.space[1]};
  }

  a.quiet {
    color: ${({ theme }) => theme.color.text[2]};
  }

  a.quiet:hover {
    color: ${({ theme }) => theme.color.text[1]};
  }
`

export function AlsoCard({ project }: { project: Project }) {
  const href = `/projects/${project.slug}`
  const links = projectLinks[project.slug]
  const live = links.membersOnly ? null : links.live
  const newTab = <span className="visually-hidden"> {site.a11y.opensInNewTab}</span>
  return (
    <Card>
      {project.image && (
        <Thumb aria-hidden="true">
          <img
            src={`/projects/${project.image}-640.webp`}
            alt=""
            width={640}
            height={400}
            loading="lazy"
            decoding="async"
          />
        </Thumb>
      )}
      <Body>
        <Name>
          <Link to={href}>{project.name}</Link>
        </Name>
        <Category>{project.copy.category}</Category>
        {project.copy.highlight && <Figure>{project.copy.highlight}</Figure>}
        <Links>
          {live && (
            <a href={live} target="_blank" rel="noreferrer">
              {site.work.live}
              <span className="visually-hidden">: {project.name}</span>
              {newTab}
              <ExternalIcon size={12} />
            </a>
          )}
          {links.repo && (
            <a className="quiet" href={links.repo} target="_blank" rel="noreferrer">
              {site.work.github}
              <span className="visually-hidden">: {project.name}</span>
              {newTab}
            </a>
          )}
          <Link className="quiet" to={href} tabIndex={-1} aria-hidden="true">
            {site.work.caseStudy}
            <ArrowIcon size={12} />
          </Link>
        </Links>
      </Body>
    </Card>
  )
}
