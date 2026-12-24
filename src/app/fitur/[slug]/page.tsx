import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CheckCircle2 } from 'lucide-react'
import { DetailHero, Faqs, Pains, ProductCta } from '@/components/detail-page'
import { FEATURES, getFeature } from '@/data/catalog'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return FEATURES.map((feature) => ({ slug: feature.slug }))
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const feature = getFeature((await params).slug)
  if (!feature) return {}
  return { title: feature.name, description: feature.description, alternates: { canonical: `/fitur/${feature.slug}` } }
}

export default async function FeaturePage({ params }: Args) {
  const feature = getFeature((await params).slug)
  if (!feature) notFound()

  return (
    <>
      <DetailHero
        product={feature.product}
        eyebrow="Fitur"
        title={feature.title}
        description={feature.description}
        screen={feature.image}
        note={feature.available ? undefined : 'Sebagian kemampuan masih dikembangkan.'}
      />
      <Pains items={feature.pains} />

      <section className="py-14 md:py-20">
        <div className="container-page" data-reveal>
          <p className="eyebrow">Solusinya</p>
          <h2 className="t-head mt-2 text-ink">{feature.name} menjawabnya</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {feature.benefits.map((benefit) => (
              <li key={benefit.title} className="rounded-2xl border border-brand/30 bg-tint-sky p-5">
                <h3 className="text-base font-bold text-ink">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{benefit.description}</p>
              </li>
            ))}
          </ul>

          {feature.blocks.map((block) => (
            <div key={block.title} className="mt-8 rounded-3xl border border-ok/35 bg-tint-cyan p-6 md:p-8">
              <h3 className="text-lg font-extrabold text-ink">{block.title}</h3>
              {block.description && <p className="mt-2 text-sm text-ink-soft">{block.description}</p>}
              <ul className="mt-4 grid gap-3 md:grid-cols-2">
                {block.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-ink">
                    <CheckCircle2 aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-ok" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Faqs items={feature.faqs} />
      <ProductCta product={feature.product} />
    </>
  )
}
