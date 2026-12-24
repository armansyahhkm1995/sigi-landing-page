import { MotionSection } from '@/features/sigi/components/motion-section'
import Link from 'next/link'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl, siteConfig } from '@/lib/site-config'

export function PricingCta() {
  const waUrl = buildWhatsAppUrl(
    'Halo tim SigiHR, saya ingin berkonsultasi mengenai paket dan diskon volume untuk perusahaan kami.',
  )
  return (
    <MotionSection className="home-cta relative overflow-hidden bg-night py-20 text-paper">
      <div className="container-page relative text-center" data-gsap-reveal>
        <h2 className="t-big mx-auto max-w-2xl">Butuh penawaran khusus atau paket Enterprise?</h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-paper/75">
          Diskusikan jumlah karyawan, volume rekrutmen, dan target diskon volume bersama tim kami.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/demo?interest=suite-enterprise" className="btn-on-dark">
            Minta demo &amp; penawaran
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-7 text-sm font-semibold text-paper transition hover:bg-white/10"
          >
            <MessageCircle className="h-4 w-4 text-accent-teal" />
            Chat WhatsApp ({siteConfig.whatsappDisplay})
          </a>
        </div>
      </div>
    </MotionSection>
  )
}
