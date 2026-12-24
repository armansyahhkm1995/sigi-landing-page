import { MotionSection } from '@/features/sigi/components/motion-section'
import { ScreenShot } from '@/features/site/components/screen-shot'
import { CheckCircle2 } from 'lucide-react'
import { HR_SCREENS, HRIS_CASES } from '@/features/sigi/content/hr'

export function HrCases() {
  return (
    <MotionSection id="kasus-hris" className="bg-paper py-16 md:py-24">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center" data-gsap-reveal>
          <p className="text-xs font-bold uppercase tracking-[0.1em] text-accent-purple">
            23 Fitur Inti Sigi HR
          </p>
          <h2 className="t-head mt-2 text-ink">
            Setiap tantangan operasional HR diterjemahkan menjadi solusi nyata
          </h2>
          <p className="t-body mt-3 text-ink-soft">
            Fokus pada alur ketenagakerjaan utama — tanpa menu akuntansi atau ERP finance yang
            membingungkan tim.
          </p>
        </div>

        <div className="mt-14 space-y-20">
          {HRIS_CASES.map((item, idx) => {
            const Icon = item.icon
            const reverse = idx % 2 === 1
            return (
              <article
                key={item.number}
                data-gsap-reveal
                className="grid items-center gap-10 lg:grid-cols-12"
              >
                <div
                  className={
                    reverse ? 'space-y-4 lg:order-2 lg:col-span-6' : 'space-y-4 lg:col-span-6'
                  }
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-tint-lavender text-accent-purple">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">
                      Kasus {item.number} · {item.audience}
                    </span>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="rounded-2xl border border-accent-orange/30 bg-tint-peach p-5">
                      <p className="text-xs font-bold uppercase tracking-wider text-accent-orange">
                        Problem
                      </p>
                      <h3 className="mt-1.5 text-base font-bold text-ink">{item.problemTitle}</h3>
                      <p className="mt-1.5 leading-relaxed text-ink-soft">{item.problem}</p>
                    </div>

                    <div className="rounded-2xl border border-brand/30 bg-tint-sky p-5">
                      <p className="eyebrow">Benefit / Masalah yang Hilang</p>
                      <h3 className="mt-1.5 text-base font-bold text-ink">{item.benefitTitle}</h3>
                      <p className="mt-1.5 leading-relaxed text-ink">{item.benefit}</p>
                    </div>

                    <div className="rounded-2xl border border-ok/35 bg-tint-cyan p-5">
                      <p className="text-xs font-bold uppercase tracking-wider text-ok">
                        Fitur Sigi HR
                      </p>
                      <h3 className="mt-1.5 text-base font-bold text-ink">{item.featureTitle}</h3>
                      <ul className="mt-2 space-y-1.5 text-ink-soft">
                        {item.features.map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ok" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className={reverse ? 'lg:order-1 lg:col-span-6' : 'lg:col-span-6'}>
                  <div data-enter="rise">
                    <ScreenShot
                      screen={{ src: HR_SCREENS[item.number], phone: false }}
                      alt={`Tampilan Sigi HR: ${item.featureTitle}`}
                    />
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </MotionSection>
  )
}
