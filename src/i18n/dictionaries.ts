import { en } from './en'
import type { Dictionary } from './en'
import { zh } from './zh'
import type { Lang } from './lang'

export const dictionaries: Record<Lang, Dictionary> = { en, zh }
