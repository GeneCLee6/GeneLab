import { ProjectCover } from '../ui/ProjectCover'
import type { Project } from '../../data/projects'
import { useI18n } from '../../i18n/useI18n'

// Screenshot when there is one, generated cover otherwise.
export function ProjectMedia({ project, eager = false }: { project: Project; eager?: boolean }) {
  const { lang } = useI18n()
  const copy = project.copy[lang]
  if (!project.image) {
    return <ProjectCover name={project.name} category={copy.category} label={copy.imageAlt} />
  }
  return (
    <img
      src={project.image}
      alt={copy.imageAlt}
      width={1280}
      height={800}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}
