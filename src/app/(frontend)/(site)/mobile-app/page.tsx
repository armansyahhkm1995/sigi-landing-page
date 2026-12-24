import { type Metadata } from 'next'
import { ProductCatalog } from '@/components/blocks/ProductCatalog'
import { MobileHero } from '@/features/sigi/components/mobile-hero'
import { MobileCases } from '@/features/sigi/components/mobile-cases'
import { MobileCta } from '@/features/sigi/components/mobile-cta'

export const metadata: Metadata = {
  title: 'Sigi Mobile — Absensi Wajah On-Device, Pengajuan & Approval',
  description:
    'Aplikasi mobile Employee & HR yang terhubung langsung ke Sigi HR: verifikasi wajah tanpa menyimpan foto, anti-Fake GPS, mode offline, pengajuan mandiri, approval, slip gaji, dan pengumuman.',
  alternates: { canonical: '/mobile-app' },
}

export default function MobileAppPage() {
  return (
    <>
      <MobileHero />
      <MobileCases />

      <ProductCatalog product="mobile" />
      <MobileCta />
    </>
  )
}
