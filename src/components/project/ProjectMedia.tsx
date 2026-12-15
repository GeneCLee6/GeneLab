import { ProjectCover } from '../ui/ProjectCover'
import type { Project } from '../../data/projects'

// Screenshot (responsive WebP, 640/1280 wide, 16:10) when there is an
// English one; the designed cover otherwise.
export function ProjectMedia({
  project,
  eager = false,
  sizes = '(max-width: 760px) 100vw, 600px',
}: {
  project: Project
  eager?: boolean
  sizes?: string
}) {
  const { copy } = project
  if (!project.image) {
    return <ProjectCover name={project.name} tagline={copy.category} motif={project.motif} label={copy.imageAlt} />
  }
  const base = `/projects/${project.image}`
  return (
    <img
      src={`${base}-1280.webp`}
      srcSet={`${base}-640.webp 640w, ${base}-1280.webp 1280w`}
      sizes={sizes}
      alt={copy.imageAlt}
      width={1280}
      height={800}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}
