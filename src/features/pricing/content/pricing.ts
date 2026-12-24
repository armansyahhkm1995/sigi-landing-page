import { Headphones, ShieldCheck, Sparkles, Users } from 'lucide-react'

export const UNIFIED_PLANS = [
  {
    name: 'Sigi ATS',
    badge: 'Mulai Tanpa Ganti HRIS',
    price: 'Rp499.000',
    unit: '/bulan · 100 CV/bln',
    highlight: false,
    desc: 'Untuk tim HR & recruiter yang fokus mempercepat seleksi CV dan verifikasi kandidat.',
    features: [
      'Unlimited lowongan aktif (kuota CV gabungan)',
      'Resume Screening deterministik 9 metrik',
      'Background Check & sentimen berbasis UU PDP',
      'CV duplikat atau rusak tidak memotong kuota',
    ],
    ctaLabel: 'Minta demo Sigi ATS',
    ctaHref: '/demo?interest=ats-starter',
  },
  {
    name: 'Sigi HR + Sigi Mobile',
    badge: 'Operasional Harian',
    price: 'Rp19.900',
    unit: '/karyawan/bln',
    highlight: false,
    desc: 'Solusi lengkap manajemen karyawan, absensi wajah anti-Fake GPS, cuti, lembur & slip gaji.',
    features: [
      'Database karyawan, shift & jadwal kerja',
      'Absensi wajah on-device & antrean offline',
      'Approval berjenjang langsung dari ponsel',
      'Slip gaji online, ringkasan PPh 21 & BPJS',
    ],
    ctaLabel: 'Minta demo HR & Mobile',
    ctaHref: '/demo?interest=hris-mobile',
  },
  {
    name: 'Sigi Suite',
    badge: 'Paling populer',
    price: 'Rp25.000',
    unit: '/karyawan/bln',
    highlight: true,
    desc: 'All Bundle: Sigi ATS + Sigi HR + Sigi Mobile dalam satu tagihan dan satu database terpadu.',
    features: [
      'Semua fitur Sigi HR & Sigi Mobile',
      'Bundling kuota Sigi ATS & Background Check',
      'Alur 1-ekosistem: Pelamar → Karyawan aktif',
      'Modul penilaian kinerja & prioritas onboarding',
    ],
    ctaLabel: 'Minta demo Sigi Suite',
    ctaHref: '/demo?interest=suite-enterprise',
  },
] as const

export const COMPARISON_GROUPS: readonly {
  group: string
  rows: readonly {
    feature: string
    ats: boolean | string
    hris: boolean | string
    suite: boolean | string
  }[]
}[] = [
  {
    group: 'Rekrutmen & Verifikasi (Sigi ATS)',
    rows: [
      { feature: 'Resume Screening deterministik 9 metrik', ats: true, hris: false, suite: true },
      { feature: 'Filter kualitas & red flags otomatis', ats: true, hris: false, suite: true },
      {
        feature: 'Preset level posisi & aturan wajib (knock-out)',
        ats: true,
        hris: false,
        suite: true,
      },
      {
        feature: 'Background Check & sentimen (Consent UU PDP)',
        ats: 'Add-on',
        hris: false,
        suite: 'Bundling',
      },
      { feature: 'Unlimited lowongan aktif', ats: true, hris: false, suite: true },
    ],
  },
  {
    group: 'Operasional HR Harian (Sigi HR)',
    rows: [
      {
        feature: 'Database, profil & hak akses berbasis peran',
        ats: false,
        hris: true,
        suite: true,
      },
      {
        feature: 'Shift, jadwal kerja, kebijakan cuti & hari libur',
        ats: false,
        hris: true,
        suite: true,
      },
      {
        feature: 'Cuti, lembur, dinas luar/WFH & approval berjenjang',
        ats: false,
        hris: true,
        suite: true,
      },
      {
        feature: 'Penggajian HR, slip gaji online, PPh 21 & BPJS',
        ats: false,
        hris: true,
        suite: true,
      },
      { feature: 'Penilaian kinerja karyawan', ats: false, hris: 'Add-on', suite: true },
      { feature: 'Dokumen digital & pengumuman perusahaan', ats: false, hris: true, suite: true },
    ],
  },
  {
    group: 'Aplikasi Karyawan (Sigi Mobile)',
    rows: [
      {
        feature: 'Absensi wajah on-device (foto tidak disimpan)',
        ats: false,
        hris: true,
        suite: true,
      },
      { feature: 'Anti-Fake GPS & antrean absen offline', ats: false, hris: true, suite: true },
      { feature: 'Pengajuan mandiri & approval satu ketukan', ats: false, hris: true, suite: true },
      {
        feature: 'Push notifikasi, profil & keamanan biometrik/PIN',
        ats: false,
        hris: true,
        suite: true,
      },
    ],
  },
  {
    group: 'Keamanan & Layanan',
    rows: [
      { feature: 'Layanan onboarding & panduan setup gratis', ats: true, hris: true, suite: true },
      {
        feature: 'Integrasi otomatis pelamar → karyawan aktif',
        ats: false,
        hris: false,
        suite: true,
      },
      {
        feature: 'Diskon volume (>100 karyawan hingga 20%)',
        ats: 'Custom',
        hris: true,
        suite: true,
      },
    ],
  },
]

export const FREE_INCLUDED_SERVICES = [
  {
    icon: Sparkles,
    title: 'Konsultasi & Sesi Demo',
    desc: 'Tim kami membantu memetakan paket yang paling sesuai dengan alur rekrutmen dan jumlah tim Anda.',
  },
  {
    icon: Users,
    title: 'Onboarding & Setup Awal',
    desc: 'Pendampingan pengaturan struktur organisasi, template kriteria lowongan, dan kebijakan cuti/shift.',
  },
  {
    icon: ShieldCheck,
    title: 'Bantuan Impor Data Awal',
    desc: 'Bantuan menyiapkan template data karyawan dari spreadsheet agar tim siap langsung berjalan.',
  },
  {
    icon: Headphones,
    title: 'Pelatihan Tim HR & Atasan',
    desc: 'Sesi singkat penggunaan praktis untuk tim HR, manajer lapangan, dan admin tanpa biaya tambahan.',
  },
] as const
