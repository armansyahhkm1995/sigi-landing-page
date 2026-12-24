import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { FeatureDetail } from '@/components/blocks/FeatureDetail'
import { socialMetadata } from '@/lib/seo'
import { getFeature, getFeatures } from '@/lib/cms/queries'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export async function generateStaticParams() {
  const docs = await getFeatures()
  return docs.map((doc) => ({ slug: doc.slug }))
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const doc = await getFeature((await params).slug)
  if (!doc) return {}
  return {
    title: doc.name,
    description: doc.heroDescription,
    alternates: { canonical: `/fitur/${doc.slug}` },
    ...socialMetadata(doc.product),
  }
}

export default async function FeaturePage({ params }: Args) {
  const doc = await getFeature((await params).slug)
  if (!doc) notFound()
  return <FeatureDetail feature={doc} />
}
