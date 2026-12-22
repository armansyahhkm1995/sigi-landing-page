'use client'

import { useState } from 'react'
import { FileSearch, Smartphone, Users } from 'lucide-react'
import { cn } from '@/lib/utils'

const TABS = [
  {
    id: 'rekrutmen',
    label: 'Rekrutmen AI',
    icon: FileSearch,
    caption: 'Dashboard SIGI ATS — Screening CV & Background Check UU PDP',
    type: 'browser' as const,
    src: '/screenshots/sigi-ats-dashboard.png',
    alt: 'Tampilan asli dashboard SIGI ATS untuk Resume Screening dan Background Check',
    pillTop: 'Skor 9 metrik transparan',
    pillBottom: 'Wajib Consent UU PDP',
  },
  {
    id: 'hris',
    label: 'Core HRIS',
    icon: Users,
    caption: 'Satu pusat data karyawan, pipeline, cuti, shift & slip gaji',
    type: 'browser' as const,
    src: '/screenshots/sigi-bgc-overview.png',
    alt: 'Tampilan asli modul manajemen kandidat dan verifikasi pada platform SigiHR',
    pillTop: 'Role-Based Dashboard',
    pillBottom: 'Fokus HR, tanpa rumit ERP',
  },
  {
    id: 'mobile',
    label: 'Aplikasi Mobile',
    icon: Smartphone,
    caption: 'Aplikasi mobile karyawan — absensi wajah, cuti & approval',
    type: 'phone' as const,
    src: '/screenshots/mobile-home.webp',
    alt: 'Layar asli beranda aplikasi mobile SigiHR',
    pillTop: 'Absen masuk berhasil',
    pillBottom: 'Slip gaji tersedia',
  },
] as const

export function HeroProductSwitcher() {
  const [activeId, setActiveId] = useState<(typeof TABS)[number]['id']>('rekrutmen')
  const active = TABS.find((t) => t.id === activeId) ?? TABS[0]

  return (
    <div className="anim-hero-rise flex flex-col items-center">
      {/* Switcher tabs */}
      <div
        role="tablist"
        aria-label="Pratinjau 3 produk SigiHR"
        className="mb-5 inline-flex rounded-full border border-line bg-paper p-1 shadow-sm"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon
          const selected = tab.id === activeId
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(tab.id)}
              className={cn(
                'inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition sm:px-4 sm:text-sm',
                selected ? 'bg-ink text-paper shadow-sm' : 'text-ink-soft hover:text-ink',
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* Product Screenshot Frame */}
      <div className="relative w-full">
        {/* Floating baseline-style status pills */}
        <div
          aria-hidden="true"
          className="anim-float pointer-events-none absolute -left-3 top-6 z-10 hidden rounded-full border border-line bg-paper px-3.5 py-2 text-xs font-semibold text-ink shadow-md sm:flex sm:items-center sm:gap-2"
        >
          <span className="h-2 w-2 rounded-full bg-ok" />
          {active.pillTop}
        </div>
        <div
          aria-hidden="true"
          className="anim-float pointer-events-none absolute -right-2 bottom-8 z-10 hidden rounded-full border border-line bg-paper px-3.5 py-2 text-xs font-semibold text-ink shadow-md sm:flex sm:items-center sm:gap-2"
          style={{ animationDelay: '1.2s' }}
        >
          <span className="h-2 w-2 rounded-full bg-brand" />
          {active.pillBottom}
        </div>

        {active.type === 'browser' ? (
          <div className="overflow-hidden rounded-3xl border border-line bg-paper shadow-[0_28px_70px_-34px_rgba(22,104,184,0.38)]">
            <div className="flex items-center gap-1.5 border-b border-line bg-tint-sky/70 px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-line" />
              <span className="h-2.5 w-2.5 rounded-full bg-line" />
              <span className="h-2.5 w-2.5 rounded-full bg-line" />
              <span className="ml-2 truncate text-[11px] font-medium text-ink-soft">sigihr.tech</span>
            </div>
            <img
              key={active.src}
              src={active.src}
              alt={active.alt}
              className="aspect-[16/10] w-full object-cover object-top"
            />
          </div>
        ) : (
          <div className="mx-auto w-[250px] overflow-hidden rounded-[2.2rem] border-[7px] border-ink bg-ink p-1 shadow-[0_28px_70px_-28px_rgba(17,17,20,0.45)] sm:w-[270px]">
            <div className="overflow-hidden rounded-[1.75rem] bg-paper">
              <img
                key={active.src}
                src={active.src}
                alt={active.alt}
                className="aspect-[480/948] w-full object-cover object-top"
              />
            </div>
          </div>
        )}

        <p className="mt-3 text-center text-xs font-medium text-ink-soft">{active.caption}</p>
      </div>
    </div>
  )
}
