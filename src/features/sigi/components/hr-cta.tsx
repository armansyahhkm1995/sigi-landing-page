import { MotionSection } from '@/features/sigi/components/motion-section'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { buildWhatsAppUrl, siteConfig } from '@/lib/site-config'

export function HrCta() {
  const waUrl = buildWhatsAppUrl(
    'Halo tim SigiHR, saya ingin menjadwalkan demo detail untuk Sigi HR (Core HRIS).',
  )
  return (
    <MotionSection className="home-cta relative overflow-hidden bg-night py-20 text-paper">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-accent-purple/25 blur-3xl"
      />
      <div className="container-page relative text-center" data-gsap-reveal>
        <p className="text-xs font-bold uppercase tracking-[0.1em] text-accent-purple">Sigi HR</p>
        <h2 className="t-big mx-auto mt-3 max-w-2xl">
          Siap merapikan operasional HR Anda dengan Sigi HR?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-paper/75">
          Terhubung langsung dengan Sigi ATS dan Sigi Mobile dalam satu ekosistem yang ringan
          dipakai.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/demo?interest=hris-mobile" className="btn-on-dark">
            Minta demo Sigi HR
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-7 text-sm font-semibold text-paper transition hover:bg-white/10"
          >
            Chat WhatsApp ({siteConfig.whatsappDisplay})
          </a>
        </div>
      </div>
    </MotionSection>
  )
}
