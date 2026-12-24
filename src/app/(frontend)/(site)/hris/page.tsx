import { type Metadata } from 'next'
import { ProductCatalog } from '@/components/blocks/ProductCatalog'
import { HrHero } from '@/features/sigi/components/hr-hero'
import { HrCases } from '@/features/sigi/components/hr-cases'
import { HrCta } from '@/features/sigi/components/hr-cta'

export const metadata: Metadata = {
  title: 'Sigi HR — Core HRIS Terpusat, Shift, Approval & Penggajian HR',
  description:
    'Core HRIS fokus operasional HR non-IT: database karyawan, absensi & koreksi, shift, cuti/lembur, approval berjenjang, slip gaji, ringkasan PPh 21 & BPJS, dokumen digital, dan penilaian kinerja.',
  alternates: { canonical: '/hris' },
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
