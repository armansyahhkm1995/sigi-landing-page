import type { Metadata } from 'next'
import { CheckCircle2, Lock, MessageCircle, ShieldCheck } from 'lucide-react'
import { DemoForm } from '@/components/demo-form'
import { buildWhatsAppUrl, siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Jadwalkan Demo & Pilot Gratis 10–20 CV',
  description:
    'Jadwalkan sesi demo 20 menit bersama tim SigiHR dan ajukan Pilot Gratis 10–20 CV untuk 1 lowongan nyata dengan Mutual NDA & DPA.',
  alternates: { canonical: '/demo' },
}

export default async function DemoPage({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string }>
}) {
  const params = await searchParams
  const waUrl = buildWhatsAppUrl(
    'Halo tim SigiHR, saya ingin langsung berkonsultasi mengenai demo dan Pilot Gratis 10–20 CV.',
  )

  return (
    <div className="py-12 lg:py-16">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Form sits right above the fold on both desktop and mobile */}
        <div className="lg:order-2 lg:col-span-7">
          <DemoForm initialInterest={params.interest} />
        </div>

        <div className="lg:order-1 lg:col-span-5">
          <span className="inline-block rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
            Demo &amp; Pilot Gratis
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Lihat Langsung Cara Kerja SigiHR pada Kasus Anda
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            Tidak perlu migrasi sistem HR lama. Buktikan hasil skor 9 metrik menggunakan{' '}
            <strong>{siteConfig.pilotQuotaLabel}</strong> dari lowongan nyata perusahaan Anda.
          </p>

          <ul className="mt-6 space-y-3 text-sm text-ink">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-ok" />
              <span>Sesi demo ringkas 20 menit, langsung membahas alur HR Anda.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-ok" />
              <span>Dilengkapi opsi Mutual NDA &amp; DPA sesuai prinsip UU PDP.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Lock className="mt-0.5 h-5 w-5 shrink-0 text-ok" />
              <span>Data CV uji dihapus permanen jika Anda tidak melanjutkan.</span>
            </li>
          </ul>

          <div className="mt-8 rounded-2xl border border-emerald-200 bg-ok-soft/70 p-5">
            <p className="text-sm font-bold text-navy">Lebih cepat lewat WhatsApp?</p>
            <p className="mt-1 text-xs text-ink-muted">Hubungi tim kami langsung untuk memilih jadwal demo.</p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              Chat {siteConfig.whatsappDisplay}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
