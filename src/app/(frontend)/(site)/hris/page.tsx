import { socialMetadata } from '@/lib/seo'
import { type Metadata } from 'next'
import { ProductCatalog } from '@/components/blocks/ProductCatalog'
import { HrHero } from '@/features/sigi/components/hr-hero'
import { HrCases } from '@/features/sigi/components/hr-cases'
import { HrCta } from '@/features/sigi/components/hr-cta'

export const metadata: Metadata = {
  title: 'Sigi HR — HRIS untuk Absensi, Cuti & Slip Gaji',
  description:
    'HRIS untuk operasional HR: data karyawan, absensi, shift, cuti, lembur, approval berjenjang, slip gaji, serta ringkasan PPh 21 dan BPJS.',
  alternates: { canonical: '/hris' },
  ...socialMetadata('hris'),
}

export default function HrisPage() {
  return (
    <>
      <HrHero />
      <HrCases />

      <ProductCatalog product="hris" />
      <HrCta />
    </>
  )
}
