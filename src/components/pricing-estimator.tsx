'use client'

import { useState } from 'react'
import Link from 'next/link'
import { formatRupiah } from '@/lib/utils'

const PLAN_RATES = [
  { id: 'basic', name: 'Basic', rate: 11900 },
  { id: 'essential', name: 'Essential', rate: 19900 },
  { id: 'suite', name: 'Suite (HRIS + Rekrutmen AI)', rate: 25000 },
] as const

export function PricingEstimator() {
  const [employees, setEmployees] = useState(50)
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual')
  const [planId, setPlanId] = useState<(typeof PLAN_RATES)[number]['id']>('essential')

  const plan = PLAN_RATES.find((p) => p.id === planId) ?? PLAN_RATES[1]
  const billableEmployees = Math.max(10, employees)
  const discount = billing === 'annual' ? 0.85 : 1
  const monthlyEstimate = Math.round(billableEmployees * plan.rate * discount)

  return (
    <div className="rounded-3xl border border-border-soft bg-white p-6 shadow-sm md:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-bold text-navy">Estimasi Biaya Core HRIS + Mobile</h3>
          <p className="mt-1 text-sm text-ink-muted">Minimum billing 10 karyawan • Opsi tahunan hemat 15%.</p>
        </div>
        <div className="inline-flex rounded-xl border border-border-soft bg-canvas p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setBilling('monthly')}
            className={billing === 'monthly' ? 'rounded-lg bg-white px-3 py-2 text-navy shadow-sm' : 'px-3 py-2 text-ink-muted'}
          >
            Bulanan
          </button>
          <button
            type="button"
            onClick={() => setBilling('annual')}
            className={billing === 'annual' ? 'rounded-lg bg-navy px-3 py-2 text-white shadow-sm' : 'px-3 py-2 text-ink-muted'}
          >
            Tahunan (-15%)
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <label htmlFor="emp-range" className="flex items-center justify-between text-sm font-semibold text-navy">
              <span>Jumlah Karyawan</span>
              <span className="text-brand">{employees} karyawan</span>
            </label>
            <input
              id="emp-range"
              type="range"
              min={10}
              max={500}
              step={5}
              value={employees}
              onChange={(e) => setEmployees(Number(e.target.value))}
              className="mt-2 w-full accent-orange-600"
            />
          </div>

          <div>
            <label htmlFor="plan-select" className="block text-sm font-semibold text-navy">
              Pilih Paket HRIS
            </label>
            <select
              id="plan-select"
              value={planId}
              onChange={(e) => setPlanId(e.target.value as typeof planId)}
              className="mt-2 h-11 w-full rounded-xl border border-border-soft bg-canvas px-3 text-sm font-medium text-navy"
            >
              {PLAN_RATES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — {formatRupiah(p.rate)} / karyawan / bln
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col justify-center rounded-2xl bg-navy p-6 text-white">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Estimasi per Bulan</p>
          <div className="mt-1 text-3xl font-extrabold">{formatRupiah(monthlyEstimate)}</div>
          <p className="mt-1 text-xs text-slate-300">
            {billing === 'annual' ? 'Termasuk hemat 15% pembayaran tahunan.' : 'Ditagih bulanan tanpa ikatan panjang.'}
          </p>
          <Link
            href={`/demo?interest=hris-mobile`}
            className="mt-5 inline-flex min-h-11 items-center justify-center rounded-xl bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-hover"
          >
            Minta Penawaran Resmi
          </Link>
        </div>
      </div>
    </div>
  )
}
