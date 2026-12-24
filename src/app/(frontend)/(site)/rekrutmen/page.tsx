import { socialMetadata } from '@/lib/seo'
import { type Metadata } from 'next'
import { ProductCatalog } from '@/components/blocks/ProductCatalog'
import { AtsHero } from '@/features/sigi/components/ats-hero'
import { AtsCases } from '@/features/sigi/components/ats-cases'
import { AtsCta } from '@/features/sigi/components/ats-cta'

export const metadata: Metadata = {
  title: 'Sigi ATS — Resume Screening & Background Check UU PDP',
  description:
    'Kenali bagaimana Sigi ATS membantu tim HR menyaring ratusan CV secara objektif, mendeteksi tanda bahaya kandidat, dan menjalankan Background Check sesuai UU PDP.',
  alternates: { canonical: '/rekrutmen' },
  ...socialMetadata('ats'),
}

export default function RekrutmenPage() {
  return (
    <>
      <AtsHero />
      <AtsCases />

      <ProductCatalog product="ats" />
      <AtsCta />
    </>
  )
}
