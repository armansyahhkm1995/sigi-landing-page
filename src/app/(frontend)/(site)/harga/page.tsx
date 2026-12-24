import { type Metadata } from 'next'
import { PlansHero } from '@/features/pricing/components/plans-hero'
import { EstimatorSection } from '@/features/pricing/components/estimator-section'
import { ComparisonTable } from '@/features/pricing/components/comparison-table'
import { FreeServices } from '@/features/pricing/components/free-services'
import { PricingCta } from '@/features/pricing/components/pricing-cta'

export const metadata: Metadata = {
  title: 'Harga & Komparasi Paket — Sigi ATS, Sigi HR + Mobile & Sigi Suite',
  description:
    'Bandingkan paket Sigi ATS, Sigi HR + Sigi Mobile, dan Sigi Suite (All Bundle). Dilengkapi simulasi biaya otomatis dengan diskon volume untuk perusahaan di atas 100 karyawan.',
  alternates: { canonical: '/harga' },
}

export default function HargaPage() {
  return (
    <>
      <PlansHero />
      <EstimatorSection />
      <ComparisonTable />
      <FreeServices />
      <PricingCta />
    </>
  )
}
