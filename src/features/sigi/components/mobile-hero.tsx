import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function MobileHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-tint-cyan/70 via-paper to-paper pb-14 pt-12 md:pb-20 md:pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-8 h-[480px] w-[480px] rounded-full bg-ok/15 blur-3xl"
      />

      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.2fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.1em] text-ok">
            Produk 03 · Sigi Mobile
          </p>
          <h1 className="t-display mt-4 text-ink">
            <span className="block">Kerja Harian Lebih Mudah,</span>
            <span className="block text-brand">Langsung dari Ponsel.</span>
          </h1>
          <p className="t-body mt-5 max-w-xl text-ink-soft">
            Dirancang untuk <strong>Employee</strong> dan <strong>HR / Atasan</strong> — absensi
            wajah on-device tanpa menyimpan foto, pengajuan mandiri, approval satu ketukan, slip
            gaji, hingga pengumuman perusahaan yang tersambung langsung ke <strong>Sigi HR</strong>.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/demo?interest=hris-mobile" className="btn">
              Minta demo Sigi Mobile
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="#kasus-mobile" className="btn-outline">
              Pelajari selengkapnya
            </a>
          </div>
        </div>

        <div className="anim-hero-rise relative mx-auto w-full max-w-[640px] pb-6 pt-2">
          {/* Horizontal aligned benefit pills */}
          <div className="relative z-40 mb-6 flex flex-wrap items-center justify-center gap-2 sm:flex-nowrap">
            {[
              { dot: 'bg-ok', text: 'Foto wajah tidak disimpan' },
              { dot: 'bg-brand', text: 'Tetap jalan tanpa sinyal' },
              { dot: 'bg-accent-purple', text: 'Approval cepat dari HP' },
            ].map((b, idx) => (
              <div
                key={b.text}
                className="anim-float inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-paper px-3 py-1.5 text-[11px] max-sm:text-xs font-semibold text-ink shadow-md lg:text-xs"
                style={{
                  animationDuration: `${4.6 + idx * 0.5}s`,
                  animationDelay: `${idx * 0.3}s`,
                }}
              >
                <span className={`h-2 w-2 shrink-0 rounded-full ${b.dot}`} />
                {b.text}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <div
              className="anim-float w-[150px] overflow-hidden rounded-[1.8rem] border-[6px] border-ink bg-ink p-1 shadow-[0_24px_55px_-25px_rgba(17,17,20,0.4)] sm:w-[175px]"
              style={{ animationDuration: '5.5s', animationDelay: '0.4s' }}
            >
              <img
                src="/screenshots/mobile-face-recognition.webp"
                alt="Tampilan asli verifikasi wajah Sigi Mobile"
                className="aspect-[480/948] w-full rounded-[1.35rem] object-cover object-top"
              />
            </div>
            <div
              className="anim-float -mt-6 w-[170px] overflow-hidden rounded-[2rem] border-[6px] border-ink bg-ink p-1 shadow-[0_28px_65px_-24px_rgba(22,104,184,0.45)] sm:w-[205px]"
              style={{ animationDuration: '4.9s' }}
            >
              <img
                src="/screenshots/mobile-home.webp"
                alt="Tampilan asli beranda Sigi Mobile"
                className="aspect-[480/948] w-full rounded-[1.55rem] object-cover object-top"
              />
            </div>
            <div
              className="anim-float hidden w-[150px] overflow-hidden rounded-[1.8rem] border-[6px] border-ink bg-ink p-1 shadow-[0_24px_55px_-25px_rgba(17,17,20,0.4)] sm:block sm:w-[175px]"
              style={{ animationDuration: '6s', animationDelay: '0.9s' }}
            >
              <img
                src="/screenshots/mobile-approvals.webp"
                alt="Tampilan asli kotak persetujuan Sigi Mobile"
                className="aspect-[480/948] w-full rounded-[1.35rem] object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
