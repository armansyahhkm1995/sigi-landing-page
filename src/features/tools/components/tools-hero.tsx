import { MotionSection } from '@/features/sigi/components/motion-section'
import Link from 'next/link'
import { ArrowRight, Calculator } from 'lucide-react'
import { CALCULATORS } from '@/features/tools/registry'

export function ToolsHero() {
  return (
    <MotionSection className="relative overflow-hidden bg-gradient-to-b from-tint-lavender/75 via-paper to-paper pb-14 pt-12 md:pb-20 md:pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-8 h-[460px] w-[460px] rounded-full bg-accent-purple/15 blur-3xl"
      />

      <div className="container-page relative grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p
            data-hero-fade
            className="text-xs font-bold uppercase tracking-[0.1em] text-accent-purple"
          >
            Tools Gratis
          </p>
          <h1 className="t-display mt-4 text-ink">
            <span data-hero-word className="block">
              Kalkulator HR,
            </span>
            <span data-hero-word className="block text-brand">
              langsung pakai.
            </span>
          </h1>
          <p data-hero-fade className="t-body mt-5 max-w-xl text-ink-soft">
            Hitung otomatis tanpa daftar dan tanpa tombol ribet. Hasil, rumus, dan dasar
            ketentuannya tampil seketika saat Anda mengetik.
          </p>
          <div data-hero-fade className="mt-8 flex flex-wrap gap-3">
            <a href="#daftar-kalkulator" className="btn">
              Pilih kalkulator
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link href="/demo?interest=suite-enterprise" className="btn-outline">
              Coba Ekosistem SigiHR
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div
            data-float
            className="rounded-3xl border border-line bg-tint-lavender p-6 shadow-[0_24px_60px_-34px_rgba(123,123,240,0.45)] md:p-8"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-paper text-accent-purple shadow-sm">
                <Calculator className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm font-extrabold text-ink">
                  {CALCULATORS.length} Kalkulator Siap Pakai
                </p>
                <p className="text-xs text-ink-soft">Live calculation · Dasar hukum Indonesia</p>
              </div>
            </div>

            <div data-hero-fade className="mt-5 flex flex-wrap gap-2">
              {CALCULATORS.map((calc, idx) => (
                <span
                  key={calc.slug}
                  data-float
                  className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-semibold text-ink shadow-sm"
                  style={{
                    animationDuration: `${4.6 + (idx % 4) * 0.55}s`,
                    animationDelay: `${(idx % 3) * 0.25}s`,
                  }}
                >
                  {calc.title.replace(/^Kalkulator /, '')}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MotionSection>
  )
}
