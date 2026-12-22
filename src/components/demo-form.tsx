'use client'

import { useState, type FormEvent } from 'react'
import { CheckCircle2, MessageCircle } from 'lucide-react'
import { z } from 'zod'
import { buildWhatsAppUrl, siteConfig } from '@/lib/site-config'

const demoSchema = z.object({
  fullName: z.string().trim().min(2, 'Isi nama lengkap minimal 2 huruf.'),
  company: z.string().trim().min(2, 'Isi nama perusahaan Anda.'),
  email: z.string().trim().email('Masukkan alamat email kerja yang valid.'),
  whatsapp: z.string().trim().min(8, 'Masukkan nomor WhatsApp yang valid.'),
  employeeCount: z.string().optional(),
  interest: z.string().min(1, 'Pilih kebutuhan utama Anda.'),
  notes: z.string().max(1000).optional(),
})

const INTEREST_OPTIONS = [
  { value: 'pilot-ats', label: 'Pilot Gratis 10–20 CV (Resume Screening + BGC)' },
  { value: 'ats-starter', label: 'Rekrutmen AI — Starter (100 CV/bln)' },
  { value: 'ats-growth', label: 'Rekrutmen AI — Growth (500 CV/bln)' },
  { value: 'hris-mobile', label: 'Core HRIS + Aplikasi Mobile' },
  { value: 'suite-enterprise', label: 'SigiHR Suite (All-in-One / Enterprise)' },
]

export function DemoForm({ initialInterest = 'pilot-ats' }: { initialInterest?: string }) {
  const validInitial = INTEREST_OPTIONS.some((o) => o.value === initialInterest)
    ? initialInterest
    : 'pilot-ats'

  const [interest, setInterest] = useState(validInitial)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const raw = {
      fullName: String(formData.get('fullName') ?? ''),
      company: String(formData.get('company') ?? ''),
      email: String(formData.get('email') ?? ''),
      whatsapp: String(formData.get('whatsapp') ?? ''),
      employeeCount: String(formData.get('employeeCount') ?? ''),
      interest: String(formData.get('interest') ?? ''),
      notes: String(formData.get('notes') ?? ''),
    }

    const parsed = demoSchema.safeParse(raw)
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {}
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? '')
        if (key && !nextErrors[key]) nextErrors[key] = issue.message
      }
      setErrors(nextErrors)
      return
    }

    setErrors({})
    const selectedLabel =
      INTEREST_OPTIONS.find((o) => o.value === parsed.data.interest)?.label ?? parsed.data.interest
    const msg = [
      `Halo tim SigiHR, saya ingin menjadwalkan demo.`,
      `• Nama: ${parsed.data.fullName}`,
      `• Perusahaan: ${parsed.data.company}`,
      `• Email: ${parsed.data.email}`,
      `• WhatsApp: ${parsed.data.whatsapp}`,
      parsed.data.employeeCount ? `• Jumlah Karyawan: ${parsed.data.employeeCount}` : null,
      `• Kebutuhan: ${selectedLabel}`,
      parsed.data.notes ? `• Catatan: ${parsed.data.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n')

    const url = buildWhatsAppUrl(msg)
    setSubmittedWaUrl(url)
  }

  if (submittedWaUrl) {
    return (
      <div role="status" className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm md:p-8">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-ok-soft text-ok">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-2xl font-bold text-navy">Permintaan Siap Dikirim!</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          Klik tombol di bawah untuk langsung meneruskan detail demo Anda ke WhatsApp tim SigiHR agar segera
          dijadwalkan ({siteConfig.responseSla.toLowerCase()}).
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={submittedWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" />
            Lanjutkan ke WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmittedWaUrl(null)}
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-border-soft px-5 text-sm font-semibold text-navy hover:bg-canvas"
          >
            Ubah Data
          </button>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-3xl border border-border-soft bg-white p-6 shadow-sm md:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-sm font-semibold text-navy">
            Nama Lengkap <span className="text-brand">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Contoh: Nadia Pratama"
            required
            className="mt-1.5 h-11 w-full rounded-xl border border-border-soft bg-canvas px-3.5 text-sm text-navy"
          />
          {errors.fullName && <p className="mt-1 text-xs font-medium text-red-600">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="company" className="block text-sm font-semibold text-navy">
            Nama Perusahaan <span className="text-brand">*</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Contoh: PT Maju Bersama"
            required
            className="mt-1.5 h-11 w-full rounded-xl border border-border-soft bg-canvas px-3.5 text-sm text-navy"
          />
          {errors.company && <p className="mt-1 text-xs font-medium text-red-600">{errors.company}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-navy">
            Email Kerja <span className="text-brand">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="nama@perusahaan.co.id"
            required
            className="mt-1.5 h-11 w-full rounded-xl border border-border-soft bg-canvas px-3.5 text-sm text-navy"
          />
          {errors.email && <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="whatsapp" className="block text-sm font-semibold text-navy">
            Nomor WhatsApp <span className="text-brand">*</span>
          </label>
          <input
            id="whatsapp"
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            placeholder="+62812xxxxxxx"
            required
            className="mt-1.5 h-11 w-full rounded-xl border border-border-soft bg-canvas px-3.5 text-sm text-navy"
          />
          {errors.whatsapp && <p className="mt-1 text-xs font-medium text-red-600">{errors.whatsapp}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="interest" className="block text-sm font-semibold text-navy">
            Yang Ingin Anda Coba <span className="text-brand">*</span>
          </label>
          <select
            id="interest"
            name="interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-border-soft bg-canvas px-3 text-sm text-navy"
          >
            {INTEREST_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {errors.interest && <p className="mt-1 text-xs font-medium text-red-600">{errors.interest}</p>}
        </div>

        <div>
          <label htmlFor="employeeCount" className="block text-sm font-semibold text-navy">
            Jumlah Karyawan (Opsional)
          </label>
          <select
            id="employeeCount"
            name="employeeCount"
            defaultValue=""
            className="mt-1.5 h-11 w-full rounded-xl border border-border-soft bg-canvas px-3 text-sm text-navy"
          >
            <option value="">Pilih rentang</option>
            <option value="1–25">1–25 karyawan</option>
            <option value="26–100">26–100 karyawan</option>
            <option value="101–500">101–500 karyawan</option>
            <option value="500+">500+ karyawan</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="notes" className="block text-sm font-semibold text-navy">
          Tantangan HR yang Ingin Anda Selesaikan (Opsional)
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          placeholder="Contoh: Sedang membuka lowongan Customer Service dengan 200+ pelamar..."
          className="mt-1.5 w-full rounded-xl border border-border-soft bg-canvas p-3.5 text-sm text-navy"
        />
      </div>

      <button
        type="submit"
        className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-brand px-6 text-sm font-semibold text-white transition hover:bg-brand-hover"
      >
        Kirim &amp; Jadwalkan Demo
      </button>

      <p className="text-center text-xs text-ink-muted">
        {siteConfig.responseSla} • Tanpa kartu kredit • Data terlindungi prinsip UU PDP No. 27 Tahun 2022
      </p>
    </form>
  )
}
