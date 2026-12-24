import { MotionSection } from '@/features/sigi/components/motion-section'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function MobileHero() {
  return (
    <MotionSection className="relative overflow-hidden bg-gradient-to-b from-tint-cyan/70 via-paper to-paper pb-14 pt-12 md:pb-20 md:pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-8 h-[480px] w-[480px] rounded-full bg-ok/15 blur-3xl"
      />

      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.2fr]">
        <div>
          <p data-hero-fade className="text-xs font-bold uppercase tracking-[0.1em] text-ok">
            Produk 03 · Sigi Mobile
          </p>
          <h1 className="t-display mt-4 text-ink">
            <span data-hero-word className="block">
              Kerja Harian Lebih Mudah,
            </span>
            <span data-hero-word className="block text-brand">
              Langsung dari Ponsel.
            </span>
          </h1>
          <p data-hero-fade className="t-body mt-5 max-w-xl text-ink-soft">
            Dirancang untuk <strong>Employee</strong> dan <strong>HR / Atasan</strong> — absensi
            wajah on-device tanpa menyimpan foto, pengajuan mandiri, approval satu ketukan, slip
            gaji, hingga pengumuman perusahaan yang tersambung langsung ke <strong>Sigi HR</strong>.
          </p>
          <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/demo?interest=hris-mobile" className="btn">
              Minta demo Sigi Mobile
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="#kasus-mobile" className="btn-outline">
              Pelajari selengkapnya
            </a>
          </div>
        </div>

        <div data-parallax="0.12" className="relative mx-auto w-full max-w-[640px] pb-6 pt-2">
          {/* Horizontal aligned benefit pills */}
          <div className="relative z-40 mb-6 flex flex-wrap items-center justify-center gap-2 sm:flex-nowrap">
            {[
              { dot: 'bg-ok', text: 'Foto wajah tidak disimpan' },
              { dot: 'bg-brand', text: 'Tetap jalan tanpa sinyal' },
              { dot: 'bg-accent-purple', text: 'Approval cepat dari HP' },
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

          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <div data-enter="rise" className="w-[150px] sm:w-[175px]">
              <div
                data-float
                className="overflow-hidden rounded-[1.8rem] border-[6px] border-ink bg-ink p-1 shadow-[0_24px_55px_-25px_rgba(17,17,20,0.4)]"
              >
                <img
                  src="/screenshots/mobile-face-recognition.webp"
                  alt="Tampilan asli verifikasi wajah Sigi Mobile"
                  className="aspect-[480/948] w-full rounded-[1.35rem] object-cover object-top"
                />
              </div>
            </div>
            <div data-enter="tilt" className="-mt-6 w-[170px] sm:w-[205px]">
              <div
                data-float
                className="overflow-hidden rounded-[2rem] border-[6px] border-ink bg-ink p-1 shadow-[0_28px_65px_-24px_rgba(22,104,184,0.45)]"
              >
                <img
                  src="/screenshots/mobile-home.webp"
                  alt="Tampilan asli beranda Sigi Mobile"
                  className="aspect-[480/948] w-full rounded-[1.55rem] object-cover object-top"
                />
              </div>
            </div>
            <div data-enter="rise" className="hidden w-[150px] sm:block sm:w-[175px]">
              <div
                data-float
                className="overflow-hidden rounded-[1.8rem] border-[6px] border-ink bg-ink p-1 shadow-[0_24px_55px_-25px_rgba(17,17,20,0.4)]"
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
      </div>
    </MotionSection>
  )
}
