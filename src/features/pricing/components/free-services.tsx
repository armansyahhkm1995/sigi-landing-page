import { MotionSection } from '@/features/sigi/components/motion-section'
import { FREE_INCLUDED_SERVICES } from '@/features/pricing/content/pricing'

export function FreeServices() {
  return (
    <MotionSection className="bg-tint-cyan/60 py-16 md:py-20">
      <div className="container-page" data-gsap-reveal>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.1em] text-ok">
            Termasuk di Semua Paket
          </p>
          <h2 className="t-head mt-2 text-ink">
            Layanan gratis setiap kali Anda memilih paket Sigi mana pun
          </h2>
          <p className="t-body mt-3 text-ink-soft">
            Tidak ada biaya setup tersembunyi — tim kami mendampingi sampai sistem benar-benar
            berjalan lancar di perusahaan Anda.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FREE_INCLUDED_SERVICES.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="rounded-3xl border border-line bg-paper p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-tint-cyan text-ok">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </MotionSection>
  )
}
