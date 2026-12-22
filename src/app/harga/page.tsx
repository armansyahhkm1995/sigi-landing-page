import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2, Info } from 'lucide-react'
import { PricingEstimator } from '@/components/pricing-estimator'
import { ATS_PRICING_PLANS, HRIS_PRICING_PLANS } from '@/data/content'
import { formatRupiah } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Harga Modular — Kuota CV Rekrutmen AI & HRIS per Karyawan',
  description:
    'Skema harga adil untuk startup hingga enterprise: kuota CV gabungan (unlimited lowongan) untuk Rekrutmen AI, dan tarif per karyawan/bulan untuk Core HRIS.',
  alternates: { canonical: '/harga' },
}

export default function HargaPage() {
  return (
    <div className="py-14 lg:py-20">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-tint-sky px-3 py-1 text-xs font-semibold text-brand">
            Harga Early Access
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Struktur Harga Adil untuk Posisi Niche maupun Mass Hiring
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            Perusahaan kecil maupun besar membayar sesuai pemakaian nyata. Kunci harga Early Access dengan mulai dari{' '}
            <strong>Pilot Gratis 10–20 CV</strong>.
          </p>
        </div>

        {/* ATS Pricing */}
        <section className="mt-14">
          <h2 className="text-2xl font-bold text-ink">1. Rekrutmen AI (Kuota CV Gabungan)</h2>
          <p className="mt-1 text-sm text-ink-soft">
            Bebas membuka berapa pun lowongan aktif. Bayar sesuai jumlah CV unik yang berhasil diproses.
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {ATS_PRICING_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={
                  plan.highlight
                    ? 'flex flex-col rounded-2xl border-2 border-brand bg-tint-sky/40 p-6'
                    : 'flex flex-col rounded-2xl border border-line bg-white p-6'
                }
              >
                <div className="text-base font-bold text-ink">{plan.name}</div>
                <div className="mt-2 text-2xl font-extrabold text-ink">{plan.price}</div>
                <div className="text-xs font-semibold text-brand">{plan.unit}</div>
                <p className="mt-3 text-xs text-ink-soft">{plan.desc}</p>
                <ul className="mt-4 space-y-2 text-xs text-ink">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ok" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={plan.ctaHref}
                  className={
                    plan.highlight
                      ? 'mt-auto inline-flex min-h-11 items-center justify-center rounded-full bg-ink px-4 pt-0 text-sm font-semibold text-white hover:bg-accent-deep'
                      : 'mt-auto inline-flex min-h-11 items-center justify-center rounded-full border border-line bg-tint-sky/60 px-4 text-sm font-semibold text-ink hover:bg-tint-sky'
                  }
                >
                  {plan.ctaLabel}
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-tint bg-tint-sky p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-ink">
              <Info className="h-4 w-4 text-accent-deep" />
              Aturan Fair-Use Kuota CV
            </div>
            <ul className="mt-2 grid gap-2 text-xs text-ink-soft sm:grid-cols-2">
              <li>• CV duplikat (email/file sama), 0 KB, atau file rusak <strong>tidak memotong kuota</strong>.</li>
              <li>• Unlimited lowongan aktif: 10 lowongan × 10 CV atau 1 lowongan CS × 100 CV sama-sama sah.</li>
              <li>• Background Check dihitung terpisah agar hemat (hanya dipakai untuk 5–10% finalis).</li>
              <li>• Tersedia Top-Up kuota musiman saat lonjakan rekrutmen tanpa wajib naik paket.</li>
            </ul>
          </div>
        </section>

        {/* HRIS Pricing */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-ink">2. Core HRIS + Aplikasi Mobile (Per Karyawan / Bulan)</h2>
          <p className="mt-1 text-sm text-ink-soft">
            Fokus operasional HR &amp; slip gaji karyawan (tanpa modul akuntansi/finance ERP penuh).
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {HRIS_PRICING_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={
                  plan.highlight
                    ? 'rounded-2xl border-2 border-navy bg-ink p-6 text-white'
                    : 'rounded-2xl border border-line bg-white p-6'
                }
              >
                <div className="text-base font-bold">{plan.name}</div>
                <div className="mt-2 text-3xl font-extrabold">
                  {formatRupiah(plan.monthlyPerEmployee)}
                  <span className={plan.highlight ? 'text-sm font-normal text-paper/75' : 'text-sm font-normal text-ink-soft'}>
                    {' '}
                    /karyawan/bln
                  </span>
                </div>
                <p className={plan.highlight ? 'mt-2 text-sm text-paper/75' : 'mt-2 text-sm text-ink-soft'}>
                  {plan.desc}
                </p>
                <ul className="mt-4 space-y-2 text-sm">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2 className={plan.highlight ? 'mt-0.5 h-4 w-4 shrink-0 text-emerald-400' : 'mt-0.5 h-4 w-4 shrink-0 text-ok'} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <PricingEstimator />
          </div>
        </section>
      </div>
    </div>
  )
}
