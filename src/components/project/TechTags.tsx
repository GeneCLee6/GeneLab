import { Tag, TagList } from '../ui/Tag'
import { isAiTech } from '../../data/tech'

export function TechTags({ tech, label, dark = false }: { tech: readonly string[]; label: string; dark?: boolean }) {
  return (
    <TagList aria-label={label}>
      {tech.map((t) => (
        <li key={t}>
          <Tag $ai={isAiTech(t)} $dark={dark}>
            {t}
          </Tag>
        </li>
      ))}
    </TagList>
  )
}
