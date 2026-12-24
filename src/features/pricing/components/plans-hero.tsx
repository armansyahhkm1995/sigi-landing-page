import { MotionSection } from '@/features/sigi/components/motion-section'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { UNIFIED_PLANS } from '@/features/pricing/content/pricing'

export function PlansHero() {
  return (
    <MotionSection className="relative overflow-hidden bg-gradient-to-b from-tint-sky via-paper to-paper pb-16 pt-12 md:pb-20 md:pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-8 h-[460px] w-[460px] rounded-full bg-accent-blue/10 blur-3xl"
      />
      <div className="container-page relative">
        <div className="mx-auto max-w-3xl text-center">
          <p data-hero-fade className="eyebrow">
            Harga
          </p>
          <h1 className="t-display mt-3 text-ink">
            <span data-hero-word className="block">
              Paket sesuai kebutuhan,
            </span>
            <span data-hero-word className="block text-brand">
              skalabel untuk tim Anda.
            </span>
          </h1>
          <p data-hero-fade className="t-body mt-4 text-ink-soft">
            Mulai dari <strong>Sigi ATS</strong> saja, <strong>Sigi HR + Sigi Mobile</strong>, atau
            gabungkan seluruhnya dalam <strong>Sigi Suite</strong> dengan diskon volume otomatis di
            atas 100 karyawan.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3" data-gsap-reveal>
          {UNIFIED_PLANS.map((plan) => (
            <div
              key={plan.name}
              data-float={plan.highlight || undefined}
              className={
                plan.highlight
                  ? 'flex flex-col rounded-3xl border-2 border-brand bg-ink p-7 text-paper shadow-[0_24px_60px_-28px_rgba(22,104,184,0.45)]'
                  : 'flex flex-col rounded-3xl border border-line bg-paper p-7 text-ink'
              }
              style={plan.highlight ? { animationDuration: '5.5s' } : undefined}
            >
              <span
                className={
                  plan.highlight
                    ? 'w-fit rounded-full bg-brand px-3 py-1 text-xs font-semibold text-paper'
                    : 'w-fit rounded-full bg-tint-sky px-3 py-1 text-xs font-semibold text-accent-deep'
                }
              >
                {plan.badge}
              </span>

              <h2 className="mt-4 text-xl font-bold">{plan.name}</h2>
              <div className="mt-2 text-3xl font-extrabold tracking-tight">
                {plan.price}
                <span
                  className={
                    plan.highlight
                      ? 'text-sm font-normal text-paper/70'
                      : 'text-sm font-normal text-ink-soft'
                  }
                >
                  {' '}
                  {plan.unit}
                </span>
              </div>
              <p
                className={
                  plan.highlight ? 'mt-3 text-sm text-paper/75' : 'mt-3 text-sm text-ink-soft'
                }
              >
                {plan.desc}
              </p>

              <ul className="mt-6 space-y-2.5 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check
                      className={
                        plan.highlight
                          ? 'mt-0.5 h-4 w-4 shrink-0 text-accent-teal'
                          : 'mt-0.5 h-4 w-4 shrink-0 text-ok'
                      }
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.ctaHref}
                className={plan.highlight ? 'btn-on-dark mt-8 w-full' : 'btn mt-8 w-full'}
              >
                {plan.ctaLabel}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  )
}
