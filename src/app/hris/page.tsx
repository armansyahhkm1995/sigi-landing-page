import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { HRIS_PILLARS } from '@/data/content'

export const metadata: Metadata = {
  title: 'Core HRIS — Database Karyawan, Shift, Cuti & Slip Gaji',
  description:
    'Operasional HR harian yang rapi tanpa rumit ERP finance: database karyawan, jadwal shift, cuti, lembur, approval berjenjang, slip gaji, PPh 21 & BPJS.',
  alternates: { canonical: '/hris' },
}

export default function HrisPage() {
  return (
    <div className="py-14 lg:py-20">
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-tint-lavender px-3 py-1 text-xs font-semibold text-accent-purple">
              Produk 02 · Core HRIS
            </span>
            <h1 className="t-display mt-4 text-ink">
              <span className="block">Core HRIS Rapi,</span>
              <span className="block text-brand">Tanpa Rumit ERP.</span>
            </h1>
            <p className="t-body mt-4 text-ink-soft">
              Fokus penuh pada kebutuhan tim HR harian — dari database karyawan, jadwal kerja, cuti, lembur, hingga
              slip gaji dan ringkasan PPh 21 / BPJS.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/demo?interest=hris-mobile" className="btn">
                Jadwalkan Demo HRIS
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/harga#hris-pricing" className="btn-outline">
                Lihat Harga per Karyawan
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-line bg-paper shadow-[0_24px_60px_-30px_rgba(123,123,240,0.3)]">
              <img
                src="/screenshots/sigi-bgc-overview.png"
                alt="Tangkapan layar asli modul pengelolaan dan verifikasi kandidat SigiHR"
                className="w-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Framing Problem -> Bridge -> Case Study */}
        <section className="mt-16 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-line bg-tint-peach/60 p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-wait">Problem</p>
            <h2 className="mt-2 text-lg font-bold text-ink">Data HR Tersebar &amp; Software Kaku</h2>
            <p className="mt-2 text-sm text-ink-soft">
              Rekap absensi, kontrak, dan cuti tersebar di spreadsheet terpisah, sedangkan ERP besar membingungkan tim
              HR non-IT dengan menu akuntansi yang tidak diperlukan.
            </p>
          </div>
          <div className="rounded-3xl border border-line bg-tint-sky p-6">
            <p className="eyebrow">Bridging ke Solusi</p>
            <h2 className="mt-2 text-lg font-bold text-ink">Dashboard Khusus Peran HR</h2>
            <p className="mt-2 text-sm text-ink-soft">
              Setiap peran (HR, atasan, karyawan) hanya melihat menu dan tindakan yang relevan dengan pekerjaannya
              sehari-hari.
            </p>
          </div>
          <div className="rounded-3xl border border-line bg-tint-cyan/70 p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-ok">Ilustrasi Skenario</p>
            <h2 className="mt-2 text-lg font-bold text-ink">Dari Lolos Seleksi ke Karyawan Aktif</h2>
            <p className="mt-2 text-sm text-ink-soft">
              Begitu kandidat diterima di modul Rekrutmen AI, datanya langsung berlanjut ke Core HRIS &amp; Mobile App
              tanpa input ulang manual.
            </p>
          </div>
        </section>

        {/* 6 Pillars */}
        <section className="mt-16">
          <h2 className="t-head text-ink">6 Pilar Core HRIS SigiHR</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {HRIS_PILLARS.map((item) => (
              <div key={item.title} className="rounded-2xl border border-line bg-paper p-6">
                <CheckCircle2 className="h-5 w-5 text-ok" />
                <h3 className="mt-3 text-base font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
