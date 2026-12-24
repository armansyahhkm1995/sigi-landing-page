import { MotionSection } from '@/features/sigi/components/motion-section'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function HrHero() {
  return (
    <MotionSection className="relative overflow-hidden bg-gradient-to-b from-tint-lavender via-paper to-paper pb-14 pt-12 md:pb-20 md:pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-8 h-[480px] w-[480px] rounded-full bg-accent-purple/15 blur-3xl"
      />

      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.2fr]">
        <div>
          <p
            data-hero-fade
            className="text-xs font-bold uppercase tracking-[0.1em] text-accent-purple"
          >
            Produk 02 · Sigi HR
          </p>
          <h1 className="t-display mt-4 text-ink">
            <span data-hero-word className="block">
              Core HRIS Rapi,
            </span>
            <span data-hero-word className="block text-brand">
              Tanpa Rumit ERP.
            </span>
          </h1>
          <p data-hero-fade className="t-body mt-5 max-w-xl text-ink-soft">
            Seluruh operasional HR harian — dari database karyawan, kehadiran, jadwal shift,
            approval berjenjang, hingga slip gaji dan penilaian kinerja — dalam satu platform bersih
            untuk tim HR non-IT.
          </p>
          <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/demo?interest=hris-mobile" className="btn">
              Minta demo Sigi HR
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="#kasus-hris" className="btn-outline">
              Pelajari selengkapnya
            </a>
          </div>
        </div>

        <div data-parallax="0.12" className="relative mx-auto w-full max-w-[660px] pb-6 pt-2">
          {/* Horizontal aligned benefit pills */}
          <div className="relative z-40 mb-5 flex flex-wrap items-center justify-center gap-2 sm:flex-nowrap">
            {[
              { dot: 'bg-accent-purple', text: 'Satu sumber data HR' },
              { dot: 'bg-brand', text: 'Fokus HR, tanpa ERP rumit' },
              { dot: 'bg-ok', text: 'Terhubung Sigi ATS & Mobile' },
            ].map((b, idx) => (
              <span key={b.text} data-enter="pop" className="inline-block">
                <div
                  data-float
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-paper px-3 py-1.5 text-[11px] max-sm:text-xs font-semibold text-ink shadow-md lg:text-xs"
                >
                  <span className={`h-2 w-2 shrink-0 rounded-full ${b.dot}`} />
                  {b.text}
                </div>
              </span>
            ))}
          </div>

          <div className="relative">
            <div data-enter="rise" className="relative z-10 w-[88%]">
              <div
                data-float
                className="overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_28px_70px_-34px_rgba(123,123,240,0.38)]"
              >
                <div className="flex items-center justify-between border-b border-line bg-tint-lavender/80 px-3.5 py-2">
                  <span className="text-[10px] max-sm:text-xs font-bold text-accent-purple">
                    Sigi HR · Data Karyawan
                  </span>
                  <span className="h-2 w-2 rounded-full bg-ok" />
                </div>
                <img
                  src="/screenshots/fitur/database-karyawan.jpg"
                  alt="Tampilan asli dashboard dan pipeline pada platform Sigi HR"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
            </div>

            <div data-enter="tilt" className="relative z-20 -mt-14 ml-auto w-[62%] sm:-mt-20">
              <div
                data-float
                className="overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_24px_55px_-24px_rgba(22,104,184,0.32)]"
              >
                <div className="flex items-center justify-between border-b border-line bg-tint-sky px-3 py-1.5">
                  <span className="text-[10px] max-sm:text-xs font-bold text-accent-deep">
                    Slip Gaji
                  </span>
                  <span className="rounded-full bg-paper px-2 py-0.5 text-[9px] max-sm:text-xs font-semibold text-ok">
                    Terpusat
                  </span>
                </div>
                <img
                  src="/screenshots/fitur/penggajian.jpg"
                  alt="Tampilan asli pengelolaan data dan verifikasi pada Sigi HR"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </MotionSection>
  )
}
