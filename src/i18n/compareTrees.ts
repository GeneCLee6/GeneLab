// Deep structural comparison of two translation trees (used by tests).
// Reports missing keys, mismatched array lengths and empty strings.

export type Node = string | Node[] | { [key: string]: Node }

function walk(a: Node, b: Node, path: string, problems: string[]) {
  if (typeof a === 'string' || typeof b === 'string') {
    if (typeof a !== 'string' || typeof b !== 'string') {
      problems.push(`${path}: type mismatch`)
      return
    }
    if (!a.trim()) problems.push(`${path}: empty in en`)
    if (!b.trim()) problems.push(`${path}: empty in zh`)
    return
  }
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b)) {
      problems.push(`${path}: array mismatch`)
      return
    }
    if (a.length !== b.length) problems.push(`${path}: ${a.length} entries in en, ${b.length} in zh`)
    a.forEach((item, i) => b[i] !== undefined && walk(item, b[i], `${path}[${i}]`, problems))
    return
  }
  const keys = new Set([...Object.keys(a), ...Object.keys(b)])
  for (const key of keys) {
    if (!(key in a)) problems.push(`${path}.${key}: missing in en`)
    else if (!(key in b)) problems.push(`${path}.${key}: missing in zh`)
    else walk(a[key], b[key], `${path}.${key}`, problems)
  }
}

export function compareTrees(a: unknown, b: unknown, root: string): string[] {
  const problems: string[] = []
  walk(a as Node, b as Node, root, problems)
  return problems
}
