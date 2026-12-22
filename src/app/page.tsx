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
  Sparkles,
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

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="container-page grid gap-12 py-16 lg:grid-cols-12 lg:items-center lg:py-24">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-1.5 text-xs font-semibold text-orange-300">
              <Sparkles className="h-3.5 w-3.5" />
              Early Access • Pilot Gratis {siteConfig.pilotQuotaLabel}
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              Saring CV Lebih Cepat, Tanpa Ganti Sistem HR Lama.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              SigiHR menyatukan <strong className="text-white">Resume Screening deterministik</strong>,{' '}
              <strong className="text-white">Background Check berbasis persetujuan UU PDP</strong>,{' '}
              <strong className="text-white">Core HRIS</strong>, dan{' '}
              <strong className="text-white">Aplikasi Mobile</strong> — mulai dari rekrutmen tanpa migrasi paksa.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/demo?interest=pilot-ats"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 text-sm font-semibold text-white shadow-lg shadow-orange-950/30 transition hover:bg-brand-hover"
              >
                Jadwalkan Demo &amp; Pilot Gratis
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#strategi-masuk"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-700 px-6 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800/60"
              >
                Lihat Cara Kerjanya
              </a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 text-xs text-slate-300 sm:grid-cols-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>Selaras UU PDP</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>Skor Deterministik</span>
              </div>
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>Tanpa Migrasi Paksa</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>NDA &amp; Hard Delete</span>
              </div>
            </div>
          </div>

          {/* Clean illustrative product flow card (zero fake PII) */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-700/80 bg-navy-soft p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-700/80 pb-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Ilustrasi Alur Screening
                  </p>
                  <p className="mt-1 text-base font-bold text-white">Senior Product Designer</p>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                  Skor 82 / 100
                </span>
              </div>

              <div className="mt-5 space-y-3 text-sm">
                <div className="flex items-center justify-between rounded-xl bg-slate-800/70 px-4 py-3">
                  <span className="text-slate-200">1. Relevansi Skill &amp; Pengalaman</span>
                  <span className="font-semibold text-emerald-300">Tinggi</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-slate-800/70 px-4 py-3">
                  <span className="text-slate-200">2. Persetujuan BGC (UU PDP)</span>
                  <span className="font-semibold text-orange-300">Menunggu Consent</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-slate-800/70 px-4 py-3">
                  <span className="text-slate-200">3. Verifikasi HR (Human-in-the-Loop)</span>
                  <span className="font-semibold text-slate-100">Siap Ditinjau</span>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-slate-700 bg-slate-900/70 p-4 text-xs leading-relaxed text-slate-300">
                <strong className="text-white">Tampilan Ilustrasi:</strong> Skor dihitung berdasarkan rubrik bobot
                transparan — bukan kotak hitam AI — dan Background Check hanya berjalan setelah kandidat menyetujui
                tautan consent.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MARKET VALIDATION STATS */}
      <section className="border-b border-border-soft bg-white py-14">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-brand">Mengapa Masalah Ini Mendesak</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              Biaya Salah Rekrut &amp; Sistem HR Rumit Terjadi Setiap Hari
            </h2>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MARKET_STATS.map((stat) => (
              <div key={stat.value + stat.label} className="rounded-2xl border border-border-soft bg-canvas p-5">
                <div className="text-3xl font-extrabold text-navy">{stat.value}</div>
                <div className="mt-1 text-sm font-semibold text-brand">{stat.label}</div>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{stat.detail}</p>
                <p className="mt-3 text-xs font-medium text-slate-500">Sumber: {stat.source}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROBLEM -> BRIDGE -> SOLUTION BY PERSONA */}
      <section className="py-16 lg:py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-brand">Masalah Nyata &amp; Solusi SigiHR</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy">
              Dirancang untuk Menjawab Masalah Tim HR, Operasional &amp; Legal
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              Anda tidak perlu merombak seluruh sistem hari ini. Mulai dari hambatan yang paling menyita waktu dan
              biaya di perusahaan Anda.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {PERSONA_PAINS.map((item) => (
              <div key={item.role} className="flex flex-col rounded-2xl border border-border-soft bg-white p-6 shadow-sm">
                <span className="w-fit rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
                  {item.tag}
                </span>
                <h3 className="mt-4 text-lg font-bold text-navy">{item.role}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.problem}</p>
                <div className="mt-5 border-t border-border-soft pt-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-ok">Solusi SigiHR</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink">{item.solution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PINCER MOVEMENT / TWO ENTRY DOORS */}
      <section id="strategi-masuk" className="border-y border-border-soft bg-white py-16 lg:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-brand">Zero Rip-and-Replace</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy">
              Dua Pintu Masuk Tanpa Mengganggu Sistem Lama Anda
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              Pakai modul yang Anda butuhkan sekarang. Ketika tim sudah nyaman, seluruh alur terhubung mulus ke Core
              HRIS SigiHR.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3 lg:items-stretch">
            <div className="flex flex-col rounded-2xl border-2 border-brand/25 bg-brand-soft/50 p-6">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white">
                <FileSearch className="h-5 w-5" />
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-brand">Pintu 1 • Rekrutmen</p>
              <h3 className="mt-1 text-xl font-bold text-navy">Rekrutmen AI (ATS + BGC)</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Untuk HR Director &amp; Recruiter. Bereskan penumpukan CV dan verifikasi kandidat dengan persetujuan
                UU PDP tanpa migrasi payroll.
              </p>
              <Link
                href="/rekrutmen"
                className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand hover:text-brand-hover"
              >
                Pelajari Rekrutmen AI <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="flex flex-col justify-center rounded-2xl bg-navy p-6 text-center text-white">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800 text-emerald-400">
                <Users className="h-6 w-6" />
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-400">Ekosistem Terpusat</p>
              <h3 className="mt-1 text-xl font-bold">Core HRIS SigiHR</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Data kandidat terpilih siap dilanjutkan menjadi data karyawan aktif, jadwal shift, absensi, cuti, dan
                slip gaji dalam satu tempat.
              </p>
            </div>

            <div className="flex flex-col rounded-2xl border-2 border-emerald-600/20 bg-ok-soft/60 p-6">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ok text-white">
                <Smartphone className="h-5 w-5" />
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-ok">Pintu 2 • Operasional</p>
              <h3 className="mt-1 text-xl font-bold text-navy">Absensi &amp; Aplikasi Mobile</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Untuk COO &amp; Manajer Lapangan. Validasi wajah, geofencing lokasi, antrean offline, dan approval
                ringan langsung dari ponsel.
              </p>
              <Link
                href="/mobile-app"
                className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-ok hover:opacity-80"
              >
                Pelajari Aplikasi Mobile <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. RESUME SCREENING 9 METRICS PREVIEW */}
      <section className="py-16 lg:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-wider text-brand">Produk Peluncuran Utama</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy">
              9 Metrik Transparan, Bukan Kotak Hitam
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Setiap kandidat dinilai berdasarkan rubrik berbobot yang bisa disesuaikan per posisi. HR dapat menjelaskan
              alasan skor kepada Hiring Manager secara objektif — dan Background Check tetap wajib melewati persetujuan
              kandidat.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/rekrutmen"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-navy px-5 text-sm font-semibold text-white hover:bg-navy-soft"
              >
                Lihat Detail Rekrutmen AI <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/tools/kalkulator-hemat-waktu-screening"
                className="inline-flex min-h-11 items-center rounded-xl border border-border-soft bg-white px-5 text-sm font-semibold text-navy hover:bg-canvas"
              >
                Hitung Waktu yang Dihemat
              </Link>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {SCREENING_METRICS.map((m) => (
              <div key={m.name} className="rounded-xl border border-border-soft bg-white p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-navy">{m.name}</span>
                  <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-bold text-brand">
                    {m.weight}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{m.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CORE HRIS SUMMARY */}
      <section id="hris-core" className="border-t border-border-soft bg-white py-16 lg:py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-brand">Core HRIS &amp; Mobile</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy">
              Semua Operasional HR Harian, Tanpa Rumit ERP
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              SigiHR berfokus pada operasional HR yang benar-benar dipakai setiap hari — tanpa membebani tim HR awam
              dengan modul akuntansi atau finance yang tidak relevan.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {HRIS_PILLARS.map((item) => (
              <div key={item.title} className="rounded-2xl border border-border-soft bg-canvas p-6">
                <h3 className="text-base font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. HONEST SIMULATED SCENARIOS (No fake client logos!) */}
      <section className="py-16 lg:py-20">
        <div className="container-page">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-brand">Ilustrasi Skenario Nyata</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy">
                Gambaran Dampak di Lapangan
              </h2>
            </div>
            <span className="w-fit rounded-full border border-border-soft bg-white px-3 py-1 text-xs font-medium text-ink-muted">
              Simulasi internal (bukan testimoni klien fiktif)
            </span>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border-soft bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-brand">Skenario A • Mass Hiring</p>
              <h3 className="mt-2 text-xl font-bold text-navy">150 CV Masuk untuk Posisi Customer Service</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                <strong>Cara manual:</strong> Rata-rata 3 menit per CV berarti tim HR menghabiskan sekitar{' '}
                <strong className="text-navy">7,5 jam kerja penuh</strong> hanya untuk penyortiran awal.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink">
                <strong>Dengan SigiHR:</strong> Seluruh CV dipetakan ke rubrik bobot yang seragam sehingga HR bisa
                langsung meninjau daftar kandidat teratas beserta alasan skornya dan menjalankan Background Check hanya
                pada finalis terpilih.
              </p>
            </div>
            <div className="rounded-2xl border border-border-soft bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-ok">Skenario B • Tanpa Migrasi Paksa</p>
              <h3 className="mt-2 text-xl font-bold text-navy">Dari Pilot 10–20 CV ke HRIS Terintegrasi</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                <strong>Hari 1:</strong> Tim HR mencoba 1 lowongan nyata dengan 10–20 CV uji di bawah Mutual NDA &amp;
                DPA. Tidak ada perubahan pada payroll atau sistem absensi lama.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink">
                <strong>Saat tim siap:</strong> Kandidat terpilih langsung terhubung ke Core HRIS &amp; Aplikasi Mobile
                SigiHR untuk absensi wajah, cuti, lembur, hingga slip gaji.
              </p>
            </div>
          </div>

          {/* Transparent Roadmap */}
          <div className="mt-10 rounded-2xl border border-border-soft bg-white p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">Transparansi Roadmap Produk</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ROADMAP_ITEMS.map((item) => (
                <div key={item.title} className="rounded-xl bg-canvas p-4">
                  <span className="inline-block rounded-full bg-slate-200 px-2.5 py-0.5 text-[11px] font-semibold text-navy">
                    {item.badge}
                  </span>
                  <h4 className="mt-2 text-sm font-bold text-navy">{item.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. MODULAR PRICING PREVIEW */}
      <section className="border-t border-border-soft bg-white py-16 lg:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-brand">Harga Transparan &amp; Adil</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy">
              Bayar Sesuai yang Anda Pakai
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              <strong>Rekrutmen AI</strong> memakai kuota CV gabungan (unlimited lowongan), sedangkan{' '}
              <strong>Core HRIS + Mobile</strong> memakai tarif per karyawan/bulan.
            </p>
          </div>

          <h3 className="mt-10 text-sm font-bold uppercase tracking-wider text-ink-muted">
            1. Rekrutmen AI (ATS + Background Check)
          </h3>
          <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {ATS_PRICING_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={
                  plan.highlight
                    ? 'flex flex-col rounded-2xl border-2 border-brand bg-brand-soft/40 p-5 shadow-sm'
                    : 'flex flex-col rounded-2xl border border-border-soft bg-canvas p-5'
                }
              >
                <div className="text-base font-bold text-navy">{plan.name}</div>
                <div className="mt-2 text-2xl font-extrabold text-navy">{plan.price}</div>
                <div className="text-xs font-medium text-brand">{plan.unit}</div>
                <p className="mt-3 text-xs leading-relaxed text-ink-muted">{plan.desc}</p>
                <Link
                  href={plan.ctaHref}
                  className={
                    plan.highlight
                      ? 'mt-auto inline-flex min-h-11 items-center justify-center rounded-xl bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-hover'
                      : 'mt-auto inline-flex min-h-11 items-center justify-center rounded-xl border border-border-soft bg-white px-4 text-sm font-semibold text-navy hover:bg-slate-50'
                  }
                >
                  {plan.ctaLabel}
                </Link>
              </div>
            ))}
          </div>

          <h3 className="mt-10 text-sm font-bold uppercase tracking-wider text-ink-muted">
            2. Core HRIS + Aplikasi Mobile (Per Karyawan / Bulan)
          </h3>
          <div className="mt-4 grid gap-5 md:grid-cols-3">
            {HRIS_PRICING_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={
                  plan.highlight
                    ? 'rounded-2xl border-2 border-navy bg-navy p-6 text-white'
                    : 'rounded-2xl border border-border-soft bg-canvas p-6'
                }
              >
                <div className="text-base font-bold">{plan.name}</div>
                <div className="mt-2 text-3xl font-extrabold">
                  {formatRupiah(plan.monthlyPerEmployee)}
                  <span className={plan.highlight ? 'text-sm font-normal text-slate-300' : 'text-sm font-normal text-ink-muted'}>
                    {' '}
                    /karyawan/bln
                  </span>
                </div>
                <p className={plan.highlight ? 'mt-2 text-sm text-slate-300' : 'mt-2 text-sm text-ink-muted'}>
                  {plan.desc}
                </p>
                <ul className="mt-4 space-y-2 text-sm">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2 className={plan.highlight ? 'mt-0.5 h-4 w-4 shrink-0 text-emerald-400' : 'mt-0.5 h-4 w-4 shrink-0 text-ok'} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/harga"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border-soft bg-white px-6 text-sm font-semibold text-navy hover:bg-canvas"
            >
              Lihat Rincian Harga &amp; Estimasi Biaya <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section id="faq" className="py-16 lg:py-20">
        <div className="container-page max-w-4xl">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-brand">Pertanyaan Umum</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy">
              Hal yang Paling Sering Ditanyakan Tim HR
            </h2>
          </div>
          <div className="mt-8">
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA */}
      <section className="bg-navy py-16 text-white lg:py-20">
        <div className="container-page text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-orange-300">Program Founding Partner</p>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
            Uji SigiHR dengan {siteConfig.pilotQuotaLabel} Asli Anda
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-300">
            Gratis untuk 1 lowongan pertama, dilindungi Mutual NDA &amp; DPA, dan data dihapus permanen jika Anda
            memutuskan tidak melanjutkan.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/demo?interest=pilot-ats"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-7 text-sm font-semibold text-white transition hover:bg-brand-hover"
            >
              Jadwalkan Demo &amp; Pilot Gratis
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-700 px-7 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              Chat WhatsApp ({siteConfig.whatsappDisplay})
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
