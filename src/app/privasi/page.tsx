import type { Metadata } from 'next'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Kebijakan Privasi & Kepatuhan UU PDP',
  description:
    'Komitmen SigiHR dalam melindungi data pribadi kandidat dan karyawan sesuai prinsip UU PDP No. 27 Tahun 2022.',
  alternates: { canonical: '/privasi' },
}

export default function PrivasiPage() {
  return (
    <div className="py-14 lg:py-20">
      <div className="container-page max-w-3xl space-y-6 text-sm leading-relaxed text-ink-muted">
        <span className="inline-block rounded-full bg-ok-soft px-3 py-1 text-xs font-semibold text-ok">
          UU PDP No. 27 Tahun 2022
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">Kebijakan Privasi SigiHR</h1>
        <p className="text-ink">
          Dokumen ini menjelaskan bagaimana <strong>{siteConfig.legalEntity}</strong> mengelola data pribadi yang
          diproses melalui situs dan layanan {siteConfig.name} sesuai prinsip Perlindungan Data Pribadi (UU No. 27
          Tahun 2022).
        </p>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-navy">1. Data yang Diproses</h2>
          <p>
            Dalam layanan demo, Resume Screening, Background Check, dan HRIS, data yang diproses dapat mencakup nama,
            email kerja, nomor WhatsApp, dokumen CV/resume, informasi riwayat kerja, serta data operasional kehadiran
            karyawan sesuai kebutuhan pelanggan.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-navy">2. Persetujuan Kandidat (Background Check)</h2>
          <p>
            Pemeriksaan jejak digital dan analisis sentimen kandidat dirancang untuk berjalan setelah kandidat
            memberikan persetujuan melalui tautan consent resmi. Seluruh temuan bersifat indikatif dan wajib ditinjau
            oleh manusia (HR).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-navy">3. Retensi &amp; Penghapusan Data Pilot</h2>
          <p>
            Untuk program Pilot Gratis 10–20 CV, pelanggan dapat meminta perjanjian Mutual NDA &amp; DPA. Jika setelah
            masa uji pelanggan memutuskan tidak berlangganan, seluruh dokumen CV uji akan dihapus secara permanen
            (<em>hard delete</em>).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-navy">4. Kontak Permintaan Data</h2>
          <p>
            Untuk pertanyaan privasi, permintaan akses, koreksi, atau penghapusan data pribadi, hubungi kami melalui{' '}
            <a href={`mailto:${siteConfig.email}`} className="font-semibold text-brand underline">
              {siteConfig.email}
            </a>{' '}
            atau WhatsApp <strong>{siteConfig.whatsappDisplay}</strong>.
          </p>
        </section>
      </div>
    </div>
  )
}
