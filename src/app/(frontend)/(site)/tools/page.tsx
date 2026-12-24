import { type Metadata } from 'next'
import { ToolsHero } from '@/features/tools/components/tools-hero'
import { ToolsGrid } from '@/features/tools/components/tools-grid'

export const metadata: Metadata = {
  title: 'Kalkulator HR Gratis — SigiHR Tools',
  description:
    'Kumpulan kalkulator HR gratis untuk membantu tim HR menghitung hemat waktu screening CV, lembur, THR, upah harian, PKWT, pesangon, cuti proporsional, bonus, cost per hire, dan turnover.',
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
