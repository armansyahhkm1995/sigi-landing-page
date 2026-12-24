import { MotionSection } from '@/features/sigi/components/motion-section'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SigiAtsStory } from '@/features/sigi/components/ats-story'

export function AtsSection() {
  return (
    <MotionSection id="sigi-ats" className="bg-tint-sky py-16 md:py-24">
      <div className="container-page">
        <div className="max-w-2xl" data-gsap-reveal>
          <p className="eyebrow">Produk 01 · Sigi ATS</p>
          <h2 className="t-head mt-2 text-ink">
            Saring ratusan CV objektif &amp; cek jejak digital sesuai UU PDP
          </h2>
          <p className="t-body mt-3 text-ink-soft">
            Gulir atau klik tiap tahap di bawah untuk melihat bagaimana Sigi ATS mengubah tumpukan
            CV menjadi shortlist kandidat yang transparan.
          </p>
        </div>

        <div className="mt-10">
          <SigiAtsStory />
        </div>

        <div className="mt-10">
          <Link href="/rekrutmen" className="btn">
            Detail Sigi ATS <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </MotionSection>
  )
}
