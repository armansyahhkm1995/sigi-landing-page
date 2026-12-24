import { MotionSection } from '@/features/sigi/components/motion-section'
import { MARKET_STATS } from '@/features/site/content/content'

export function MarketProblems() {
  return (
    <MotionSection className="bg-paper py-14 md:py-16">
      <div className="container-page" data-gsap-reveal>
        <div className="max-w-2xl">
          <p className="eyebrow">Validasi Pasar</p>
          <h2 className="t-head mt-2 text-ink">
            Masalah rekrutmen, data HR, dan absensi saling terhubung
          </h2>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MARKET_STATS.map((stat) => (
            <div
              key={stat.value + stat.label}
              className="rounded-2xl border border-line bg-tint-sky/40 p-5"
            >
              <div className="text-3xl font-extrabold tracking-tight text-accent-deep">
                {stat.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-ink">{stat.label}</div>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{stat.detail}</p>
              <p className="mt-3 text-xs font-medium text-ink-soft/80">Sumber: {stat.source}</p>
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  )
}
