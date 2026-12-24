import { MotionSection } from '@/features/sigi/components/motion-section'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function AtsHero() {
  return (
    <MotionSection className="relative overflow-hidden bg-gradient-to-b from-tint-sky via-paper to-paper pb-14 pt-12 md:pb-20 md:pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-8 h-[480px] w-[480px] rounded-full bg-accent-blue/10 blur-3xl"
      />

      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.2fr]">
        <div>
          <p data-hero-fade className="eyebrow">
            Produk 01 · Sigi ATS
          </p>
          <h1 className="t-display mt-4 text-ink">
            <span data-hero-word className="block">
              Saring CV Objektif,
            </span>
            <span data-hero-word className="block text-brand">
              Verifikasi Lebih Aman.
            </span>
          </h1>
          <p data-hero-fade className="t-body mt-5 max-w-xl text-ink-soft">
            Dari daftar kandidat yang sudah di-screen, ringkasan hasil penilaian, hingga hasil
            Background Check berbasis persetujuan UU PDP — semua dirancang agar tim HR mengambil
            keputusan lebih cepat dan percaya diri.
          </p>
          <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/demo?interest=ats-starter" className="btn">
              Minta demo Sigi ATS
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="#breakdown-ats" className="btn-outline">
              Pelajari selengkapnya
            </a>
          </div>
        </div>

        {/* 3 Floating Sigi ATS Frontend Visuals: Daftar Kandidat, Hasil Screen, Hasil Background Check */}
        <div
          data-parallax="0.12"
          className="relative mx-auto w-full max-w-[660px] pb-6 pt-2 sm:pb-10"
        >
          {/* Horizontal aligned benefit pills */}
          <div className="relative z-40 mb-5 flex flex-wrap items-center justify-center gap-2 sm:flex-nowrap">
            {[
              { dot: 'bg-brand', text: 'Daftar kandidat terurut' },
              { dot: 'bg-accent-purple', text: 'Alasan skor transparan' },
              { dot: 'bg-ok', text: 'BGC wajib consent UU PDP' },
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
            {/* Main Visual 1: Daftar Kandidat / Dashboard Sigi ATS */}
            <div data-enter="rise" className="relative z-10 w-[86%]">
              <div
                data-float
                className="overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_28px_70px_-34px_rgba(22,104,184,0.38)]"
              >
                <div className="flex items-center justify-between border-b border-line bg-tint-sky/70 px-3.5 py-2">
                  <span className="text-[10px] max-sm:text-xs font-bold text-accent-deep">
                    Daftar Kandidat &amp; Screening
                  </span>
                  <span className="h-2 w-2 rounded-full bg-ok" />
                </div>
                <img
                  src="/screenshots/fitur/pipeline-rekrutmen.jpg"
                  alt="Tampilan asli daftar kandidat dan dashboard screening Sigi ATS"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Overlapping Visual 2: Hasil Background Check */}
            <div data-enter="tilt" className="relative z-20 -mt-14 ml-auto mr-0 w-[62%] sm:-mt-20">
              <div
                data-float
                className="overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_24px_55px_-24px_rgba(26,168,157,0.38)]"
              >
                <div className="flex items-center justify-between border-b border-line bg-tint-cyan/80 px-3 py-1.5">
                  <span className="text-[10px] max-sm:text-xs font-bold text-ok">
                    Hasil Background Check
                  </span>
                  <span className="rounded-full bg-paper px-2 py-0.5 text-[9px] max-sm:text-xs font-semibold text-ok">
                    UU PDP
                  </span>
                </div>
                <img
                  src="/screenshots/fitur/screening-cv.jpg"
                  alt="Tampilan asli hasil Background Check dan status persetujuan pada Sigi ATS"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Overlapping Visual 3: Ringkasan Hasil Screening CV */}
            <div
              data-enter="rise"
              className="absolute -left-2 bottom-4 z-30 hidden w-[215px] sm:block"
            >
              <div
                data-float
                className="rounded-2xl border border-line bg-paper p-3.5 shadow-[0_22px_50px_-24px_rgba(17,17,20,0.35)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] max-sm:text-xs font-bold uppercase tracking-wider text-accent-deep">
                    Hasil Screening
                  </span>
                  <span className="rounded-full bg-tint-cyan px-2 py-0.5 text-[10px] max-sm:text-xs font-bold text-ok">
                    Layak
                  </span>
                </div>
                <div className="mt-2 space-y-1.5 text-[11px] max-sm:text-xs">
                  <div className="flex justify-between rounded-lg bg-tint-sky/70 px-2.5 py-1">
                    <span className="text-ink-soft">Keahlian</span>
                    <span className="font-bold text-ink">Sesuai</span>
                  </div>
                  <div className="flex justify-between rounded-lg bg-tint-sky/70 px-2.5 py-1">
                    <span className="text-ink-soft">Pengalaman</span>
                    <span className="font-bold text-ink">Memenuhi</span>
                  </div>
                  <div className="flex justify-between rounded-lg bg-tint-cyan/60 px-2.5 py-1">
                    <span className="text-ink-soft">Red Flags</span>
                    <span className="font-bold text-ok">Bersih</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MotionSection>
  )
}
