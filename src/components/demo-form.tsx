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
  { value: 'suite-enterprise', label: 'Sigi Suite — All Bundle (ATS + HR + Mobile)' },
  { value: 'ats-starter', label: 'Sigi ATS (Resume Screening & Background Check)' },
  { value: 'hris-mobile', label: 'Sigi HR + Sigi Mobile (Core HRIS & Aplikasi)' },
  { value: 'sigi-hr', label: 'Sigi HR (Core HRIS)' },
  { value: 'sigi-mobile', label: 'Sigi Mobile (Absensi Wajah & Approval)' },
]

export function DemoForm({ initialInterest = 'suite-enterprise' }: { initialInterest?: string }) {
  const validInitial = INTEREST_OPTIONS.some((o) => o.value === initialInterest)
    ? initialInterest
    : 'suite-enterprise'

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

    setSubmittedWaUrl(buildWhatsAppUrl(msg))
  }

  if (submittedWaUrl) {
    return (
      <div role="status" className="rounded-3xl border border-line bg-paper p-6 shadow-[0_24px_60px_-30px_rgba(22,104,184,0.28)] md:p-8">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-tint-cyan text-ok">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-2xl font-bold text-ink">Permintaan Siap Dikirim!</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Klik tombol di bawah untuk langsung meneruskan detail demo Anda ke WhatsApp tim SigiHR agar segera
          dijadwalkan ({siteConfig.responseSla.toLowerCase()}).
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={submittedWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-ok text-paper hover:bg-accent-deep"
          >
            <MessageCircle className="h-4 w-4" />
            Lanjutkan ke WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmittedWaUrl(null)}
            className="btn-outline"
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
      className="space-y-4 rounded-3xl border border-line bg-paper p-6 shadow-[0_24px_60px_-30px_rgba(22,104,184,0.24)] md:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-sm font-semibold text-ink">
            Nama Lengkap <span className="text-brand">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Contoh: Nadia Pratama"
            required
            className="field mt-1.5"
          />
          {errors.fullName && <p className="mt-1 text-xs font-medium text-red-600">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="company" className="block text-sm font-semibold text-ink">
            Nama Perusahaan <span className="text-brand">*</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Contoh: PT Maju Bersama"
            required
            className="field mt-1.5"
          />
          {errors.company && <p className="mt-1 text-xs font-medium text-red-600">{errors.company}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-ink">
            Email Kerja <span className="text-brand">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="nama@perusahaan.co.id"
            required
            className="field mt-1.5"
          />
          {errors.email && <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="whatsapp" className="block text-sm font-semibold text-ink">
            Nomor WhatsApp <span className="text-brand">*</span>
          </label>
          <input
            id="whatsapp"
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            placeholder="+62812xxxxxxx"
            required
            className="field mt-1.5"
          />
          {errors.whatsapp && <p className="mt-1 text-xs font-medium text-red-600">{errors.whatsapp}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="interest" className="block text-sm font-semibold text-ink">
            Yang Ingin Anda Coba <span className="text-brand">*</span>
          </label>
          <select
            id="interest"
            name="interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="field mt-1.5"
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
          <label htmlFor="employeeCount" className="block text-sm font-semibold text-ink">
            Jumlah Karyawan (Opsional)
          </label>
          <select id="employeeCount" name="employeeCount" defaultValue="" className="field mt-1.5">
            <option value="">Pilih rentang</option>
            <option value="1–25">1–25 karyawan</option>
            <option value="26–100">26–100 karyawan</option>
            <option value="101–500">101–500 karyawan</option>
            <option value="500+">500+ karyawan</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="notes" className="block text-sm font-semibold text-ink">
          Tantangan HR yang Ingin Anda Selesaikan (Opsional)
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          placeholder="Contoh: Ingin merapikan rekrutmen, absensi karyawan lapangan, dan slip gaji dalam satu sistem..."
          className="field mt-1.5"
        />
      </div>

      <button type="submit" className="btn w-full">
        Kirim &amp; Jadwalkan Demo
      </button>

      <p className="text-center text-xs text-ink-soft">
        {siteConfig.responseSla} · Tanpa kartu kredit · Data terlindungi UU PDP No. 27 Tahun 2022
      </p>
    </form>
  )
}
