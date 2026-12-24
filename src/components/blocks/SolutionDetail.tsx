import { MotionSection } from '@/features/sigi/components/motion-section'
import Link from 'next/link'

import { DetailHero, Faqs, Pains, ProductCta } from '@/features/site/components/detail-sections'
import { JsonLd } from '@/features/site/components/json-ld'
import { PRODUCTS } from '@/features/site/content/products'
import { breadcrumbSchema, faqSchema } from '@/lib/seo'
import { ScreenShot } from '@/features/site/components/screen-shot'
import { toScreen } from '@/lib/cms/media'
import type { Solution } from '@/types/cms'

export function SolutionDetail({ solution }: { solution: Solution }) {
  const points = solution.points.map((point) => ({
    ...point,
    screen: toScreen(point.feature?.mock.screen),
  }))
  const screen = points.find((point) => point.screen)?.screen

  return (
    <>
      <JsonLd data={faqSchema(solution.faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: PRODUCTS[solution.product].label, path: PRODUCTS[solution.product].href },
          { name: solution.heroTitle, path: `/solusi/${solution.slug}` },
        ])}
      />
      <DetailHero
        product={solution.product}
        eyebrow="Contoh penerapan"
        title={solution.heroTitle}
        description={solution.heroDescription}
        screen={screen}
      />
      <Pains items={solution.pains} />

      <MotionSection className="py-14 md:py-20">
        <div className="container-page">
          <h2 className="t-head text-ink" data-gsap-reveal>
            Cara Sigi membantu
          </h2>
          <ol className="mt-10 space-y-14">
            {points.map((point, index) => (
              <li
                key={point.title}
                data-gsap-reveal
                className="grid items-center gap-8 lg:grid-cols-2"
              >
                <div className={index % 2 ? 'lg:order-2' : ''}>
                  <h3 className="text-lg font-extrabold text-ink">{point.title}</h3>
                  <p className="t-body mt-3 text-ink-soft">{point.description}</p>
                  {point.feature && (
                    <Link
                      href={`/fitur/${point.feature.slug}`}
                      className="mt-4 inline-block text-sm font-semibold text-accent-deep hover:underline"
                    >
                      Pelajari {point.feature.name} →
                    </Link>
                  )}
                </div>
                {point.screen && (
                  <div data-enter="rise">
                    <ScreenShot screen={point.screen} alt={`Tampilan ${point.feature?.name}`} />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </MotionSection>

      <Faqs items={solution.faqs} />
      <ProductCta product={solution.product} />
    </>
  )
}
