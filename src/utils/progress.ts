export function progressKey(slug: string) {
  return `progress:${slug}`
}

export function knowledgeKey(slug: string) {
  return `knowledge:${slug}`
}

export function getLevel(slug: string) {
  const v = localStorage.getItem(progressKey(slug))
  const n = v ? Number(v) : 0
  return Number.isFinite(n) ? n : 0
}

export function setLevel(slug: string, levelIndex: number) {
  localStorage.setItem(progressKey(slug), String(levelIndex))
}

export function isKnowledgeRead(slug: string) {
  return localStorage.getItem(knowledgeKey(slug)) === '1'
}

export function markKnowledgeRead(slug: string) {
  localStorage.setItem(knowledgeKey(slug), '1')
}
