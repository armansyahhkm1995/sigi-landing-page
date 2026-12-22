import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { JsonLd } from '@/components/json-ld'
import { CalculatorWidget } from '@/features/tools/calculator-widget'
import { CALCULATORS, getCalculatorBySlug } from '@/features/tools/registry'
import { siteConfig } from '@/lib/site-config'

export function generateStaticParams() {
  return CALCULATORS.map((calc) => ({ slug: calc.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const calc = getCalculatorBySlug(slug)
  if (!calc) return {}
  return {
    title: calc.title,
    description: calc.summary,
    alternates: { canonical: `/tools/${calc.slug}` },
  }
}

export default async function ToolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const calc = getCalculatorBySlug(slug)
  if (!calc) notFound()

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: calc.title,
    url: `${siteConfig.url}/tools/${calc.slug}`,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'All',
    inLanguage: 'id',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'IDR' },
    description: calc.summary,
  }

  return (
    <div className="py-12 lg:py-16">
      <JsonLd data={webAppSchema} />
      <div className="container-page">
        <Link
          href="/tools"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted hover:text-navy"
        >
          <ArrowLeft className="h-4 w-4" />
          Semua Kalkulator HR
        </Link>

        <div className="mt-5 max-w-3xl">
          <h1 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{calc.title}</h1>
          <p className="mt-3 text-base text-ink-muted">{calc.summary}</p>
        </div>

        <div className="mt-8">
          <CalculatorWidget slug={calc.slug} />
        </div>
      </div>
    </div>
  )
}
