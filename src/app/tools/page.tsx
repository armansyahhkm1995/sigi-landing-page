import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Calculator } from 'lucide-react'
import { CALCULATORS } from '@/features/tools/registry'

export const metadata: Metadata = {
  title: 'Kalkulator HR Gratis Indonesia',
  description:
    'Kumpulan kalkulator HR gratis untuk membantu tim HR menghitung hemat waktu screening CV, lembur, THR, upah harian, PKWT, pesangon, cuti proporsional, bonus, cost per hire, dan turnover.',
  alternates: { canonical: '/tools' },
}

export default function ToolsPage() {
  return (
    <div className="py-14 lg:py-20">
      <div className="container-page">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
            Tools Gratis untuk Tim HR
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">
            10 Kalkulator HR Praktis &amp; Gratis
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Langsung pakai tanpa daftar untuk mempercepat hitungan rekrutmen dan administrasi HR harian sesuai rumus
            umum &amp; regulasi ketenagakerjaan Indonesia.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CALCULATORS.map((calc, idx) => (
            <Link
              key={calc.slug}
              href={`/tools/${calc.slug}`}
              className="group flex flex-col rounded-2xl border border-border-soft bg-white p-6 transition hover:border-brand/50 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Calculator className="h-5 w-5" />
                </div>
                {idx === 0 && (
                  <span className="rounded-full bg-ok-soft px-2.5 py-0.5 text-[11px] font-semibold text-ok">
                    Baru
                  </span>
                )}
              </div>
              <h2 className="mt-4 text-lg font-bold text-navy group-hover:text-brand">{calc.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{calc.summary}</p>
              <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-brand">
                Buka Kalkulator <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
