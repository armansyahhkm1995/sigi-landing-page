import { MotionSection } from '@/features/sigi/components/motion-section'
import { CheckCircle2 } from 'lucide-react'

import { DetailHero, Faqs, Pains, ProductCta } from '@/features/site/components/detail-sections'
import { JsonLd } from '@/features/site/components/json-ld'
import { PRODUCTS } from '@/features/site/content/products'
import { breadcrumbSchema, faqSchema } from '@/lib/seo'
import { toScreen } from '@/lib/cms/media'
import type { Feature } from '@/types/cms'

export function FeatureDetail({ feature }: { feature: Feature }) {
  return (
    <>
      <JsonLd data={faqSchema(feature.faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: PRODUCTS[feature.product].label, path: PRODUCTS[feature.product].href },
          { name: feature.name, path: `/fitur/${feature.slug}` },
        ])}
      />
      <DetailHero
        product={feature.product}
        eyebrow="Fitur"
        title={feature.heroTitle}
        description={feature.heroDescription}
        screen={toScreen(feature.mock.screen)}
        note={
          feature.availability === 'available'
            ? undefined
            : 'Sebagian kemampuan masih dikembangkan.'
        }
      />
      <Pains items={feature.pains} />

      <MotionSection className="py-14 md:py-20">
        <div className="container-page" data-gsap-reveal>
          <p className="eyebrow">Solusinya</p>
          <h2 className="t-head mt-2 text-ink">{feature.name} menjawabnya</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {feature.benefits.map((benefit) => (
              <li
                key={benefit.title}
                className="rounded-2xl border border-brand/30 bg-tint-sky p-5"
              >
                <h3 className="text-base font-bold text-ink">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{benefit.description}</p>
              </li>
            ))}
          </ul>

          {feature.blocks.map((block) => (
            <div
              key={block.title}
              className="mt-8 rounded-3xl border border-ok/35 bg-tint-cyan p-6 md:p-8"
            >
              <h3 className="text-lg font-extrabold text-ink">{block.title}</h3>
              {block.description && (
                <p className="mt-2 text-sm text-ink-soft">{block.description}</p>
              )}
              <ul className="mt-4 grid gap-3 md:grid-cols-2">
                {block.points.map(({ text }) => (
                  <li key={text} className="flex items-start gap-2 text-sm text-ink">
                    <CheckCircle2 aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-ok" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </MotionSection>

      <Faqs items={feature.faqs} />
      <ProductCta product={feature.product} />
    </>
  )
}
