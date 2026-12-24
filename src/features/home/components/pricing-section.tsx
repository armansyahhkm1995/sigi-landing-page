import { MotionSection } from '@/features/sigi/components/motion-section'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { UNIFIED_PLANS } from '@/features/home/content/home'

export function PricingSection() {
  return (
    <MotionSection className="bg-tint-sky py-16 md:py-20">
      <div className="container-page" data-gsap-reveal>
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Harga</p>
          <h2 className="t-head mt-2 text-ink">Paket sesuai kebutuhan</h2>
          <p className="t-body mt-3 text-ink-soft">
            Pilih satu produk untuk mulai, atau satukan{' '}
            <strong>Sigi ATS, Sigi HR, dan Sigi Mobile</strong> dalam satu paket Suite.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {UNIFIED_PLANS.map((plan) => (
            <div
              key={plan.name}
              className={
                plan.highlight
                  ? 'flex flex-col rounded-3xl border-2 border-brand bg-ink p-7 text-paper shadow-[0_24px_60px_-28px_rgba(22,104,184,0.45)]'
                  : 'flex flex-col rounded-3xl border border-line bg-paper p-7 text-ink'
              }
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

              <h3 className="mt-4 text-xl font-bold">{plan.name}</h3>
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
                    <CheckCircle2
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

        <div className="mt-8 flex flex-col items-center gap-3 text-center text-xs text-ink-soft">
          <p>
            Tersedia paket Enterprise (500+ karyawan / 2.000+ CV/bln) dan diskon 15% untuk
            pembayaran tahunan. CV duplikat atau file rusak tidak memotong kuota.
          </p>
          <Link href="/harga" className="btn-outline">
            Lihat rincian paket &amp; kalkulator biaya <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </MotionSection>
  )
}
