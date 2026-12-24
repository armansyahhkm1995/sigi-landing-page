import { MotionSection } from '@/features/sigi/components/motion-section'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { buildWhatsAppUrl, siteConfig } from '@/lib/site-config'

export function AtsCta() {
  const waUrl = buildWhatsAppUrl(
    'Halo tim SigiHR, saya ingin menjadwalkan demo detail untuk Sigi ATS (Resume Screening & Background Check).',
  )
  return (
    <MotionSection className="home-cta relative overflow-hidden bg-night py-20 text-paper">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl"
      />
      <div className="container-page relative text-center" data-gsap-reveal>
        <p className="text-xs font-bold uppercase tracking-[0.1em] text-brand">Sigi ATS</p>
        <h2 className="t-big mx-auto mt-3 max-w-2xl">
          Siap melihat hasil Sigi ATS pada lowongan nyata Anda?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-paper/75">
          Jadwalkan demo singkat 20 menit bersama tim kami atau hubungi langsung lewat WhatsApp.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/demo?interest=ats-starter" className="btn-on-dark">
            Minta demo Sigi ATS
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
