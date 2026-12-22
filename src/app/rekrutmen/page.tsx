import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, FileCheck2, ShieldAlert, ShieldCheck, UserCheck } from 'lucide-react'
import { SCREENING_METRICS } from '@/data/content'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Rekrutmen AI — Resume Screening & Background Check UU PDP',
  description:
    'Saring CV lebih cepat dengan skoring deterministik 9 metrik tanpa halusinasi dan cek jejak digital kandidat berbasis persetujuan UU PDP.',
  alternates: { canonical: '/rekrutmen' },
}

export default function RekrutmenPage() {
  return (
    <div className="py-14 lg:py-20">
      <div className="container-page">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
            Pintu Masuk 1 • Rekrutmen AI
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">
            Resume Screening &amp; Background Check yang Transparan dan Etis
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">
            Bantu tim HR menyaring ratusan CV dengan alasan skor yang jelas, lalu jalankan pemeriksaan jejak digital
            hanya pada finalis yang sudah memberikan persetujuan sesuai <strong>UU PDP No. 27 Tahun 2022</strong>.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/demo?interest=pilot-ats"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-brand px-6 text-sm font-semibold text-white hover:bg-brand-hover"
            >
              Ajukan Pilot Gratis {siteConfig.pilotQuotaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/tools/kalkulator-hemat-waktu-screening"
              className="inline-flex min-h-12 items-center rounded-xl border border-border-soft bg-white px-6 text-sm font-semibold text-navy hover:bg-canvas"
            >
              Hitung Penghematan Waktu
            </Link>
          </div>
        </div>

        {/* Resume Screening 9 metrics */}
        <section className="mt-16">
          <div className="flex items-center gap-2 text-brand">
            <FileCheck2 className="h-5 w-5" />
            <h2 className="text-2xl font-bold text-navy">1. Resume Screening Deterministik (9 Metrik)</h2>
          </div>
          <p className="mt-2 max-w-2xl text-sm text-ink-muted">
            Setiap CV dinilai menggunakan rubrik bobot yang konsisten sehingga hasil dapat dijelaskan kembali kepada
            Hiring Manager maupun audit internal.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SCREENING_METRICS.map((m) => (
              <div key={m.name} className="rounded-2xl border border-border-soft bg-white p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-navy">{m.name}</h3>
                  <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-bold text-brand">
                    {m.weight}
                  </span>
                </div>
                <p className="mt-2 text-sm text-ink-muted">{m.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Background Check UU PDP */}
        <section className="mt-16 rounded-3xl border border-border-soft bg-white p-8 lg:p-10">
          <div className="flex items-center gap-2 text-ok">
            <ShieldCheck className="h-6 w-6" />
            <h2 className="text-2xl font-bold text-navy">2. Background Check &amp; Analisis Sentimen (UU PDP)</h2>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted">
            Berbeda dari alat scraping liar, SigiHR menempatkan <strong>persetujuan kandidat</strong> dan{' '}
            <strong>verifikasi manusia</strong> sebagai syarat utama.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-canvas p-5">
              <UserCheck className="h-5 w-5 text-navy" />
              <h3 className="mt-3 text-base font-bold text-navy">Wajib Consent Kandidat</h3>
              <p className="mt-1.5 text-sm text-ink-muted">
                Kandidat menerima tautan persetujuan digital sebelum pengecekan jejak digital dimulai, lengkap dengan
                catatan audit.
              </p>
            </div>
            <div className="rounded-2xl bg-canvas p-5">
              <ShieldAlert className="h-5 w-5 text-brand" />
              <h3 className="mt-3 text-base font-bold text-navy">Human-in-the-Loop</h3>
              <p className="mt-1.5 text-sm text-ink-muted">
                Indikasi kata kunci dan sentimen tidak pernah menolak kandidat secara otomatis — HR wajib meninjau
                konteksnya.
              </p>
            </div>
            <div className="rounded-2xl bg-canvas p-5">
              <CheckCircle2 className="h-5 w-5 text-ok" />
              <h3 className="mt-3 text-base font-bold text-navy">Hanya Untuk Finalis</h3>
              <p className="mt-1.5 text-sm text-ink-muted">
                Biaya tetap terkendali karena Background Check umumnya hanya dijalankan pada 5–10% kandidat finalis.
              </p>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mt-14 rounded-3xl bg-navy p-8 text-white lg:flex lg:items-center lg:justify-between lg:p-10">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold">Siap Menguji dengan 10–20 CV Asli?</h2>
            <p className="mt-2 text-sm text-slate-300">
              Mulai tanpa migrasi HRIS lama, dilengkapi Mutual NDA &amp; DPA dan opsi hapus permanen bila tidak lanjut.
            </p>
          </div>
          <Link
            href="/demo?interest=pilot-ats"
            className="mt-6 inline-flex min-h-12 shrink-0 items-center gap-2 rounded-xl bg-brand px-6 text-sm font-semibold text-white hover:bg-brand-hover lg:mt-0"
          >
            Jadwalkan Pilot Gratis <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </div>
  )
}
