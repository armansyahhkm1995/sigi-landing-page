/** Bentuk dokumen mengikuti koleksi `features` dan `solutions` di hris-cms. */
export type ProductId = 'ats' | 'hris' | 'mobile'

type TitledItem = { title: string; description: string }

export type FaqItem = { question: string; answer: string }

export interface Media {
  url: string
  alt: string
  width?: number | null
  height?: number | null
}

export interface Feature {
  id: number
  slug: string
  name: string
  /** Field tambahan yang belum ada di CMS: pengelompokan per produk. */
  product: ProductId
  category: string
  availability: 'available' | 'partial' | 'planned'
  shortDescription: string
  heroTitle: string
  heroDescription: string
  /** Field tambahan yang belum ada di CMS. */
  pains: TitledItem[]
  benefits: TitledItem[]
  blocks: (TitledItem & { points: { text: string }[] })[]
  faqs: FaqItem[]
  mock: { title: string; screen: Media | null }
}

export interface Solution {
  id: number
  slug: string
  name: string
  /** Field tambahan yang belum ada di CMS. */
  product: ProductId
  type: 'industry' | 'scale'
  tagline: string
  heroTitle: string
  heroDescription: string
  pains: TitledItem[]
  points: (TitledItem & { feature: Feature | null })[]
  faqs: FaqItem[]
}
