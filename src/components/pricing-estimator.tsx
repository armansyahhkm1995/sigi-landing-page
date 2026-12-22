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
    <div className="rounded-3xl border border-line bg-paper p-6 md:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-bold text-ink">Estimasi Biaya Core HRIS + Mobile</h3>
          <p className="mt-1 text-sm text-ink-soft">Minimum billing 10 karyawan · Opsi tahunan hemat 15%.</p>
        </div>
        <div className="inline-flex rounded-full border border-line bg-tint-sky p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setBilling('monthly')}
            className={billing === 'monthly' ? 'rounded-full bg-paper px-3.5 py-2 text-ink shadow-sm' : 'px-3.5 py-2 text-ink-soft'}
          >
            Bulanan
          </button>
          <button
            type="button"
            onClick={() => setBilling('annual')}
            className={billing === 'annual' ? 'rounded-full bg-ink px-3.5 py-2 text-paper shadow-sm' : 'px-3.5 py-2 text-ink-soft'}
          >
            Tahunan (-15%)
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <label htmlFor="emp-range" className="flex items-center justify-between text-sm font-semibold text-ink">
              <span>Jumlah Karyawan</span>
              <span className="text-accent-deep">{employees} karyawan</span>
            </label>
            <input
              id="emp-range"
              type="range"
              min={10}
              max={500}
              step={5}
              value={employees}
              onChange={(e) => setEmployees(Number(e.target.value))}
              className="mt-2 w-full accent-[#2490ef]"
            />
          </div>

          <div>
            <label htmlFor="plan-select" className="block text-sm font-semibold text-ink">
              Pilih Paket HRIS
            </label>
            <select
              id="plan-select"
              value={planId}
              onChange={(e) => setPlanId(e.target.value as typeof planId)}
              className="field mt-2"
            >
              {PLAN_RATES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — {formatRupiah(p.rate)} / karyawan / bln
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col justify-center rounded-3xl bg-ink p-6 text-paper">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-paper/60">Estimasi per Bulan</p>
          <div className="mt-1 text-3xl font-extrabold">{formatRupiah(monthlyEstimate)}</div>
          <p className="mt-1 text-xs text-paper/75">
            {billing === 'annual' ? 'Termasuk hemat 15% pembayaran tahunan.' : 'Ditagih bulanan tanpa ikatan panjang.'}
          </p>
          <Link href="/demo?interest=hris-mobile" className="btn-on-dark mt-5 w-full">
            Minta Penawaran Resmi
          </Link>
        </div>
      </div>
    </div>
  )
}
