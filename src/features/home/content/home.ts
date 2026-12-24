export const UNIFIED_PLANS = [
  {
    name: 'Sigi ATS',
    badge: 'Mulai Tanpa Ganti HRIS',
    price: 'Rp499.000',
    unit: '/bulan · 100 CV/bln',
    highlight: false,
    desc: 'Cocok untuk tim HR & recruiter yang ingin mempercepat seleksi CV dan verifikasi kandidat.',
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
      'Absensi wajah, geofencing & antrean offline',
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
    desc: 'Satu ekosistem utuh: Sigi ATS + Sigi HR + Sigi Mobile dalam satu tagihan dan satu database.',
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

export const SIGI_HR_ROW_1 = [
  { name: 'Absensi Online', desc: 'Catat hadir masuk & pulang real-time' },
  { name: 'Verifikasi Wajah', desc: 'Validasi biometrik anti titip absen' },
  { name: 'Koreksi Absensi', desc: 'Pengajuan & jejak revisi kehadiran' },
  { name: 'Tinjauan Absen', desc: 'Audit keterlambatan & anomali harian' },
  { name: 'Shift & Jadwal Kerja', desc: 'Atur pola kerja fleksibel & multi-shift' },
  { name: 'Kebijakan Cuti & Hari Libur', desc: 'Kalender libur nasional & jatah cuti' },
  { name: 'Dinas Luar & WFH', desc: 'Pencatatan kehadiran kerja jarak jauh' },
  { name: 'Pantau Tim', desc: 'Ringkasan status hadir tim untuk atasan' },
] as const

export const SIGI_HR_ROW_2 = [
  { name: 'Cuti Online', desc: 'Kuota & pengajuan cuti tanpa formulir kertas' },
  { name: 'Lembur Online', desc: 'Pencatatan jam lembur & persetujuan' },
  { name: 'Approval Berjenjang', desc: 'Alur persetujuan atasan langsung hingga HR' },
  { name: 'Penggajian', desc: 'Kalkulasi komponen gaji karyawan rapi' },
  { name: 'Slip Gaji Online', desc: 'Distribusi slip gaji aman tiap bulan' },
  { name: 'Ringkasan Pajak & BPJS', desc: 'Rekap potongan PPh 21 & iuran BPJS' },
  { name: 'Penilaian Kinerja', desc: 'Evaluasi KPI & capaian karyawan' },
] as const

export const SIGI_HR_ROW_3 = [
  { name: 'Database Karyawan', desc: 'Satu pusat data & riwayat kepegawaian' },
  { name: 'Profil & Data Karyawan', desc: 'Kontak, kontrak & biodata terstruktur' },
  { name: 'Hak Akses Berbasis Peran', desc: 'Pisahkan menu HR, manajer & karyawan' },
  { name: 'Dokumen Digital', desc: 'Arsip surat & dokumen HR mudah dicari' },
  { name: 'Pengumuman Perusahaan', desc: 'Sampaikan info internal ke seluruh tim' },
  { name: 'Notifikasi', desc: 'Pengingat pengajuan & status approval' },
  { name: 'Keamanan Akun', desc: 'Proteksi akses & sesi pengguna' },
  { name: 'Bahasa & Tampilan', desc: 'Pengaturan kenyamanan kerja harian' },
] as const

export const MOBILE_SUBSECTIONS = [
  {
    eyebrow: '01 · Absensi',
    title: 'Absen dengan wajah, di mana pun',
    problem: 'Titip absen dan Fake GPS membuat jam kerja serta biaya lembur bocor setiap hari.',
    solution:
      'Verifikasi wajah (liveness), batas radius lokasi (anti-mock geofencing), dan antrean offline saat sinyal hilang di lapangan.',
    caseStudy:
      'Tim lapangan & multi-cabang tetap bisa absen saat sinyal hilang; data otomatis tersinkronisasi ke Sigi HR begitu online.',
    img: '/screenshots/mobile-face-recognition.webp',
    alt: 'Layar asli verifikasi wajah pada Sigi Mobile',
    requests: null as readonly string[] | null,
    reverse: false,
    delay: '0s',
  },
  {
    eyebrow: '02 · Pengajuan',
    title: 'Semua pengajuan, satu tempat',
    problem:
      'Pengajuan cuti, lembur, dinas luar, dan koreksi absen tercecer di chat WhatsApp dan formulir kertas.',
    solution:
      'Karyawan mengajukan sendiri dari satu beranda yang bersih, lengkap dengan riwayat status dan sisa kuota cuti real-time.',
    caseStudy:
      'Seluruh 8 kebutuhan pengajuan & layanan mandiri karyawan langsung tersedia dalam satu aplikasi tanpa bolak-balik chat HR.',
    img: '/screenshots/mobile-home.webp',
    alt: 'Layar asli beranda pengajuan pada Sigi Mobile',
    requests: [
      'Cuti Online',
      'Lembur Online',
      'Dinas Luar & WFH',
      'Koreksi Absensi',
      'Dokumen Digital',
      'Approval Berjenjang',
      'Slip Gaji Online',
      'Ringkasan Pajak & BPJS',
    ] as readonly string[],
    reverse: true,
    delay: '0.5s',
  },
  {
    eyebrow: '03 · Approval',
    title: 'Approval dalam satu ketukan',
    problem:
      'Atasan sering menunda persetujuan karena malas membuka dashboard desktop yang lambat dan rumit.',
    solution:
      'Seluruh antrean persetujuan tim masuk ke satu kotak masuk ringkas agar keputusan cepat dan tercatat rapi di Sigi HR.',
    caseStudy:
      'Manajer dapat menyetujui cuti, lembur, dan koreksi absen sambil mobile sehingga rekap penggajian akhir bulan tidak tersendat.',
    img: '/screenshots/mobile-approvals.webp',
    alt: 'Layar asli kotak persetujuan pada Sigi Mobile',
    requests: null as readonly string[] | null,
    reverse: false,
    delay: '1s',
  },
] as const
