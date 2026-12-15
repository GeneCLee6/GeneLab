import styled from 'styled-components'
import type { Project } from '../../data/projects'

// A project screenshot (responsive WebP, 640/1280 wide, 16:10, English UI)
// in a thin frame. No shadow, no tilt: the frame only separates the
// screenshot's own white from the paper.

const Frame = styled.figure`
  margin: 0;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.color.subtle};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top left;
  }
`

export function ProjectMedia({
  project,
  eager = false,
  sizes = '(max-width: 860px) 100vw, 792px',
}: {
  project: Project
  eager?: boolean
  sizes?: string
}) {
  const base = `/projects/${project.image}`
  return (
    <Frame>
      <img
        src={`${base}-1280.webp`}
        srcSet={`${base}-640.webp 640w, ${base}-1280.webp 1280w`}
        sizes={sizes}
        alt={project.copy.imageAlt}
        width={1280}
        height={800}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </Frame>
  )
}
