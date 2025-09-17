export type Option = {
  id: string
  text: string
}

export type Question = {
  id: string
  prompt: string
  options: Option[]
  answerId: string
  explain?: string
}

export type LocationData = {
  slug: string
  name: string
  category: 'monastery' | 'nature' | 'heritage'
  summary: string
  details: string[]
  image?: string
  levels: {
    id: number
    title: string
    questions: Question[]
  }[]
  coords?: { x: number; y: number } // for map layout
}
