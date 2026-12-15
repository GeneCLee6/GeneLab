import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { ArrowIcon } from '../ui/icons'
import { Button } from '../ui/Button'
import { ProjectActions } from './ProjectActions'
import { Category } from './parts'
import type { Project } from '../../data/projects'
import { site } from '../../content/site'

// Compact, visibly secondary entry for "Also built": one line per project —
// name and category, the README figure, then Live / GitHub / Case study.
// No screenshot; the case study has it.

const Row = styled.article`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 5fr) auto;
  align-items: center;
  gap: ${({ theme }) => theme.space[5]};
  padding: ${({ theme }) => `${theme.space[5]} ${theme.space[6]}`};
  transition: background-color 0.18s ease;

  &:hover {
    background: ${({ theme }) => theme.color.band};
  }

  @media (max-width: 1000px) {
    grid-template-columns: minmax(0, 1fr) auto;

    > p {
      grid-column: 1 / -1;
      grid-row: 2;
    }
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.space[3]};
    padding: ${({ theme }) => theme.space[5]};

    > p {
      grid-row: auto;
    }
  }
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

  a::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
  }
`

const Figure = styled.p`
  margin: 0;
  font-size: ${({ theme }) => theme.type.small};
  line-height: 1.5;
  color: ${({ theme }) => theme.color.text[2]};
`

const Actions = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]};

  /* Let the Live / GitHub buttons flow in the same row as Case study. */
  > div {
    display: contents;
  }
`

export function ProjectRow({ project }: { project: Project }) {
  const href = `/projects/${project.slug}`
  return (
    <Row>
      <div>
        <Name>
          <Link to={href}>{project.name}</Link>
        </Name>
        <Category>{project.copy.category}</Category>
      </div>
      <Figure>{project.copy.highlight}</Figure>
      <Actions>
        <ProjectActions slug={project.slug} name={project.name} compact />
        <Button as={Link} to={href} $variant="secondary" $compact tabIndex={-1} aria-hidden="true">
          {site.work.caseStudy}
          <ArrowIcon size={14} />
        </Button>
      </Actions>
    </Row>
  )
}
