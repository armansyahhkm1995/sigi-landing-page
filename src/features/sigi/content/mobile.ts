import { Bell, ClipboardCheck, FileText, Lock, ScanFace, ShieldCheck } from 'lucide-react'

export const MOBILE_CASES = [
  {
    number: '01',
    icon: ScanFace,
    audience: 'Employee',
    problemTitle: 'Titip absen, Fake GPS & kendala sinyal di lapangan',
    problem:
      'Jam kerja dan biaya lembur rawan bocor karena manipulasi lokasi atau titip absen. Di sisi lain, karyawan lapangan sering gagal check-in saat koneksi internet tidak stabil.',
    benefitTitle: 'Kehadiran valid, privasi terjaga & tetap jalan offline',
    benefit:
      'Perusahaan mendapat data absensi akurat tanpa perlu khawatir kebocoran foto wajah karyawan, bahkan di lokasi kerja minim sinyal.',
    featureTitle: 'Absensi Wajah On-Device, Geofencing & Offline Queue',
    features: [
      'Verifikasi wajah & anti-spoofing langsung di perangkat — foto wajah tidak disimpan',
      'Validasi radius lokasi kerja dan perlindungan dari aplikasi Fake GPS',
      'Antrean absen offline yang tersinkronisasi otomatis saat perangkat kembali online',
      'Dukungan jadwal shift & pemindaian QR/barcode area kerja',
    ],
    img: '/screenshots/mobile-face-recognition.webp',
    alt: 'Layar asli verifikasi wajah pada Sigi Mobile',
    delay: '0s',
  },
  {
    number: '02',
    icon: FileText,
    audience: 'Employee',
    problemTitle: 'Pengajuan mandiri tercecer di chat & formulir kertas',
    problem:
      'Karyawan harus bolak-balik menghubungi HR lewat WhatsApp hanya untuk mengajukan cuti, lembur, WFH, dinas luar, atau memperbaiki absen yang terlewat.',
    benefitTitle: 'Karyawan mandiri, beban admin HR berkurang drastis',
    benefit:
      'Semua jenis pengajuan harian tercatat rapi dengan riwayat status yang jelas sehingga karyawan tidak perlu menanyakan progres berulang kali.',
    featureTitle: 'Pusat Pengajuan Mandiri Karyawan',
    features: [
      'Cuti online dengan pemantauan sisa kuota langsung dari aplikasi',
      'Pengajuan lembur, dinas luar/perjalanan dinas, dan kerja jarak jauh (WFH)',
      'Koreksi absensi mandiri agar data kehadiran bersih sebelum payroll',
      'Akses riwayat pengajuan & status persetujuan secara transparan',
    ],
    img: '/screenshots/mobile-home.webp',
    alt: 'Layar asli beranda pengajuan mandiri pada Sigi Mobile',
    delay: '0.5s',
  },
  {
    number: '03',
    icon: ClipboardCheck,
    audience: 'HR & Atasan',
    problemTitle: 'Approval menumpuk & sulit memantau kehadiran tim',
    problem:
      'Atasan sering menunda persetujuan karena malas membuka dashboard desktop yang rumit, menyebabkan rekap absensi dan penggajian akhir bulan ikut tertunda.',
    benefitTitle: 'Keputusan cepat sambil bergerak & tim lebih terpantau',
    benefit:
      'HR dan manajer dapat menuntaskan antrean persetujuan dalam satu ketukan langsung dari ponsel tanpa kehilangan jejak audit.',
    featureTitle: 'Approval Berjenjang & Pantau Tim',
    features: [
      'Kotak masuk persetujuan cuti, lembur, dinas luar, WFH, dan koreksi absensi',
      'Alur approval berjenjang dari atasan langsung hingga HR sesuai kebijakan perusahaan',
      'Ringkasan status hadir anggota tim bagi manajer dan HR',
      'Seluruh keputusan otomatis tersinkronisasi ke Sigi HR',
    ],
    img: '/screenshots/mobile-approvals.webp',
    alt: 'Layar asli kotak persetujuan pada Sigi Mobile',
    delay: '0.9s',
  },
  {
    number: '04',
    icon: ShieldCheck,
    audience: 'Employee & HR',
    problemTitle: 'Permintaan slip gaji, pajak & dokumen HR berulang',
    problem:
      'Setiap bulan tim HR kewalahan mengirim ulang file slip gaji, bukti potongan pajak/BPJS, atau surat kerja ke puluhan hingga ratusan karyawan.',
    benefitTitle: 'Layanan mandiri aman & arsip selalu siap diakses',
    benefit:
      'Karyawan dapat mengunduh dokumen haknya kapan saja tanpa menunggu balasan HR, sehingga waktu HR fokus ke pekerjaan strategis.',
    featureTitle: 'Slip Gaji, Ringkasan Pajak/BPJS & Dokumen Digital',
    features: [
      'Akses dan unduh slip gaji bulanan secara pribadi dari aplikasi',
      'Ringkasan informasi pajak (PPh 21) dan iuran BPJS yang mudah dipahami',
      'Penyimpanan dan akses dokumen kepegawaian digital yang rapi',
    ],
    img: '/screenshots/fitur/slip-gaji-online.webp',
    alt: 'Tampilan asli Sigi Mobile: slip gaji online',
    delay: '0.3s',
  },
  {
    number: '05',
    icon: Bell,
    audience: 'Employee & HR',
    problemTitle: 'Pengumuman penting tenggelam di grup chat',
    problem:
      'Kebijakan baru perusahaan, pengingat jadwal, atau tindak lanjut penilaian kinerja sering tidak terbaca karena bercampur dengan pesan percakapan harian.',
    benefitTitle: 'Komunikasi internal lebih terarah & tidak terlewat',
    benefit:
      'Setiap pembaruan HR, status pengajuan, dan agenda kinerja sampai langsung ke perangkat karyawan yang bersangkutan.',
    featureTitle: 'Pengumuman, Push Notifikasi & Kinerja',
    features: [
      'Saluran pengumuman resmi perusahaan langsung di dalam aplikasi',
      'Notifikasi push otomatis untuk status pengajuan dan antrean approval',
      'Dukungan informasi dan tindak lanjut penilaian kinerja karyawan',
    ],
    img: '/screenshots/fitur/notifikasi.webp',
    alt: 'Tampilan asli Sigi Mobile: notifikasi',
    delay: '0.7s',
  },
  {
    number: '06',
    icon: Lock,
    audience: 'Employee & HR',
    problemTitle: 'Data pribadi rentan & akses akun merepotkan',
    problem:
      'Karyawan dan HR membutuhkan akses cepat ke profil kepegawaian, namun tetap harus terlindungi agar data sensitif tidak terbuka jika ponsel berpindah tangan.',
    benefitTitle: 'Masuk praktis namun tetap terlindungi keamanan perangkat',
    benefit:
      'Pengguna merasakan pengalaman harian semudah aplikasi konsumen tanpa mengorbankan standar keamanan akun perusahaan.',
    featureTitle: 'Profil Employee & HR serta Keamanan Akun',
    features: [
      'Manajemen profil employee dan HR secara terpusat (biodata, kontak, dan pengaturan akun)',
      'Dukungan kunci biometrik (Face ID / sidik jari) dan PIN keamanan aplikasi',
      'Penyimpanan kredensial lokal terenkripsi untuk melindungi sesi pengguna',
    ],
    img: '/screenshots/fitur/keamanan-akun.webp',
    alt: 'Tampilan asli Sigi Mobile: keamanan akun',
    delay: '1.1s',
  },
] as const
