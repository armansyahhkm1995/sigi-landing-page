import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, MapPinOff, ScanFace, Smartphone, WifiOff } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Aplikasi Mobile — Absensi Wajah, Anti-Fake GPS & Approval',
  description:
    'Aplikasi mobile karyawan SigiHR yang terhubung langsung ke Core HRIS: verifikasi wajah, geofencing lokasi, mode offline, approval atasan, dan slip gaji.',
  alternates: { canonical: '/mobile-app' },
}

const MOBILE_FEATURES = [
  {
    icon: ScanFace,
    title: 'Verifikasi Wajah (Liveness)',
    desc: 'Membantu mencegah titip absen oleh rekan kerja di kantor maupun di lokasi lapangan.',
  },
  {
    icon: MapPinOff,
    title: 'Anti-Mock Geofencing',
    desc: 'Memvalidasi radius lokasi absen dan mendeteksi penyalahgunaan aplikasi Fake GPS di perangkat.',
  },
  {
    icon: WifiOff,
    title: 'Antrean Offline Tanpa Sinyal',
    desc: 'Karyawan lapangan tetap dapat mencatat kehadiran saat koneksi hilang dan tersinkronisasi otomatis.',
  },
  {
    icon: Smartphone,
    title: 'Cuti, Lembur & Slip Gaji di HP',
    desc: 'Pengajuan cuti, lembur, koreksi absen, approval atasan, hingga unduh slip gaji dalam satu aplikasi.',
  },
]

export default function MobileAppPage() {
  return (
    <div className="py-14 lg:py-20">
      <div className="container-page">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full bg-ok-soft px-3 py-1 text-xs font-semibold text-ok">
            Pintu Masuk 2 • Operasional &amp; Mobile
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">
            Aplikasi Mobile Karyawan yang Terhubung Langsung ke Core HRIS
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">
            Dirancang ringan untuk karyawan non-IT, manajer lapangan, dan tim HR — mengurangi revisi absensi manual
            dan mempercepat persetujuan harian.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/demo?interest=hris-mobile"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-brand px-6 text-sm font-semibold text-white hover:bg-brand-hover"
            >
              Jadwalkan Demo Mobile &amp; HRIS
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/harga"
              className="inline-flex min-h-12 items-center rounded-xl border border-border-soft bg-white px-6 text-sm font-semibold text-navy hover:bg-canvas"
            >
              Lihat Harga per Karyawan
            </Link>
          </div>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {MOBILE_FEATURES.map((f) => {
            const Icon = f.icon
            return (
              <div key={f.title} className="rounded-2xl border border-border-soft bg-white p-6">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ok-soft text-ok">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-lg font-bold text-navy">{f.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{f.desc}</p>
              </div>
            )
          })}
        </div>

        <div className="mt-12 rounded-3xl border border-border-soft bg-white p-8">
          <h2 className="text-xl font-bold text-navy">Ketersediaan &amp; Integrasi</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ok" />
              <span>Terhubung langsung ke database karyawan, jadwal shift, dan penggajian HR di Core HRIS SigiHR.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ok" />
              <span>Versi Android saat ini tersedia dalam tahap <strong>Early Access</strong> untuk peserta demo.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ok" />
              <span>Dukungan notifikasi &amp; persetujuan tanpa login lewat WhatsApp/Email (<em>Magic Link Approval</em>) berada dalam roadmap pengembangan.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
