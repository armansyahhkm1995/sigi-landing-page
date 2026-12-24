import { socialMetadata } from '@/lib/seo'
import { type Metadata } from 'next'
import { ProductCatalog } from '@/components/blocks/ProductCatalog'
import { MobileHero } from '@/features/sigi/components/mobile-hero'
import { MobileCases } from '@/features/sigi/components/mobile-cases'
import { MobileCta } from '@/features/sigi/components/mobile-cta'

export const metadata: Metadata = {
  title: 'Sigi Mobile — Absensi Wajah & Approval Karyawan',
  description:
    'Aplikasi karyawan yang terhubung ke Sigi HR: absensi wajah tanpa menyimpan foto, anti-Fake GPS, mode offline, pengajuan, approval, dan slip gaji.',
  alternates: { canonical: '/mobile-app' },
  ...socialMetadata('mobile'),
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
