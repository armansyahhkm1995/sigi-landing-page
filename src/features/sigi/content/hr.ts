import {
  CalendarClock,
  ClipboardCheck,
  Database,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from 'lucide-react'

export const HR_SCREENS: Record<string, string> = {
  '01': '/screenshots/fitur/database-karyawan.jpg',
  '02': '/screenshots/fitur/shift-dan-jadwal.jpg',
  '03': '/screenshots/fitur/kebijakan-cuti-dan-hari-libur.jpg',
  '04': '/screenshots/fitur/alokasi-cuti.jpg',
  '05': '/screenshots/fitur/penggajian.jpg',
  '06': '/screenshots/fitur/pengumuman.jpg',
}

export const HRIS_CASES = [
  {
    number: '01',
    icon: Database,
    audience: 'Data & Akses',
    problemTitle: 'Data karyawan tercecer & siapa pun bisa melihat data sensitif',
    problem:
      'Riwayat kontrak, jabatan, kontak darurat, dan biodata karyawan tersebar di banyak file spreadsheet tanpa kontrol akses yang jelas antar peran.',
    benefitTitle: 'Satu sumber data resmi yang rapi dan aman sesuai peran',
    benefit:
      'HR memiliki pusat data kepegawaian yang selalu mutakhir, sementara manajer dan karyawan hanya dapat mengakses informasi yang sesuai kewenangannya.',
    featureTitle: 'Database Karyawan, Profil & Hak Akses Peran',
    features: [
      'Database karyawan terpusat lengkap dengan riwayat kepegawaian',
      'Profil & data karyawan terstruktur yang mudah diperbarui',
      'Hak akses berbasis peran (HR, manajer, dan karyawan)',
    ],
  },
  {
    number: '02',
    icon: ClipboardCheck,
    audience: 'Kehadiran',
    problemTitle: 'Rekap absensi manual rawan selisih dan memicu revisi berulang',
    problem:
      'Menjelang tutup buku bulanan, tim HR menghabiskan waktu mencocokkan log hadir, keterlambatan, lupa absen, dan keluhan karyawan dari banyak sumber.',
    benefitTitle: 'Data kehadiran bersih setiap hari tanpa lembur rekap',
    benefit:
      'Anomali absensi langsung terdeteksi dan diselesaikan sejak hari kejadian sehingga data akhir bulan siap dipakai untuk penggajian.',
    featureTitle: 'Absensi Online, Verifikasi Wajah, Koreksi & Tinjauan Absen',
    features: [
      'Pencatatan absensi online terhubung langsung dengan Sigi Mobile',
      'Verifikasi wajah untuk membantu mencegah titip absen',
      'Alur koreksi absensi dan tinjauan anomali hadir harian oleh HR',
    ],
  },
  {
    number: '03',
    icon: CalendarClock,
    audience: 'Jadwal & Cuti',
    problemTitle: 'Atur shift, hari libur & kebijakan cuti bikin spreadsheet kacau',
    problem:
      'Perusahaan dengan jam kerja beragam sering bingung menghitung jatah cuti tahunan, jadwal shift, dan penyesuaian libur nasional secara konsisten.',
    benefitTitle: 'Aturan kerja jelas dan otomatis diterapkan ke seluruh tim',
    benefit:
      'HR cukup menetapkan kebijakan satu kali — seluruh perhitungan jatah cuti dan jadwal tim berjalan konsisten tanpa hitung manual.',
    featureTitle: 'Shift, Jadwal Kerja, Kebijakan Cuti & Hari Libur',
    features: [
      'Pengaturan pola kerja kantor, hybrid, maupun multi-shift',
      'Kebijakan kuota cuti & kalender hari libur perusahaan yang terpusat',
      'Tampilan pantau tim agar atasan mengetahui ketersediaan anggota',
    ],
  },
  {
    number: '04',
    icon: ShieldCheck,
    audience: 'Pengajuan & Approval',
    problemTitle: 'Persetujuan cuti, lembur & dinas luar macet tanpa kejelasan',
    problem:
      'Pengajuan dari chat atau email sering terlewat, tidak diketahui sudah sampai tahap atasan mana, dan membuat karyawan terus menanyakan statusnya ke HR.',
    benefitTitle: 'Alur persetujuan tertib dan bisa diaudit kapan saja',
    benefit:
      'Setiap pengajuan memiliki jalur persetujuan yang jelas sehingga atasan dan HR bekerja selaras tanpa kehilangan jejak keputusan.',
    featureTitle: 'Cuti, Lembur, Dinas Luar/WFH & Approval Berjenjang',
    features: [
      'Pengelolaan terpadu cuti online, lembur online, dinas luar & WFH',
      'Konfigurasi approval berjenjang sesuai struktur organisasi',
      'Riwayat persetujuan lengkap untuk kebutuhan pemeriksaan internal',
    ],
  },
  {
    number: '05',
    icon: Wallet,
    audience: 'Penggajian HR',
    problemTitle: 'Distribusi slip gaji & rekap pajak/BPJS menyita waktu bulanan',
    problem:
      'Tim HR sering harus memformat dan mengirim slip gaji satu per satu sambil menjawab pertanyaan karyawan terkait potongan pajak dan BPJS.',
    benefitTitle: 'Payroll HR lebih rapi dan mudah dipahami karyawan',
    benefit:
      'Slip gaji dan ringkasan pajak/BPJS tersedia terstruktur dan dapat diakses aman oleh masing-masing karyawan tanpa repot kirim file manual.',
    featureTitle: 'Penggajian, Slip Gaji Online & Ringkasan Pajak/BPJS',
    features: [
      'Pengelolaan komponen penggajian HR (fokus HR, bukan akuntansi ERP)',
      'Penerbitan slip gaji online yang siap diakses karyawan lewat Sigi Mobile',
      'Ringkasan informasi pajak (PPh 21) & BPJS yang rapi dan transparan',
    ],
  },
  {
    number: '06',
    icon: TrendingUp,
    audience: 'Tata Kelola & Tim',
    problemTitle: 'Dokumen HR, pengumuman & evaluasi kinerja tidak terdokumentasi',
    problem:
      'Surat kerja sulit dicari saat dibutuhkan, pengumuman internal terlewat, dan evaluasi kinerja karyawan hanya mengandalkan catatan terpisah.',
    benefitTitle: 'Tata kelola HR tertib dalam satu ruang kerja modern',
    benefit:
      'Seluruh arsip, komunikasi internal, notifikasi penting, dan penilaian kinerja terkumpul rapi dengan pengalaman pengguna yang sederhana.',
    featureTitle: 'Kinerja, Dokumen Digital, Komunikasi & Keamanan',
    features: [
      'Penilaian kinerja karyawan untuk mendukung keputusan pengembangan tim',
      'Arsip dokumen digital, pengumuman perusahaan, dan notifikasi otomatis',
      'Keamanan akun serta dukungan pengaturan bahasa dan tampilan',
    ],
  },
] as const
