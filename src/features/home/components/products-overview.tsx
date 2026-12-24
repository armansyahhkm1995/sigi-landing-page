import { MotionSection } from '@/features/sigi/components/motion-section'
import { ArrowRight, FileSearch, Smartphone, Users } from 'lucide-react'

export function ProductsOverview() {
  return (
    <MotionSection id="tiga-produk" className="border-t border-line/70 bg-paper py-16 md:py-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center" data-gsap-reveal>
          <p className="eyebrow">Ekosistem SigiHR</p>
          <h2 className="t-head mt-2 text-ink">3 produk saling terhubung</h2>
          <p className="t-body mt-3 text-ink-soft">
            Masing-masing dirancang untuk menyelesaikan masalah utama HR dari hulu hingga hilir.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3" data-gsap-reveal>
          <a
            href="#sigi-ats"
            className="group flex flex-col rounded-3xl border border-line bg-tint-sky p-7 transition hover:border-brand/50"
          >
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-paper text-brand">
              <FileSearch className="h-5 w-5" />
            </div>
            <p className="eyebrow mt-5">Produk 01</p>
            <h3 className="mt-1 text-xl font-bold text-ink">Sigi ATS</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Screening CV deterministik 9 metrik &amp; Background Check berbasis persetujuan UU
              PDP.
            </p>
            <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-accent-deep group-hover:underline">
              Lihat alur <ArrowRight className="h-4 w-4" />
            </span>
          </a>

          <a
            href="#sigi-hr"
            className="group flex flex-col rounded-3xl border border-line bg-tint-lavender p-7 transition hover:border-accent-purple/50"
          >
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-paper text-accent-purple">
              <Users className="h-5 w-5" />
            </div>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.1em] text-accent-purple">
              Produk 02
            </p>
            <h3 className="mt-1 text-xl font-bold text-ink">Sigi HR</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Database karyawan, shift, cuti, lembur, slip gaji, ringkasan PPh 21 &amp; BPJS tanpa
              rumit ERP.
            </p>
            <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-ink group-hover:underline">
              Lihat alur <ArrowRight className="h-4 w-4" />
            </span>
          </a>

          <a
            href="#sigi-mobile"
            className="group flex flex-col rounded-3xl border border-line bg-tint-cyan p-7 transition hover:border-ok/60"
          >
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-paper text-ok">
              <Smartphone className="h-5 w-5" />
            </div>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.1em] text-ok">Produk 03</p>
            <h3 className="mt-1 text-xl font-bold text-ink">Sigi Mobile</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Absensi wajah, anti-Fake GPS, antrean offline tanpa sinyal, pengajuan &amp; approval
              di ponsel.
            </p>
            <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-ok group-hover:underline">
              Lihat alur <ArrowRight className="h-4 w-4" />
            </span>
          </a>
        </div>
      </div>
    </MotionSection>
  )
}
