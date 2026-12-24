import { MotionSection } from '@/features/sigi/components/motion-section'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { CALCULATORS, UPCOMING_CALCULATORS } from '@/features/tools/registry'
import { ACCENTS } from '@/features/tools/content/tools'

export function ToolsGrid() {
  return (
    <MotionSection id="daftar-kalkulator" className="bg-paper py-16 md:py-20">
      <div className="container-page" data-gsap-reveal>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CALCULATORS.map((calculator, index) => {
            const accent = ACCENTS[index % ACCENTS.length]
            return (
              <li key={calculator.slug}>
                <Link
                  href={`/tools/${calculator.slug}`}
                  className={`group flex h-full flex-col rounded-3xl border border-line/80 ${accent.bg} p-6 transition hover:-translate-y-0.5 hover:shadow-[0_20px_48px_-28px_rgba(17,17,20,0.28)]`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`h-2.5 w-2.5 rounded-full ${accent.dot}`} />
                  </div>
                  <h2 className="mt-4 text-lg font-extrabold text-ink">{calculator.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{calculator.summary}</p>
                  <span
                    className={`mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold ${accent.text}`}
                  >
                    Buka kalkulator{' '}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            )
          })}

          {UPCOMING_CALCULATORS.map((calculator, index) => {
            const accent = ACCENTS[(CALCULATORS.length + index) % ACCENTS.length]
            return (
              <li key={calculator.slug} className="opacity-80">
                <div
                  className={`flex h-full flex-col rounded-3xl border border-line/80 ${accent.bg} p-6`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`h-2.5 w-2.5 rounded-full ${accent.dot}`} />
                    <span className="rounded-full bg-paper px-2.5 py-0.5 text-[11px] max-sm:text-xs font-semibold text-ink-soft">
                      Segera hadir
                    </span>
                  </div>
                  <h2 className="mt-4 text-lg font-extrabold text-ink">{calculator.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{calculator.summary}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </MotionSection>
  )
}
