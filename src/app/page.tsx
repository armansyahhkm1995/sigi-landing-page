import Link from 'next/link'
import {
  ArrowRight,
  CheckCircle2,
  FileSearch,
  Layers,
  Lock,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Users,
} from 'lucide-react'
import { FaqAccordion } from '@/components/faq-accordion'
import { JsonLd } from '@/components/json-ld'
import {
  ATS_PRICING_PLANS,
  HOME_FAQS,
  HRIS_PILLARS,
  HRIS_PRICING_PLANS,
  MARKET_STATS,
  PERSONA_PAINS,
  ROADMAP_ITEMS,
  SCREENING_METRICS,
} from '@/data/content'
import { buildWhatsAppUrl, siteConfig } from '@/lib/site-config'
import { formatRupiah } from '@/lib/utils'

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: siteConfig.name,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web, Android',
  inLanguage: 'id',
  description: siteConfig.description,
  url: siteConfig.url,
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'IDR',
    description: 'Pilot Gratis 10–20 CV untuk 1 lowongan dengan Mutual NDA & DPA.',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQS.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
}

export default function HomePage() {
  const waUrl = buildWhatsAppUrl(
    'Halo tim SigiHR, saya tertarik mencoba Pilot Gratis 10–20 CV dan jadwalkan demo singkat.',
  )

  return (
    <>
      <JsonLd data={softwareSchema} />
      <JsonLd data={faqSchema} />

      {/* 1. HERO — exact baseline sky gradient, two-tone bold Geist display headline, pill CTAs & 4 trust cards */}
      <section className="relative overflow-hidden bg-gradient-to-b from-tint-sky via-paper to-paper pb-12 pt-14 md:pb-16 md:pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-8 h-[480px] w-[480px] rounded-full bg-accent-blue/10 blur-3xl"
        />

        <div className="container-page relative grid items-center gap-12 lg:grid-cols-[1.02fr_1fr]">
          <div>
            <p className="eyebrow">Early Access · Pilot Gratis {siteConfig.pilotQuotaLabel}</p>

            <h1 className="t-display mt-4 text-ink">
              <span className="block">Saring CV Lebih Cepat,</span>
              <span className="block text-brand">Tanpa Ganti Sistem Lama.</span>
            </h1>

            <p className="t-body mt-6 max-w-xl text-ink-soft">
              {siteConfig.name} menyatukan <strong>Resume Screening deterministik</strong>,{' '}
              <strong>Background Check berbasis persetujuan UU PDP</strong>, <strong>Core HRIS</strong>, dan{' '}
              <strong>Aplikasi Mobile</strong> dalam satu ekosistem yang ringan dipakai tim HR maupun karyawan.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/demo?interest=pilot-ats" className="btn">
                Minta demo &amp; Pilot Gratis
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#strategi-masuk" className="btn-outline">
                Pelajari selengkapnya
              </a>
            </div>
          </div>

          {/* Clean illustrative product showcase (baseline soft card aesthetic, zero fake PII) */}
          <div className="relative">
            <div className="rounded-3xl border border-line bg-paper p-6 shadow-[0_24px_60px_-30px_rgba(22,104,184,0.28)] md:p-7">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
                    Ilustrasi Alur Screening
                  </p>
                  <p className="mt-1 text-base font-bold text-ink">Senior Product Designer</p>
                </div>
                <span className="rounded-full bg-tint-cyan px-3 py-1 text-xs font-bold text-ok">
                  Skor 82 / 100
                </span>
              </div>

              <div className="mt-5 space-y-3 text-sm">
                <div className="flex items-center justify-between rounded-2xl bg-tint-sky px-4 py-3">
                  <span className="font-medium text-ink">1. Relevansi Skill &amp; Pengalaman</span>
                  <span className="font-semibold text-accent-deep">Tinggi</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-tint-peach px-4 py-3">
                  <span className="font-medium text-ink">2. Persetujuan BGC (UU PDP)</span>
                  <span className="font-semibold text-wait">Menunggu Consent</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-tint-lavender px-4 py-3">
                  <span className="font-medium text-ink">3. Tinjauan HR (Human-in-the-Loop)</span>
                  <span className="font-semibold text-ink">Siap Ditinjau</span>
                </div>
              </div>

              <p className="mt-5 rounded-2xl bg-tint-sky/60 p-3.5 text-xs leading-relaxed text-ink-soft">
                <strong className="text-ink">Transparan &amp; Etis:</strong> Skor dihitung berdasarkan rubrik bobot
                terukur tanpa halusinasi. Background Check hanya berjalan setelah kandidat menyetujui tautan consent.
              </p>
            </div>
          </div>
        </div>

        {/* 4 Trust Pillar Cards — matches baseline hero bottom row */}
        <div className="container-page relative mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: ShieldCheck, title: 'Selaras UU PDP', desc: 'Persetujuan kandidat wajib sebelum cek jejak digital.', bg: 'bg-tint-cyan/70' },
            { icon: CheckCircle2, title: 'Skor Deterministik', desc: '9 metrik berbobot jelas, bukan kotak hitam AI.', bg: 'bg-tint-sky' },
            { icon: Layers, title: 'Tanpa Migrasi Paksa', desc: 'Mulai dari Rekrutmen AI atau Absensi Mobile dulu.', bg: 'bg-tint-lavender' },
            { icon: Lock, title: 'NDA & Hard Delete', desc: 'Data CV uji pilot dihapus permanen bila tidak lanjut.', bg: 'bg-tint-peach' },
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
      </section>

      {/* 2. VALIDASI PASAR — lavender pastel band */}
      <section className="bg-tint-lavender/70 py-16 md:py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">Validasi Pasar</p>
            <h2 className="t-head mt-2 text-ink">
              Biaya salah rekrut dan sistem HR rumit terjadi setiap hari
            </h2>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MARKET_STATS.map((stat) => (
              <div key={stat.value + stat.label} className="rounded-2xl border border-line bg-paper p-5">
                <div className="text-3xl font-extrabold tracking-tight text-accent-deep">{stat.value}</div>
                <div className="mt-1 text-sm font-semibold text-ink">{stat.label}</div>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{stat.detail}</p>
                <p className="mt-3 text-xs font-medium text-ink-soft/80">Sumber: {stat.source}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROBLEM -> BRIDGE -> SOLUTION — clean white band */}
      <section className="bg-paper py-16 md:py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">Masalah &amp; Solusi</p>
            <h2 className="t-head mt-2 text-ink">
              Dirancang untuk tim HR, operasional lapangan, dan legal
            </h2>
            <p className="t-body mt-3 text-ink-soft">
              Mulai dari masalah yang paling menyita waktu dan biaya di perusahaan Anda tanpa merombak sistem lama.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {PERSONA_PAINS.map((item, idx) => {
              const tint = idx === 0 ? 'bg-tint-sky' : idx === 1 ? 'bg-tint-cyan/70' : 'bg-tint-peach'
              return (
                <div key={item.role} className={`flex flex-col rounded-3xl border border-line/80 ${tint} p-6`}>
                  <span className="w-fit rounded-full bg-paper px-3 py-1 text-xs font-semibold text-accent-deep">
                    {item.tag}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-ink">{item.role}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.problem}</p>
                  <div className="mt-5 border-t border-line pt-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-ok">Solusi SigiHR</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink">{item.solution}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. DUA PINTU MASUK (PINCER MOVEMENT) — sky pastel band */}
      <section id="strategi-masuk" className="bg-tint-sky py-16 md:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Zero Rip-and-Replace</p>
            <h2 className="t-head mt-2 text-ink">
              Dua pintu masuk tanpa mengganggu sistem lama Anda
            </h2>
            <p className="t-body mt-3 text-ink-soft">
              Gunakan modul yang Anda butuhkan hari ini. Saat tim siap, semuanya terhubung mulus ke Core HRIS.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3 lg:items-stretch">
            <div className="flex flex-col rounded-3xl border border-line bg-paper p-7">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-tint-sky text-brand">
                <FileSearch className="h-5 w-5" />
              </div>
              <p className="eyebrow mt-4">Pintu 1 · Rekrutmen</p>
              <h3 className="mt-1 text-xl font-bold text-ink">Rekrutmen AI (ATS + BGC)</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Untuk HR Director &amp; Recruiter. Bereskan penumpukan CV dan cek jejak digital berbasis persetujuan UU
                PDP tanpa migrasi payroll.
              </p>
              <Link
                href="/rekrutmen"
                className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-accent-deep hover:underline"
              >
                Pelajari Rekrutmen AI <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="flex flex-col justify-center rounded-3xl bg-ink p-7 text-center text-paper">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-brand">
                <Users className="h-6 w-6" />
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.1em] text-paper/60">Ekosistem Terpusat</p>
              <h3 className="mt-1 text-xl font-bold">Core HRIS SigiHR</h3>
              <p className="mt-2 text-sm leading-relaxed text-paper/75">
                Kandidat lolos langsung siap masuk ke database karyawan, jadwal shift, absensi, cuti, dan slip gaji.
              </p>
            </div>

            <div className="flex flex-col rounded-3xl border border-line bg-paper p-7">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-tint-cyan text-ok">
                <Smartphone className="h-5 w-5" />
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.1em] text-ok">Pintu 2 · Operasional</p>
              <h3 className="mt-1 text-xl font-bold text-ink">Absensi &amp; Aplikasi Mobile</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Untuk COO &amp; Manajer Lapangan. Verifikasi wajah, geofencing lokasi, mode offline, dan approval ringan
                dari ponsel.
              </p>
              <Link
                href="/mobile-app"
                className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-ok hover:underline"
              >
                Pelajari Aplikasi Mobile <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 9 METRIK RESUME SCREENING — white band */}
      <section className="bg-paper py-16 md:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow">Produk Peluncuran Utama</p>
            <h2 className="t-head mt-2 text-ink">
              9 metrik transparan, bukan kotak hitam
            </h2>
            <p className="t-body mt-4 text-ink-soft">
              Setiap kandidat dinilai berdasarkan rubrik berbobot yang bisa disesuaikan per posisi. HR dapat menjelaskan
              alasan skor kepada Hiring Manager secara objektif — dan Background Check tetap wajib melewati persetujuan
              kandidat.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/rekrutmen" className="btn">
                Lihat Detail Rekrutmen AI <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/tools/kalkulator-hemat-waktu-screening" className="btn-outline">
                Hitung Waktu Hemat
              </Link>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {SCREENING_METRICS.map((m) => (
              <div key={m.name} className="rounded-2xl border border-line bg-tint-sky/45 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-ink">{m.name}</span>
                  <span className="rounded-full bg-paper px-2.5 py-0.5 text-xs font-bold text-accent-deep">
                    {m.weight}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{m.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CORE HRIS — cyan/peach pastel blend */}
      <section id="hris-core" className="bg-tint-peach/70 py-16 md:py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">Core HRIS &amp; Mobile</p>
            <h2 className="t-head mt-2 text-ink">
              Semua operasional HR harian, tanpa rumit ERP
            </h2>
            <p className="t-body mt-3 text-ink-soft">
              SigiHR fokus pada kebutuhan HR yang benar-benar dipakai setiap hari — tanpa membebani tim HR awam dengan
              modul akuntansi atau finance yang tidak relevan.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {HRIS_PILLARS.map((item) => (
              <div key={item.title} className="rounded-2xl border border-line bg-paper p-6">
                <h3 className="text-base font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SKENARIO SIMULASI & ROADMAP — white band */}
      <section className="bg-paper py-16 md:py-20">
        <div className="container-page">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Ilustrasi Skenario Nyata</p>
              <h2 className="t-head mt-2 text-ink">Gambaran dampak di lapangan</h2>
            </div>
            <span className="w-fit rounded-full border border-line bg-tint-sky px-3 py-1 text-xs font-medium text-ink-soft">
              Simulasi internal (tanpa testimoni klien fiktif)
            </span>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-line bg-tint-sky/60 p-7">
              <p className="eyebrow">Skenario A · Mass Hiring</p>
              <h3 className="mt-2 text-xl font-bold text-ink">150 CV Masuk untuk Posisi Customer Service</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                <strong>Cara manual:</strong> Rata-rata 3 menit per CV berarti tim HR menghabiskan sekitar{' '}
                <strong className="text-ink">7,5 jam kerja penuh</strong> hanya untuk penyortiran awal.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink">
                <strong>Dengan SigiHR:</strong> Seluruh CV dipetakan ke rubrik bobot seragam agar HR langsung meninjau
                kandidat teratas beserta alasan skornya dan menjalankan Background Check hanya pada finalis terpilih.
              </p>
            </div>
            <div className="rounded-3xl border border-line bg-tint-cyan/60 p-7">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-ok">Skenario B · Tanpa Migrasi Paksa</p>
              <h3 className="mt-2 text-xl font-bold text-ink">Dari Pilot 10–20 CV ke HRIS Terintegrasi</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                <strong>Hari 1:</strong> Tim HR menguji 1 lowongan nyata dengan 10–20 CV di bawah Mutual NDA &amp; DPA.
                Tidak ada perubahan pada payroll atau sistem absensi lama.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink">
                <strong>Saat tim siap:</strong> Kandidat terpilih langsung terhubung ke Core HRIS &amp; Aplikasi Mobile
                SigiHR untuk absensi wajah, cuti, lembur, hingga slip gaji.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-3xl border border-line bg-tint-lavender/45 p-6">
            <p className="eyebrow">Transparansi Roadmap Produk</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ROADMAP_ITEMS.map((item) => (
                <div key={item.title} className="rounded-2xl border border-line/70 bg-paper p-4">
                  <span className="inline-block rounded-full bg-tint-lavender px-2.5 py-0.5 text-[11px] font-semibold text-ink">
                    {item.badge}
                  </span>
                  <h4 className="mt-2 text-sm font-bold text-ink">{item.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-ink-soft">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. HARGA MODULAR — sky pastel band */}
      <section className="bg-tint-sky py-16 md:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Harga</p>
            <h2 className="t-head mt-2 text-ink">Paket sesuai kebutuhan</h2>
            <p className="t-body mt-3 text-ink-soft">
              <strong>Rekrutmen AI</strong> memakai kuota CV gabungan (unlimited lowongan), sedangkan{' '}
              <strong>Core HRIS + Mobile</strong> memakai tarif per karyawan/bulan.
            </p>
          </div>

          <h3 className="mt-10 text-xs font-bold uppercase tracking-[0.1em] text-ink-soft">
            1. Rekrutmen AI (ATS + Background Check)
          </h3>
          <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {ATS_PRICING_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={
                  plan.highlight
                    ? 'flex flex-col rounded-3xl border-2 border-brand bg-paper p-6 shadow-[0_20px_50px_-30px_rgba(36,144,239,0.45)]'
                    : 'flex flex-col rounded-3xl border border-line bg-paper p-6'
                }
              >
                <div className="text-base font-bold text-ink">{plan.name}</div>
                <div className="mt-2 text-2xl font-extrabold text-ink">{plan.price}</div>
                <div className="text-xs font-semibold text-accent-deep">{plan.unit}</div>
                <p className="mt-3 text-xs leading-relaxed text-ink-soft">{plan.desc}</p>
                <Link
                  href={plan.ctaHref}
                  className={plan.highlight ? 'btn mt-auto w-full px-4 text-sm' : 'btn-outline mt-auto w-full px-4 text-sm'}
                >
                  {plan.ctaLabel}
                </Link>
              </div>
            ))}
          </div>

          <h3 className="mt-10 text-xs font-bold uppercase tracking-[0.1em] text-ink-soft">
            2. Core HRIS + Aplikasi Mobile (Per Karyawan / Bulan)
          </h3>
          <div className="mt-4 grid gap-5 md:grid-cols-3">
            {HRIS_PRICING_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={
                  plan.highlight
                    ? 'rounded-3xl bg-ink p-7 text-paper'
                    : 'rounded-3xl border border-line bg-paper p-7'
                }
              >
                <div className="text-base font-bold">{plan.name}</div>
                <div className="mt-2 text-3xl font-extrabold tracking-tight">
                  {formatRupiah(plan.monthlyPerEmployee)}
                  <span className={plan.highlight ? 'text-sm font-normal text-paper/70' : 'text-sm font-normal text-ink-soft'}>
                    {' '}
                    /karyawan/bln
                  </span>
                </div>
                <p className={plan.highlight ? 'mt-2 text-sm text-paper/75' : 'mt-2 text-sm text-ink-soft'}>
                  {plan.desc}
                </p>
                <ul className="mt-4 space-y-2 text-sm">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2 className={plan.highlight ? 'mt-0.5 h-4 w-4 shrink-0 text-accent-teal' : 'mt-0.5 h-4 w-4 shrink-0 text-ok'} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link href="/harga" className="btn-outline">
              Lihat semua paket &amp; kalkulator biaya <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. FAQ — white band */}
      <section id="faq" className="bg-paper py-16 md:py-20">
        <div className="container-page max-w-4xl">
          <div className="text-center">
            <p className="eyebrow">FAQ</p>
            <h2 className="t-head mt-2 text-ink">Pertanyaan umum</h2>
          </div>
          <div className="mt-8">
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </div>
      </section>

      {/* 10. PENUTUP GELAP — matches baseline night (#060608) CTA section */}
      <section className="home-cta relative overflow-hidden bg-night py-20 text-paper">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl"
        />
        <div className="container-page relative text-center">
          <p className="text-xs font-bold uppercase tracking-[0.1em] text-brand">Program Founding Partner</p>
          <h2 className="t-big mx-auto mt-3 max-w-2xl">
            Siap uji SigiHR dengan {siteConfig.pilotQuotaLabel} asli Anda?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-paper/75">
            Gratis untuk 1 lowongan pertama, dilindungi Mutual NDA &amp; DPA, dan data dihapus permanen jika Anda tidak
            melanjutkan.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/demo?interest=pilot-ats" className="btn-on-dark">
              Minta demo &amp; Pilot Gratis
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
      </section>
    </>
  )
}
