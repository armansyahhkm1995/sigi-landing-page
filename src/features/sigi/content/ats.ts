import {
  CheckCircle2,
  FileSearch,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Users,
} from 'lucide-react'

export const CASE_SCREENS = {
  tsunami: 'pipeline-rekrutmen',
  redflags: 'screening-cv',
  preset: 'template-penilaian',
  tier: 'pipeline-rekrutmen',
  bgc: 'background-check',
  queue: 'pipeline-rekrutmen',
} as const

export const ATS_BREAKDOWNS: readonly {
  number: string
  caseId: keyof typeof CASE_SCREENS
  icon: typeof FileSearch
  problemTitle: string
  problem: string
  benefitTitle: string
  benefit: string
  featureTitle: string
  features: readonly string[]
}[] = [
  {
    number: '01',
    caseId: 'tsunami',
    icon: FileSearch,
    problemTitle: 'Tsunami CV & jebakan format kreatif',
    problem:
      'HR lelah menyortir ratusan bundel CV satu per satu. Kandidat berpotensi sering terbuang hanya karena layout kreatif dua kolom, sementara CV penuh kata kunci palsu justru lolos.',
    benefitTitle: 'Kurasi objektif dalam hitungan menit',
    benefit:
      'Tim HR langsung mendapatkan urutan kandidat terbaik berdasarkan substansi kompetensi nyata — bukan sekadar tampilan atau trik kata kunci.',
    featureTitle: 'Pembaca CV Cerdas & Penilaian Kualifikasi Inti',
    features: [
      'Menilai kesesuaian keahlian, pengalaman kerja, pendidikan, dan sertifikasi sesuai kriteria lowongan',
      'Mendukung dokumen PDF & Word dari berbagai gaya layout standar maupun kreatif',
      'Menjaga konsistensi standar penilaian untuk setiap pelamar pada posisi yang sama',
    ],
  },
  {
    number: '02',
    caseId: 'redflags',
    icon: SlidersHorizontal,
    problemTitle: 'Risiko salah rekrut & biaya turnover tinggi',
    problem:
      'Banyak kandidat terlihat cocok di atas kertas, tetapi memiliki riwayat sering berpindah kerja dalam waktu singkat, menulis deskripsi pasif tanpa hasil nyata, atau kurang teliti.',
    benefitTitle: 'Tanda bahaya terlihat sebelum tahap wawancara',
    benefit:
      'HR dapat menghemat waktu wawancara dengan langsung mengetahui kandidat mana yang perlu didalami karakter, kestabilan kerja, atau ketelitiannya.',
    featureTitle: 'Filter Kualitas & Red Flags Otomatis',
    features: [
      'Mendeteksi indikasi perpindahan kerja terlalu sering (job hopping)',
      'Menandai CV yang tidak memuat dampak atau pencapaian kerja terukur',
      'Memantau kerapian bahasa/salah ketik serta keringkasan isi dokumen',
      'Kendali sederhana berupa tombol aktif/nonaktif sesuai kebutuhan posisi',
    ],
  },
  {
    number: '03',
    caseId: 'preset',
    icon: Users,
    problemTitle: 'Satu standar tidak cocok untuk semua level posisi',
    problem:
      'Menilai lulusan baru dengan ekspektasi manajer senior itu tidak adil. Di sisi lain, profesi teregulasi menuntut syarat lisensi wajib yang tidak boleh terlewat.',
    benefitTitle: 'Penilaian adil sesuai jenjang & aman secara regulasi',
    benefit:
      'HR tidak perlu mengatur aturan dari nol setiap kali membuka lowongan — cukup pilih profil posisi dan kandidat tidak memenuhi syarat wajib langsung tersaring.',
    featureTitle: 'Preset Level Kandidat & Aturan Gugur Wajib',
    features: [
      'Preset siap pakai untuk Entry-Level, Junior/Mid, Senior/Manager, hingga C-Level/Peneliti',
      'Prioritas penilaian otomatis menyesuaikan kebutuhan tiap jenjang',
      'Aturan gugur otomatis (knock-out) untuk profesi berlisensi seperti akuntansi, teknik, medis, hukum, dan K3',
    ],
  },
  {
    number: '04',
    caseId: 'tier',
    icon: Sparkles,
    problemTitle: 'Sulit menjelaskan alasan lolos atau gugur ke Hiring Manager',
    problem:
      'Keputusan seleksi awal sering terasa subjektif dan memicu perdebatan bolak-balik antara tim HR dan user divisi saat menentukan siapa yang layak diwawancarai.',
    benefitTitle: 'Keputusan cepat, transparan & mudah disepakati',
    benefit:
      'Hiring Manager langsung memahami alasan di balik urutan prioritas kandidat tanpa harus membaca ulang puluhan CV dari awal.',
    featureTitle: 'Papan Peringkat & Klasifikasi Tier Kandidat',
    features: [
      'Mengelompokkan pelamar secara jelas ke dalam kategori: Sangat Direkomendasikan, Layak Wawancara, Cadangan, dan Belum Sesuai',
      'Menampilkan ringkasan kelebihan, kekurangan, serta poin yang perlu dikonfirmasi saat interview',
      'Mempermudah kolaborasi HR dan user divisi dalam memilih shortlist',
    ],
  },
  {
    number: '05',
    caseId: 'bgc',
    icon: ShieldCheck,
    problemTitle: 'Kekhawatiran privasi data & risiko reputasi kandidat',
    problem:
      'Pemeriksaan latar belakang sembarangan berisiko melanggar regulasi perlindungan data pribadi (UU PDP) dan salah menilai kandidat akibat informasi tanpa konteks.',
    benefitTitle: 'Ketenangan hukum & penilaian yang adil bagi kandidat',
    benefit:
      'Perusahaan terlindungi secara kepatuhan dan kandidat diperlakukan secara etis — keputusan tetap sepenuhnya berada di tangan tim HR.',
    featureTitle: 'Background Check Berbasis Consent & Verifikasi Manusia',
    features: [
      'Pengecekan jejak digital hanya berjalan setelah kandidat menyetujui tautan consent resmi (UU PDP No. 27 Tahun 2022)',
      'Temuan diberi konteks dan status tinjauan agar tidak terjadi penolakan otomatis yang keliru',
      'Riwayat persetujuan dan keputusan HR tercatat rapi untuk kebutuhan audit',
    ],
  },
  {
    number: '06',
    caseId: 'queue',
    icon: CheckCircle2,
    problemTitle: 'Antrean macet akibat file rusak, scan, atau bahasa asing',
    problem:
      'Saat ratusan pelamar mengirim CV bersamaan, selalu ada file berpassword, hasil foto/scan buram, atau dokumen berbahasa di luar cakupan yang membuat proses terhenti.',
    benefitTitle: 'Proses tetap lancar tanpa membebani tim HR',
    benefit:
      'HR tidak perlu mengulang unggahan dari awal — file yang tidak terbaca dipisahkan otomatis agar langsung bisa ditinjau manual.',
    featureTitle: 'Antrean Pemrosesan Massal & Penyaring File Otomatis',
    features: [
      'Mendukung pemrosesan banyak CV sekaligus di latar belakang dengan status progres yang jelas',
      'File rusak, terkunci password, atau hasil gambar scan otomatis dipindahkan ke daftar tinjauan manual',
      'Deteksi bahasa otomatis memastikan penilaian hanya dijalankan pada dokumen yang didukung (Indonesia & Inggris)',
    ],
  },
] as const
