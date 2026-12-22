'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { ArrowRight, Calculator } from 'lucide-react'
import { getCalculatorBySlug } from './registry'
import { FIELD_KIND, type CalculationOutcome, type CalculationValues } from './types'

export function CalculatorWidget({ slug }: { slug: string }) {
  const calculator = getCalculatorBySlug(slug)

  const [values, setValues] = useState<CalculationValues>(() => {
    const initial: CalculationValues = {}
    if (calculator) {
      for (const field of calculator.fields) {
        initial[field.name] = field.defaultValue ?? (field.options?.[0]?.value ?? '')
      }
    }
    return initial
  })

  const [outcome, setOutcome] = useState<CalculationOutcome | null>(null)

  if (!calculator) return null

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!calculator) return
    setOutcome(calculator.calculate(values))
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-3xl border border-border-soft bg-white p-6 shadow-sm lg:col-span-6"
      >
        {calculator.fields.map((field) => (
          <div key={field.name}>
            <label htmlFor={`calc-${field.name}`} className="block text-sm font-semibold text-navy">
              {field.label}
            </label>
            {field.kind === FIELD_KIND.SELECT && field.options ? (
              <select
                id={`calc-${field.name}`}
                value={values[field.name] ?? ''}
                onChange={(e) => setValues((prev) => ({ ...prev, [field.name]: e.target.value }))}
                className="mt-1.5 h-11 w-full rounded-xl border border-border-soft bg-canvas px-3 text-sm text-navy"
              >
                {field.options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            ) : (
              <div className="relative mt-1.5">
                <input
                  id={`calc-${field.name}`}
                  type="number"
                  inputMode="numeric"
                  min={field.min}
                  max={field.max}
                  step={field.step ?? 'any'}
                  placeholder={field.placeholder}
                  value={values[field.name] ?? ''}
                  onChange={(e) => setValues((prev) => ({ ...prev, [field.name]: e.target.value }))}
                  className="h-11 w-full rounded-xl border border-border-soft bg-canvas px-3.5 text-sm text-navy"
                />
                {field.unit && (
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-ink-muted">
                    {field.unit}
                  </span>
                )}
              </div>
            )}
            {field.hint && <p className="mt-1 text-xs text-ink-muted">{field.hint}</p>}
          </div>
        ))}

        <button
          type="submit"
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 text-sm font-semibold text-white transition hover:bg-brand-hover"
        >
          <Calculator className="h-4 w-4" />
          Hitung Sekarang
        </button>

        {calculator.tip && <p className="text-xs text-ink-muted">💡 {calculator.tip}</p>}
      </form>

      <div className="space-y-5 lg:col-span-6">
        <div className="rounded-3xl border border-border-soft bg-navy p-6 text-white md:p-8">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">Hasil Perhitungan</h2>
          {!outcome ? (
            <p className="mt-4 text-sm text-slate-300">
              Isi parameter di sebelah kiri lalu klik <strong>Hitung Sekarang</strong> untuk melihat hasil estimasi.
            </p>
          ) : 'error' in outcome ? (
            <p className="mt-4 rounded-xl bg-red-500/15 p-3 text-sm font-medium text-red-200">{outcome.error}</p>
          ) : (
            <div className="mt-4 space-y-4">
              {outcome.status && (
                <span className="inline-block rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                  {outcome.status}
                </span>
              )}
              <div className="space-y-3">
                {outcome.rows.map((row) => (
                  <div
                    key={row.label}
                    className={
                      row.isPrimary
                        ? 'rounded-2xl bg-slate-800/90 p-4'
                        : 'flex items-center justify-between gap-4 border-b border-slate-800 pb-2 text-sm'
                    }
                  >
                    <div className={row.isPrimary ? 'text-xs text-slate-300' : 'text-slate-300'}>{row.label}</div>
                    <div className={row.isPrimary ? 'mt-1 text-2xl font-extrabold text-white' : 'font-semibold text-white'}>
                      {row.value}
                    </div>
                  </div>
                ))}
              </div>
              {outcome.formula && (
                <p className="rounded-xl bg-slate-900/70 px-3 py-2 text-xs text-slate-300">Rumus: {outcome.formula}</p>
              )}
              {outcome.note && <p className="text-xs leading-relaxed text-slate-400">{outcome.note}</p>}
            </div>
          )}

          <div className="mt-6 border-t border-slate-800 pt-5">
            <Link
              href="/demo?interest=pilot-ats"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-orange-300 hover:text-orange-200"
            >
              Otomatiskan HR &amp; Rekrutmen dengan SigiHR <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {calculator.legalBasis && calculator.legalBasis.length > 0 && (
          <div className="rounded-2xl border border-border-soft bg-white p-5">
            <h3 className="text-sm font-bold text-navy">Dasar Perhitungan</h3>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-ink-muted">
              {calculator.legalBasis.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
