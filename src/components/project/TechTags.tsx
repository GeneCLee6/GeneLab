import { Tag, TagList } from '../ui/Tag'
import { isAiTech } from '../../data/tech'

export function TechTags({ tech, label }: { tech: readonly string[]; label: string }) {
  return (
    <TagList aria-label={label}>
      {tech.map((t) => (
        <li key={t}>
          <Tag $ai={isAiTech(t)}>{t}</Tag>
        </li>
      ))}
    </TagList>
  )
}
