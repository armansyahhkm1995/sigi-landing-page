# Menyambungkan landing ini ke hris-cms

Dokumen ini untuk developer dan AI agent yang memindahkan perubahan landing ke `hris_landing`.
Semua path relatif terhadap akar repo ini.

## Cara membaca (untuk AI agent)

1. Branch `feat/sigi-landing-redesign` di `hris_landing` berisi proyek ini secara utuh. Riwayatnya terpisah dari
   `main`, jadi **jangan di-merge**. Baca sebagai acuan: `git fetch origin feat/sigi-landing-redesign`, lalu
   `git show origin/feat/sigi-landing-redesign:<path>`.
2. Di sini belum ada Payload, editor visual, live preview, dan i18n. Jangan menghapus itu di repo tujuan.
3. Pindahkan per bagian mengikuti daftar di bawah, jalankan typecheck, lint, dan build setelah tiap bagian.
4. Bila perubahan di sini bertentangan dengan yang ada di repo tujuan, tanyakan ke developer.

Stack dan alatnya mengikuti `hris_landing`: pnpm, Next.js, React, Tailwind 4, Prettier, ESLint.

## Daftar perubahan dan lokasinya

### 1. Menu dan halaman baru

| Perubahan                                                                 | Lokasi                                                                                         |
| ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Menu: Sigi ATS, Sigi HR, Sigi Mobile, Harga, Tools (tanpa dropdown)       | `MAIN_LINKS` di `src/features/site/components/site-header.tsx`                                 |
| Halaman produk: `/rekrutmen`, `/hris`, `/mobile-app`                      | `src/app/(frontend)/(site)/{rekrutmen,hris,mobile-app}/page.tsx`, `src/features/sigi/`         |
| Daftar fitur dan contoh penerapan di tiap halaman produk                  | `src/components/blocks/ProductCatalog.tsx`                                                     |
| Halaman fitur `/fitur/[slug]` (31): masalah, solusi, fitur, CTA           | `src/app/(frontend)/(site)/fitur/[slug]/page.tsx`, `src/components/blocks/FeatureDetail.tsx`   |
| Halaman contoh penerapan `/solusi/[slug]` (27): industri dan skala bisnis | `src/app/(frontend)/(site)/solusi/[slug]/page.tsx`, `src/components/blocks/SolutionDetail.tsx` |
| Bagian bersama: hero, masalah, FAQ, CTA                                   | `src/features/site/components/detail-sections.tsx`                                             |
| Screenshot asli produk                                                    | `public/screenshots/`, `src/features/site/components/screen-shot.tsx`                          |
| Halaman fitur dan solusi masuk sitemap                                    | `src/app/sitemap.ts`                                                                           |

### 2. Tampilan

| Perubahan                                                                    | Lokasi                                                        |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Kartu "Masalah yang sering terjadi": 2 item jadi 2 kolom, selain itu 3 kolom | `Pains` di `src/features/site/components/detail-sections.tsx` |
| Footer tanpa email, teks SLA/UU PDP, dan teks entitas hukum                  | `src/features/site/components/site-footer.tsx`                |

### 3. Tombol mengambang

| Perubahan                                                        | Lokasi                                              |
| ---------------------------------------------------------------- | --------------------------------------------------- |
| Tombol WhatsApp dan kembali ke atas (muncul setelah gulir 600px) | `src/features/site/components/floating-actions.tsx` |
| Dipasang untuk semua halaman                                     | `src/features/site/components/site-shell.tsx`       |
| Nomor WhatsApp dan `buildWhatsAppUrl`                            | `src/lib/site-config.ts`                            |

Pesan pembuka menyebut produk halaman lewat `PRODUCT_BY_PATH`; halaman lain menyebut "SigiHR".

### 4. Animasi (GSAP + Lenis)

| Perubahan                                  | Lokasi                                                                                                      |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| Hook animasi (salinan dari `hris_landing`) | `src/features/home/hooks/`, `src/features/home/animation-constants.ts`                                      |
| Pembungkus section bergerak                | `src/features/sigi/components/motion-section.tsx`                                                           |
| Gulir halus, dipasang di `SiteShell`       | `src/features/home/components/smooth-scroll.tsx`                                                            |
| Penanda gerak pada elemen                  | atribut `data-gsap-reveal`, `data-enter`, `data-hero-word`, `data-hero-fade`, `data-parallax`, `data-float` |

Beda dari aslinya: `use-smooth-scroll.ts` memakai `anchors: true`. Satu elemen hanya memakai satu atribut gerak.
Dependensi: `gsap`, `@gsap/react`, `lenis`.

### 5. Perbaikan menu HP

`backdrop-blur` pada `<header>` mengurung panel menu `fixed` sehingga hanya setinggi header. Perbaikannya di
`site-header.tsx`: blur hanya di layar lebar (`md:backdrop-blur`), dan panel diberi `data-lenis-prevent` agar
gulir halus tidak menggerakkan halaman di belakangnya. Terapkan hanya bila header tujuan memakai blur.

## Susunan

| Folder                                        | Isi                                                               |
| --------------------------------------------- | ----------------------------------------------------------------- |
| `src/app/(frontend)/(site)`                   | Halaman                                                           |
| `src/features/{home,sigi,pricing,tools,site}` | `components/` dan `content/` per bagian                           |
| `src/components/blocks`                       | Blok halaman: `FeatureDetail`, `SolutionDetail`, `ProductCatalog` |
| `src/lib/cms`                                 | `queries.ts`, `media.ts`, `data/*.json`                           |
| `src/types/cms.ts`                            | Tipe `Feature`, `Solution`, `Media`                               |

## Fitur dan solusi

Halaman hanya memanggil `getFeatures`, `getFeature`, `getSolutions`, `getSolution`. Untuk memakai CMS,
ganti isi fungsi di `src/lib/cms/queries.ts` dengan `cmsFetch`. Data di `data/*.json` sudah berbentuk
dokumen koleksi `features` dan `solutions`, jadi bisa dipakai sebagai seed.

Yang perlu ditambahkan di CMS:

- `features.product` dan `solutions.product`: `ats` | `hris` | `mobile`
- `features.pains`: daftar `{ title, description }`
- kategori fitur untuk rekrutmen
- media tangkapan layar (`public/screenshots/fitur`)

## Yang belum berbentuk CMS

- Beranda, halaman produk, dan Harga: teksnya ada di `features/*/content` dan di komponennya.
  Untuk bisa diedit dari CMS, tiap bagian perlu skema blok baru.
- Belum ada: Payload, live preview, editor visual, i18n, dan CI.

## SEO dan tampilan HP — perlu ikut dipindahkan

| Perbaikan                                         | Ada di                                                                                           | Catatan integrasi                                                                                                                           |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Gambar pratinjau 1200×630 per produk              | `src/app/og/[key]/route.tsx`, `OG_IMAGES` di `src/lib/seo.ts`                                    | Salin juga `public/sigi-mark.png` dan screenshot yang dirujuk. Route membaca `public/` dari folder project.                                 |
| `og:title` mengikuti tiap halaman                 | `socialMetadata()`                                                                               | Halaman yang mengisi `openGraph` sendiri menggantikan seluruh milik layout, jadi pakai fungsi ini. Layout jangan mengisi `openGraph.title`. |
| Schema `FAQPage` dan `BreadcrumbList`             | `faqSchema()`, `breadcrumbSchema()`; dipakai di `FeatureDetail`, `SolutionDetail`, halaman tools | Datanya dari `faqs` dokumen, jadi ikut berubah saat diedit di CMS.                                                                          |
| Judul ≤65 dan deskripsi ≤165 karakter             | `metadata` tiap halaman, `src/lib/site-config.ts`                                                | Kalau judul/deskripsi pindah ke CMS, beri batas panjang yang sama.                                                                          |
| `llms.txt`                                        | `public/llms.txt`                                                                                | Harga ditulis manual; perbarui bila harga berubah.                                                                                          |
| Teks minimal 12px, area sentuh minimal 44px di HP | kelas `max-sm:text-xs`, `max-md:min-h-11`                                                        | Ikut terbawa bila komponennya disalin.                                                                                                      |

## Saat dipasang di sigihr.tech

- `NEXT_PUBLIC_SITE_URL` menentukan canonical, sitemap, dan alamat gambar pratinjau (bawaan `https://sigihr.tech`).
- Formulir demo hanya meneruskan isian bila `CMS_URL` dan `CMS_CONTACT_API_KEY` terisi. Tanpa keduanya,
  lead baru sampai kalau pengunjung menekan tombol WhatsApp. Uji sekali setelah dipasang.
- Belum ada analytics. Yang perlu dicatat: klik Minta demo, kirim formulir, klik WhatsApp, pemakaian kalkulator.
- Setelah tayang: daftarkan domain di Google Search Console, kirim `/sitemap.xml`, dan cek bahwa
  semua alamat di sitemap tidak 404.
