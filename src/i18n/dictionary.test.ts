import { describe, expect, it } from 'vitest'
import { en } from './en'
import { zh } from './zh'
import { compareTrees } from './compareTrees'
import type { Node } from './compareTrees'

// The `Dictionary` type already makes a missing or extra key a compile
// error. These checks cover what the type cannot: empty strings, and arrays
// (paragraph lists) whose translations have a different number of entries.

describe('UI dictionary', () => {
  it('has the same keys, array lengths and no empty strings in en and zh', () => {
    expect(compareTrees(en, zh, 't')).toEqual([])
  })

  it('actually translates: zh differs from en for most strings', () => {
    const flat = (n: Node): string[] =>
      typeof n === 'string' ? [n] : Array.isArray(n) ? n.flatMap(flat) : Object.values(n).flatMap(flat)
    const a = flat(en as Node)
    const b = flat(zh as Node)
    const same = a.filter((s, i) => s === b[i])
    // Brand names, "GitHub", "Email" etc. legitimately stay the same.
    expect(same.length / a.length).toBeLessThan(0.25)
  })
})
