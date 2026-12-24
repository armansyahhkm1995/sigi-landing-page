import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { SolutionDetail } from '@/components/blocks/SolutionDetail'
import { socialMetadata } from '@/lib/seo'
import { getSolution, getSolutions } from '@/lib/cms/queries'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export async function generateStaticParams() {
  const docs = await getSolutions()
  return docs.map((doc) => ({ slug: doc.slug }))
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const doc = await getSolution((await params).slug)
  if (!doc) return {}
  return {
    title: doc.heroTitle,
    description: doc.heroDescription,
    alternates: { canonical: `/solusi/${doc.slug}` },
    ...socialMetadata(doc.product),
  }
}

export default async function SolutionPage({ params }: Args) {
  const doc = await getSolution((await params).slug)
  if (!doc) notFound()
  return <SolutionDetail solution={doc} />
}
