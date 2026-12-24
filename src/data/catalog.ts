import featureData from './features.json'
import solutionData from './solutions.json'

export type ProductId = 'ats' | 'hris' | 'mobile'

type Item = { title: string; description: string }

export type Screen = { src: string; phone: boolean }

export type Feature = {
  slug: string
  name: string
  product: ProductId
  category: string
  available: boolean
  summary: string
  title: string
  description: string
  image: Screen | null
  pains: Item[]
  benefits: Item[]
  blocks: { title: string; description: string; points: string[] }[]
  faqs: { question: string; answer: string }[]
}

export type Solution = {
  slug: string
  name: string
  product: ProductId
  type: 'industry' | 'scale'
  tagline: string
  title: string
  description: string
  pains: Item[]
  points: (Item & { feature: string | null })[]
  faqs: { question: string; answer: string }[]
}

export const FEATURES = featureData as Feature[]
export const SOLUTIONS = solutionData as Solution[]

export const PRODUCTS: Record<ProductId, { label: string; href: string; interest: string }> = {
  ats: { label: 'Sigi ATS', href: '/rekrutmen', interest: 'ats-starter' },
  hris: { label: 'Sigi HR', href: '/hris', interest: 'hris-mobile' },
  mobile: { label: 'Sigi Mobile', href: '/mobile-app', interest: 'hris-mobile' },
}

export const demoHref = (product: ProductId) => `/demo?interest=${PRODUCTS[product].interest}`

export const getFeature = (slug: string | null) => FEATURES.find((feature) => feature.slug === slug)
export const getSolution = (slug: string) => SOLUTIONS.find((solution) => solution.slug === slug)
