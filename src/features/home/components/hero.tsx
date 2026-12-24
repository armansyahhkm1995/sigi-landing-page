import { MotionSection } from '@/features/sigi/components/motion-section'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Layers, Lock, ShieldCheck } from 'lucide-react'
import { HeroFloatingShowcase } from '@/features/home/components/hero-showcase'

export function Hero() {
  return (
    <MotionSection className="relative overflow-hidden bg-gradient-to-b from-tint-sky via-paper to-paper pb-12 pt-12 md:pb-16 md:pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-8 h-[480px] w-[480px] rounded-full bg-accent-blue/10 blur-3xl"
      />

      <div className="container-page relative grid items-center gap-10 lg:grid-cols-[0.9fr_1.2fr]">
        <div>
          <p data-hero-fade className="eyebrow">
            Sigi ATS · Sigi HR · Sigi Mobile
          </p>

          <h1 className="t-display mt-4 text-ink">
            <span data-hero-word className="block">
              Satu Platform HR,
            </span>
            <span data-hero-word className="block text-brand">
              dari Seleksi hingga Harian.
            </span>
          </h1>

          <p data-hero-fade className="t-body mt-5 max-w-xl text-ink-soft">
            Kelola rekrutmen kandidat dengan <strong>Sigi ATS</strong>, administrasi karyawan di{' '}
            <strong>Sigi HR</strong>, dan absensi serta approval harian lewat{' '}
            <strong>Sigi Mobile</strong> — mulai dari modul yang paling Anda butuhkan.
          </p>

          <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/demo?interest=suite-enterprise" className="btn">
              Minta demo
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="#tiga-produk" className="btn-outline">
              Pelajari selengkapnya
            </a>
          </div>
        </div>

        <HeroFloatingShowcase />
      </div>

      {/* 4 Trust Pillar Cards */}
      <div className="container-page relative mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            icon: ShieldCheck,
            title: 'Selaras UU PDP',
            desc: 'Persetujuan kandidat wajib sebelum cek jejak digital.',
            bg: 'bg-tint-cyan/70',
          },
          {
            icon: CheckCircle2,
            title: 'Skor Deterministik',
            desc: '9 metrik berbobot jelas, bukan kotak hitam AI.',
            bg: 'bg-tint-sky',
          },
          {
            icon: Layers,
            title: 'Adopsi Modular',
            desc: 'Pakai 1 produk dulu atau langsung satu Suite utuh.',
            bg: 'bg-tint-lavender',
          },
          {
            icon: Lock,
            title: 'Privasi Terjaga',
            desc: 'Data CV dan karyawan terlindungi hak akses peran.',
            bg: 'bg-tint-peach',
          },
        ].map((item) => {
          const Icon = item.icon
          return (
            <div key={item.title} className={`rounded-2xl border border-line/70 ${item.bg} p-5`}>
              <Icon className="h-5 w-5 text-accent-deep" />
              <h2 className="mt-3 text-sm font-bold text-ink">{item.title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-ink-soft">{item.desc}</p>
            </div>
          )
        })}
      </div>
    </MotionSection>
  )
}
