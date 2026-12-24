import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { FaqAccordion } from '@/features/site/components/faq-accordion'
import { ScreenShot, type Screen } from '@/features/site/components/screen-shot'
import { demoHref, PRODUCTS } from '@/features/site/content/products'
import type { ProductId } from '@/types/cms'

/** Bagian bersama halaman fitur dan contoh penerapan: pembuka, masalah, tanya jawab, ajakan demo. */
export function DetailHero({
  product,
  eyebrow,
  title,
  description,
  screen,
  note,
}: {
  product: ProductId
  eyebrow: string
  title: string
  description: string
  screen?: Screen | null
  note?: string
}) {
  const { label, href } = PRODUCTS[product]
  const comma = title.indexOf(', ')

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-tint-sky via-paper to-paper pb-14 pt-10 md:pb-20 md:pt-14">
      <div className={`container-page grid items-center gap-10 ${screen ? 'lg:grid-cols-2' : ''}`}>
        <div className="min-w-0">
          <p className="eyebrow">
            <Link href={href} className="hover:underline">
              {label}
            </Link>{' '}
            · {eyebrow}
          </p>
          <h1 className="t-big mt-4 text-ink">
            {comma < 0 ? (
              title
            ) : (
              <>
                <span className="block">{title.slice(0, comma + 1)}</span>
                <span className="block text-brand">{title.slice(comma + 2)}</span>
              </>
            )}
          </h1>
          {note && <p className="mt-4 text-sm font-semibold text-accent-orange">{note}</p>}
          <p className="t-body mt-5 max-w-xl text-ink-soft">{description}</p>
          <Link href={demoHref(product)} className="btn mt-8">
            Minta demo {label}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {screen && <ScreenShot screen={screen} alt={`Tampilan ${label}: ${title}`} />}
      </div>
    </section>
  )
}

export function Pains({ items }: { items: { title: string; description: string }[] }) {
  if (items.length === 0) return null

  return (
    <section className="bg-tint-peach py-14 md:py-20">
      <div className="container-page" data-reveal>
        <h2 className="t-head text-ink">Masalah yang sering terjadi</h2>
        <ul
          className={`mt-8 grid gap-4 ${items.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}
        >
          {items.map((item) => (
            <li
              key={item.title}
              className="rounded-2xl border border-accent-orange/30 bg-paper p-5"
            >
              <h3 className="text-base font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Faqs({ items }: { items: { question: string; answer: string }[] }) {
  if (items.length === 0) return null

  return (
    <section className="py-14 md:py-20">
      <div className="container-page max-w-3xl" data-reveal>
        <h2 className="t-head text-ink">Pertanyaan umum</h2>
        <div className="mt-8">
          <FaqAccordion items={items.map((item) => ({ q: item.question, a: item.answer }))} />
        </div>
      </div>
    </section>
  )
}

export function ProductCta({ product }: { product: ProductId }) {
  const { label } = PRODUCTS[product]

  return (
    <section className="bg-night py-20 text-center text-paper">
      <div className="container-page" data-reveal>
        <h2 className="t-big mx-auto max-w-2xl">Coba {label} di perusahaan Anda</h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-paper/75">
          Lihat alurnya langsung dengan contoh dari kebutuhan tim Anda.
        </p>
        <Link href={demoHref(product)} className="btn-on-dark mt-8">
          Minta demo {label}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
