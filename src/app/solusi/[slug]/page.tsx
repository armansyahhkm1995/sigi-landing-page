import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { DetailHero, Faqs, Pains, ProductCta } from '@/components/detail-page'
import { ScreenShot } from '@/components/screen'
import { getFeature, getSolution, SOLUTIONS } from '@/data/catalog'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return SOLUTIONS.map((solution) => ({ slug: solution.slug }))
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const solution = getSolution((await params).slug)
  if (!solution) return {}
  return { title: solution.title, description: solution.description, alternates: { canonical: `/solusi/${solution.slug}` } }
}

export default async function SolutionPage({ params }: Args) {
  const solution = getSolution((await params).slug)
  if (!solution) notFound()

  const points = solution.points.map((point) => ({ ...point, linked: getFeature(point.feature) }))
  const screen = points.find((point) => point.linked?.image)?.linked?.image

  return (
    <>
      <DetailHero
        product={solution.product}
        eyebrow="Contoh penerapan"
        title={solution.title}
        description={solution.description}
        screen={screen}
      />
      <Pains items={solution.pains} />

      <section className="py-14 md:py-20">
        <div className="container-page">
          <h2 className="t-head text-ink" data-reveal>
            Cara Sigi membantu
          </h2>
          <ol className="mt-10 space-y-14">
            {points.map((point, index) => (
              <li key={point.title} data-reveal className="grid items-center gap-8 lg:grid-cols-2">
                <div className={index % 2 ? 'lg:order-2' : ''}>
                  <h3 className="text-lg font-extrabold text-ink">{point.title}</h3>
                  <p className="t-body mt-3 text-ink-soft">{point.description}</p>
                  {point.linked && (
                    <Link href={`/fitur/${point.linked.slug}`} className="mt-4 inline-block text-sm font-semibold text-accent-deep hover:underline">
                      Pelajari {point.linked.name} →
                    </Link>
                  )}
                </div>
                {point.linked?.image && <ScreenShot screen={point.linked.image} alt={`Tampilan ${point.linked.name}`} />}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Faqs items={solution.faqs} />
      <ProductCta product={solution.product} />
    </>
  )
}
