import { MotionSection } from '@/features/sigi/components/motion-section'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getFeatures, getSolutions } from '@/lib/cms/queries'
import type { ProductId } from '@/types/cms'

const CARD =
  'group flex h-full flex-col rounded-2xl border border-line p-5 transition hover:-translate-y-0.5 hover:border-brand/50'

function Card({ href, title, text }: { href: string; title: string; text: string }) {
  return (
    <li>
      <Link href={href} className={`${CARD} bg-paper`}>
        <h4 className="text-sm font-bold text-ink">{title}</h4>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{text}</p>
        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-accent-deep">
          Lihat detail <ArrowRight aria-hidden className="h-4 w-4" />
        </span>
      </Link>
    </li>
  )
}

/** Semua fitur dan contoh penerapan satu produk, di halaman produknya. */
export async function ProductCatalog({ product }: { product: ProductId }) {
  const [allFeatures, allSolutions] = await Promise.all([getFeatures(), getSolutions()])
  const features = allFeatures.filter((feature) => feature.product === product)
  const solutions = allSolutions.filter((solution) => solution.product === product)
  const groups = [
    {
      title: 'Berdasarkan industri',
      items: solutions.filter((solution) => solution.type === 'industry'),
    },
    {
      title: 'Berdasarkan skala bisnis',
      items: solutions.filter((solution) => solution.type === 'scale'),
    },
  ]

  return (
    <>
      <MotionSection id="fitur" className="scroll-mt-24 bg-tint-sky py-16 md:py-20">
        <div className="container-page" data-gsap-reveal>
          <p className="eyebrow">Fitur</p>
          <h2 className="t-head mt-2 text-ink">Semua fitur, satu per satu</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card
                key={feature.slug}
                href={`/fitur/${feature.slug}`}
                title={feature.name}
                text={feature.shortDescription}
              />
            ))}
          </ul>
        </div>
      </MotionSection>

      <MotionSection id="penerapan" className="scroll-mt-24 py-16 md:py-20">
        <div className="container-page" data-gsap-reveal>
          <p className="eyebrow">Contoh penerapan</p>
          <h2 className="t-head mt-2 text-ink">Pilih yang paling mirip dengan tempat Anda</h2>
          {groups.map((group) => (
            <div key={group.title} className="mt-10">
              <h3 className="text-lg font-extrabold text-ink">{group.title}</h3>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((solution) => (
                  <Card
                    key={solution.slug}
                    href={`/solusi/${solution.slug}`}
                    title={solution.name}
                    text={solution.tagline}
                  />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </MotionSection>
    </>
  )
}
