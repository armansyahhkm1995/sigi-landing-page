import { type Metadata } from 'next'
import { ToolsHero } from '@/features/tools/components/tools-hero'
import { ToolsGrid } from '@/features/tools/components/tools-grid'

export const metadata: Metadata = {
  title: 'Kalkulator HR Gratis — SigiHR Tools',
  description:
    'Kalkulator HR gratis untuk menghitung lembur, THR, upah harian, kompensasi PKWT, pesangon, cuti proporsional, bonus, cost per hire, dan turnover.',
  alternates: { canonical: '/tools' },
}

export default function ToolsPage() {
  return (
    <>
      <ToolsHero />
      <ToolsGrid />
    </>
  )
}
