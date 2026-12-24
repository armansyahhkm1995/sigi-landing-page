import { MotionSection } from '@/features/sigi/components/motion-section'
import Link from 'next/link'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl, siteConfig } from '@/lib/site-config'

export function ClosingCta() {
  const waUrl = buildWhatsAppUrl(
    'Halo tim SigiHR, saya ingin menjadwalkan demo untuk Sigi ATS, Sigi HR, dan Sigi Mobile.',
  )
  return (
    <MotionSection className="home-cta relative overflow-hidden bg-night py-20 text-paper">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl"
      />
      <div className="container-page relative text-center" data-gsap-reveal>
        <p className="text-xs font-bold uppercase tracking-[0.1em] text-brand">Siap Mencoba?</p>
        <h2 className="t-big mx-auto mt-3 max-w-2xl">
          Siap lihat langsung cara kerja Sigi ATS, Sigi HR, dan Sigi Mobile?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-paper/75">
          Jadwalkan demo 20 menit bersama tim kami — sesuaikan mulai dari satu produk atau langsung
          satu ekosistem utuh.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/demo?interest=suite-enterprise" className="btn-on-dark">
            Minta demo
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
