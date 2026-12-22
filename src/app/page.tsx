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
import { HeroProductSwitcher } from '@/components/hero-showcase'
import { JsonLd } from '@/components/json-ld'
import {
  ATS_PRICING_PLANS,
  HOME_FAQS,
  HRIS_PRICING_PLANS,
  MARKET_STATS,
  ROADMAP_ITEMS,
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
    'Halo tim SigiHR, saya ingin menjadwalkan demo dan mengenal lebih lanjut ekosistem SigiHR (Rekrutmen AI, Core HRIS, dan Aplikasi Mobile).',
  )

  return (
    <>
      <JsonLd data={softwareSchema} />
      <JsonLd data={faqSchema} />

      {/* 1. HERO — 1 Payung Ekosistem, 3 Pilar Setara + Real Screenshot Tab Switcher */}
      <section className="relative overflow-hidden bg-gradient-to-b from-tint-sky via-paper to-paper pb-12 pt-12 md:pb-16 md:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-8 h-[480px] w-[480px] rounded-full bg-accent-blue/10 blur-3xl"
        />

        <div className="container-page relative grid items-center gap-12 lg:grid-cols-[0.95fr_1.15fr]">
          <div>
            <p className="eyebrow">1 Ekosistem · 3 Produk Terintegrasi</p>

            <h1 className="t-display mt-4 text-ink">
              <span className="block">Satu Platform HR,</span>
              <span className="block text-brand">dari Seleksi hingga Harian.</span>
            </h1>

            <p className="t-body mt-5 max-w-xl text-ink-soft">
              {siteConfig.name} menyatukan <strong>Rekrutmen AI (CV &amp; Background Check UU PDP)</strong>,{' '}
              <strong>Core HRIS</strong>, dan <strong>Aplikasi Mobile</strong> dalam satu ekosistem. Mulai dari modul
              yang paling Anda butuhkan hari ini — tanpa migrasi paksa.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/demo?interest=pilot-ats" className="btn">
                Minta demo &amp; Pilot Gratis
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#tiga-produk" className="btn-outline">
                Lihat 3 produk
              </a>
            </div>
          </div>

          <HeroProductSwitcher />
        </div>

        {/* 4 Trust Pillar Cards — matches baseline hero bottom row */}
        <div className="container-page relative mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: ShieldCheck, title: 'Selaras UU PDP', desc: 'Persetujuan kandidat wajib sebelum cek jejak digital.', bg: 'bg-tint-cyan/70' },
            { icon: CheckCircle2, title: 'Skor Deterministik', desc: '9 metrik berbobot jelas, bukan kotak hitam AI.', bg: 'bg-tint-sky' },
            { icon: Layers, title: 'Adopsi Modular', desc: 'Mulai dari 1 modul saja tanpa ganti sistem lama.', bg: 'bg-tint-lavender' },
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

      {/* 2. VALIDASI PASAR — white band */}
      <section className="bg-paper py-14 md:py-16">
        <div className="container-page" data-reveal>
          <div className="max-w-2xl">
            <p className="eyebrow">Mengapa Ekosistem Ini Dibutuhkan</p>
            <h2 className="t-head mt-2 text-ink">
              Masalah rekrutmen, data HR, dan absensi saling terhubung
            </h2>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MARKET_STATS.map((stat) => (
              <div key={stat.value + stat.label} className="rounded-2xl border border-line bg-tint-sky/40 p-5">
                <div className="text-3xl font-extrabold tracking-tight text-accent-deep">{stat.value}</div>
                <div className="mt-1 text-sm font-semibold text-ink">{stat.label}</div>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{stat.detail}</p>
                <p className="mt-3 text-xs font-medium text-ink-soft/80">Sumber: {stat.source}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. RINGKASAN 3 PILAR SETARA — Equal 1:1:1 Overview */}
      <section id="tiga-produk" className="border-t border-line/70 bg-paper py-16 md:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <p className="eyebrow">3 Produk dalam 1 Platform</p>
            <h2 className="t-head mt-2 text-ink">Pilih pintu masuk sesuai prioritas Anda</h2>
            <p className="t-body mt-3 text-ink-soft">
              Setiap produk dapat dipakai mandiri maupun saling terhubung penuh dari pelamar hingga karyawan aktif.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3" data-reveal>
            <a
              href="#produk-rekrutmen"
              className="group flex flex-col rounded-3xl border border-line bg-tint-sky p-7 transition hover:border-brand/50"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-paper text-brand">
                <FileSearch className="h-5 w-5" />
              </div>
              <p className="eyebrow mt-5">Produk 01 · Untuk Recruiter &amp; HR</p>
              <h3 className="mt-1 text-xl font-bold text-ink">Rekrutmen AI (ATS + BGC)</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Screening CV deterministik 9 metrik &amp; Background Check berbasis persetujuan UU PDP.
              </p>
              <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-accent-deep group-hover:underline">
                Lihat alur &amp; studi kasus <ArrowRight className="h-4 w-4" />
              </span>
            </a>

            <a
              href="#produk-hris"
              className="group flex flex-col rounded-3xl border border-line bg-tint-lavender p-7 transition hover:border-accent-purple/50"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-paper text-accent-purple">
                <Users className="h-5 w-5" />
              </div>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.1em] text-accent-purple">
                Produk 02 · Untuk HR Manager
              </p>
              <h3 className="mt-1 text-xl font-bold text-ink">Core HRIS</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Pusat data karyawan, shift, cuti, lembur, slip gaji, ringkasan PPh 21 &amp; BPJS tanpa rumit ERP.
              </p>
              <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-ink group-hover:underline">
                Lihat alur &amp; studi kasus <ArrowRight className="h-4 w-4" />
              </span>
            </a>

            <a
              href="#produk-mobile"
              className="group flex flex-col rounded-3xl border border-line bg-tint-cyan p-7 transition hover:border-ok/60"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-paper text-ok">
                <Smartphone className="h-5 w-5" />
              </div>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.1em] text-ok">
                Produk 03 · Untuk COO &amp; Karyawan
              </p>
              <h3 className="mt-1 text-xl font-bold text-ink">Aplikasi Mobile</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Absensi wajah, anti-Fake GPS, antrean offline tanpa sinyal, pengajuan &amp; approval di ponsel.
              </p>
              <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-ok group-hover:underline">
                Lihat alur &amp; studi kasus <ArrowRight className="h-4 w-4" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* 4. BAND PRODUK 1 — REKRUTMEN AI (Sky Band): Problem -> Bridge -> Solution -> Case Study + Real Screenshot */}
      <section id="produk-rekrutmen" className="bg-tint-sky py-16 md:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6" data-reveal>
            <p className="eyebrow">Produk 01 · Rekrutmen AI (ATS + Background Check)</p>
            <h2 className="t-head text-ink">
              Saring ratusan CV objektif &amp; cek jejak digital sesuai UU PDP
            </h2>

            <div className="space-y-3 rounded-2xl border border-line bg-paper p-5 text-sm">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-wait">Problem</p>
                <p className="mt-1 text-ink-soft">
                  HR habis berjam-jam menyortir ratusan CV, sementara ATS lawas sering membuang kandidat bagus karena
                  layout kreatif atau tertipu <em>keyword stuffing</em>.
                </p>
              </div>
              <div className="border-t border-line pt-3">
                <p className="text-xs font-bold uppercase tracking-wider text-accent-deep">Jembatan ke Solusi</p>
                <p className="mt-1 text-ink">
                  SigiHR menilai CV memakai <strong>9 metrik berbobot deterministik</strong> tanpa halusinasi, lalu
                  menjalankan Background Check hanya pada finalis yang sudah menyetujui tautan consent UU PDP.
                </p>
              </div>
              <div className="border-t border-line pt-3">
                <p className="text-xs font-bold uppercase tracking-wider text-ok">Ilustrasi Skenario (Case Study)</p>
                <p className="mt-1 text-ink-soft">
                  <strong>Mass hiring 150 CV Customer Service:</strong> baca manual ±3 menit/CV menyita{' '}
                  <strong className="text-ink">7,5 jam kerja</strong>. Dengan SigiHR, HR langsung meninjau kandidat
                  teratas lengkap dengan alasan skor &amp; celah skill.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/rekrutmen" className="btn">
                Detail Rekrutmen AI <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/demo?interest=pilot-ats" className="btn-outline">
                Pilot Gratis 10–20 CV
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6" data-reveal>
            <div className="overflow-hidden rounded-3xl border border-line bg-paper shadow-[0_24px_60px_-30px_rgba(22,104,184,0.3)]">
              <div className="flex items-center gap-1.5 border-b border-line bg-paper px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-line" />
                <span className="h-2.5 w-2.5 rounded-full bg-line" />
                <span className="h-2.5 w-2.5 rounded-full bg-line" />
                <span className="ml-2 text-[11px] font-medium text-ink-soft">
                  sigihr.tech/desk/sigi-ats/rekrutmen
                </span>
              </div>
              <img
                src="/screenshots/sigi-ats-dashboard.png"
                alt="Tangkapan layar asli dashboard SIGI ATS Rekrutmen"
                loading="lazy"
                className="w-full object-cover object-top"
              />
            </div>
            <p className="mt-3 text-center text-xs text-ink-soft">
              Tampilan asli dashboard Rekrutmen &amp; Resume Screening SigiHR
            </p>
          </div>
        </div>
      </section>

      {/* 5. BAND PRODUK 2 — CORE HRIS (Lavender Band): Problem -> Bridge -> Solution -> Case Study + Real Screenshot */}
      <section id="produk-hris" className="bg-tint-lavender py-16 md:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-6" data-reveal>
            <div className="overflow-hidden rounded-3xl border border-line bg-paper shadow-[0_24px_60px_-30px_rgba(123,123,240,0.3)]">
              <div className="flex items-center gap-1.5 border-b border-line bg-paper px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-line" />
                <span className="h-2.5 w-2.5 rounded-full bg-line" />
                <span className="h-2.5 w-2.5 rounded-full bg-line" />
                <span className="ml-2 text-[11px] font-medium text-ink-soft">
                  sigihr.tech/desk (Core HRIS &amp; Verifikasi)
                </span>
              </div>
              <img
                src="/screenshots/sigi-bgc-overview.png"
                alt="Tangkapan layar asli halaman detail dan verifikasi kandidat SigiHR"
                loading="lazy"
                className="w-full object-cover object-top"
              />
            </div>
            <p className="mt-3 text-center text-xs text-ink-soft">
              Tampilan asli halaman detail verifikasi &amp; audit UU PDP SigiHR
            </p>
          </div>

          <div className="order-1 space-y-5 lg:order-2 lg:col-span-6" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-accent-purple">
              Produk 02 · Core HRIS
            </p>
            <h2 className="t-head text-ink">
              Pusat operasional HR harian, tanpa rumit modul ERP finance
            </h2>

            <div className="space-y-3 rounded-2xl border border-line bg-paper p-5 text-sm">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-wait">Problem</p>
                <p className="mt-1 text-ink-soft">
                  Data karyawan, shift, cuti, lembur, dan slip gaji tercecer di banyak file spreadsheet — sedangkan
                  software ERP besar terlalu padat dan membingungkan tim HR non-IT.
                </p>
              </div>
              <div className="border-t border-line pt-3">
                <p className="text-xs font-bold uppercase tracking-wider text-accent-deep">Jembatan ke Solusi</p>
                <p className="mt-1 text-ink">
                  Core HRIS SigiHR menyatukan database karyawan, jadwal shift, approval berjenjang, slip gaji, serta
                  ringkasan PPh 21 &amp; BPJS dalam antarmuka fokus HR yang bersih.
                </p>
              </div>
              <div className="border-t border-line pt-3">
                <p className="text-xs font-bold uppercase tracking-wider text-ok">Ilustrasi Skenario (Case Study)</p>
                <p className="mt-1 text-ink-soft">
                  <strong>Transisi mulus tanpa input ulang:</strong> kandidat yang lolos dari Rekrutmen AI langsung
                  terhubung menjadi profil karyawan aktif, jadwal kerja, dan penggajian bulanan.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/hris" className="btn">
                Detail Core HRIS <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/harga#hris-pricing" className="btn-outline">
                Lihat Harga per Karyawan
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BAND PRODUK 3 — APLIKASI MOBILE (Cyan Band): Problem -> Bridge -> Solution -> Case Study + Real Phone Screenshots */}
      <section id="produk-mobile" className="bg-tint-cyan py-16 md:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-ok">
              Produk 03 · Aplikasi Mobile Karyawan
            </p>
            <h2 className="t-head text-ink">
              Absen wajah di mana pun, approval atasan langsung dari ponsel
            </h2>

            <div className="space-y-3 rounded-2xl border border-line bg-paper p-5 text-sm">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-wait">Problem</p>
                <p className="mt-1 text-ink-soft">
                  Kebocoran biaya lembur akibat titip absen atau aplikasi <em>Fake GPS</em>, sementara manajer menunda
                  persetujuan cuti karena malas membuka aplikasi desktop yang kaku.
                </p>
              </div>
              <div className="border-t border-line pt-3">
                <p className="text-xs font-bold uppercase tracking-wider text-accent-deep">Jembatan ke Solusi</p>
                <p className="mt-1 text-ink">
                  Aplikasi Mobile SigiHR menggabungkan <strong>verifikasi wajah</strong>,{' '}
                  <strong>anti-mock geofencing</strong>, antrean absen <strong>offline tanpa sinyal</strong>, dan kotak
                  persetujuan harian yang ringan untuk karyawan maupun atasan.
                </p>
              </div>
              <div className="border-t border-line pt-3">
                <p className="text-xs font-bold uppercase tracking-wider text-ok">Ilustrasi Skenario (Case Study)</p>
                <p className="mt-1 text-ink-soft">
                  <strong>Tim lapangan &amp; multi-cabang:</strong> absen tetap tercatat walau sinyal hilang di lokasi
                  proyek, otomatis tersinkronisasi ke Core HRIS saat perangkat kembali online.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/mobile-app" className="btn">
                Detail Aplikasi Mobile <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/demo?interest=hris-mobile" className="btn-outline">
                Jadwalkan Demo Mobile
              </Link>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 lg:col-span-6" data-reveal>
            <div className="w-[165px] overflow-hidden rounded-[1.8rem] border-[6px] border-ink bg-ink p-1 shadow-[0_24px_55px_-25px_rgba(17,17,20,0.4)] sm:w-[210px]">
              <img
                src="/screenshots/mobile-face-recognition.webp"
                alt="Tangkapan layar asli verifikasi wajah aplikasi mobile SigiHR"
                loading="lazy"
                className="aspect-[480/948] w-full rounded-[1.35rem] object-cover object-top"
              />
            </div>
            <div className="mt-10 w-[165px] overflow-hidden rounded-[1.8rem] border-[6px] border-ink bg-ink p-1 shadow-[0_24px_55px_-25px_rgba(17,17,20,0.4)] sm:w-[210px]">
              <img
                src="/screenshots/mobile-approvals.webp"
                alt="Tangkapan layar asli kotak persetujuan aplikasi mobile SigiHR"
                loading="lazy"
                className="aspect-[480/948] w-full rounded-[1.35rem] object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. TRANSPARANSI ROADMAP */}
      <section className="bg-paper py-14 md:py-16">
        <div className="container-page" data-reveal>
          <div className="rounded-3xl border border-line bg-tint-peach/50 p-6 md:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">Transparansi Roadmap</p>
                <h2 className="mt-1 text-2xl font-bold text-ink">Pengembangan berikutnya di ekosistem SigiHR</h2>
              </div>
              <span className="text-xs font-medium text-ink-soft">
                Fitur di bawah ditandai jujur sebagai Roadmap / Segera Hadir
              </span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ROADMAP_ITEMS.map((item) => (
                <div key={item.title} className="rounded-2xl border border-line/70 bg-paper p-4">
                  <span className="inline-block rounded-full bg-tint-peach px-2.5 py-0.5 text-[11px] font-semibold text-ink">
                    {item.badge}
                  </span>
                  <h3 className="mt-2 text-sm font-bold text-ink">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-soft">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. HARGA MODULAR — sky pastel band */}
      <section className="bg-tint-sky py-16 md:py-20">
        <div className="container-page" data-reveal>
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

      {/* 9. FAQ */}
      <section id="faq" className="bg-paper py-16 md:py-20">
        <div className="container-page max-w-4xl" data-reveal>
          <div className="text-center">
            <p className="eyebrow">FAQ</p>
            <h2 className="t-head mt-2 text-ink">Pertanyaan umum</h2>
          </div>
          <div className="mt-8">
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </div>
      </section>

      {/* 10. PENUTUP GELAP (#060608) */}
      <section className="home-cta relative overflow-hidden bg-night py-20 text-paper">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl"
        />
        <div className="container-page relative text-center" data-reveal>
          <p className="text-xs font-bold uppercase tracking-[0.1em] text-brand">Program Founding Partner</p>
          <h2 className="t-big mx-auto mt-3 max-w-2xl">
            Siap lihat langsung cara kerja 3 produk SigiHR?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-paper/75">
            Mulai dari Pilot Gratis {siteConfig.pilotQuotaLabel}, demo Core HRIS, atau uji Aplikasi Mobile — tanpa
            kewajiban migrasi di hari pertama.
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
