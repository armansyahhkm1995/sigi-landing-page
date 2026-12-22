import type { Metadata } from 'next'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Syarat & Ketentuan Layanan',
  description: 'Ketentuan penggunaan situs, kalkulator HR gratis, dan program Pilot Gratis SigiHR.',
  alternates: { canonical: '/syarat-ketentuan' },
}

export default function SyaratKetentuanPage() {
  return (
    <div className="py-14 lg:py-20">
      <div className="container-page max-w-3xl space-y-6 text-sm leading-relaxed text-ink-muted">
        <h1 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">Syarat &amp; Ketentuan</h1>
        <p>
          Dengan mengakses situs {siteConfig.name}, Anda memahami bahwa seluruh materi, simulasi, dan kalkulator HR
          gratis disediakan sebagai alat bantu estimasi awal dan bukan nasihat hukum atau pajak resmi.
        </p>
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-navy">1. Program Pilot Gratis</h2>
          <p>
            Program Pilot Gratis berlaku untuk 1 lowongan dan 10–20 CV uji per perusahaan sesuai jadwal ketersediaan tim
            {siteConfig.name}. Pengiriman dokumen kandidat hanya diperbolehkan oleh pihak yang memiliki kewenangan
            memproses data tersebut.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-navy">2. Keputusan Rekrutmen</h2>
          <p>
            Skor resume dan temuan Background Check dari {siteConfig.name} berfungsi sebagai pendukung keputusan.
            Keputusan akhir penerimaan atau penolakan kandidat sepenuhnya berada di tangan tim HR dan manajemen
            perusahaan pengguna.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-navy">3. Hubungi Kami</h2>
          <p>
            Pertanyaan lebih lanjut mengenai ketentuan layanan dapat dikirim ke{' '}
            <a href={`mailto:${siteConfig.email}`} className="font-semibold text-brand underline">
              {siteConfig.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  )
}
