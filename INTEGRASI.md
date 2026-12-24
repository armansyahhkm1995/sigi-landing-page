# Menyambungkan landing ini ke hris-cms

Stack dan alatnya mengikuti `hris_landing`: pnpm, Next.js, React, Tailwind 4, Prettier, ESLint.

## Susunan

| Folder | Isi |
|---|---|
| `src/app/(frontend)/(site)` | Halaman |
| `src/features/{home,sigi,pricing,tools,site}` | `components/` dan `content/` per bagian |
| `src/components/blocks` | Blok halaman: `FeatureDetail`, `SolutionDetail`, `ProductCatalog` |
| `src/lib/cms` | `queries.ts`, `media.ts`, `data/*.json` |
| `src/types/cms.ts` | Tipe `Feature`, `Solution`, `Media` |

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

## Animasi

Sama dengan `hris_landing`: GSAP, Lenis, hook di `features/home/hooks`, `MotionSection`, dan atribut
`data-gsap-reveal`, `data-enter`, `data-hero-word`, `data-hero-fade`, `data-parallax`, `data-float`.
Satu perbedaan: `use-smooth-scroll.ts` memakai `anchors: true` agar tautan ke bagian halaman tetap halus.

## SEO dan tampilan HP (PR #5) — perlu ikut dipindahkan

| Perbaikan | Ada di | Catatan integrasi |
|---|---|---|
| Gambar pratinjau 1200×630 per produk | `src/app/og/[key]/route.tsx`, `OG_IMAGES` di `src/lib/seo.ts` | Salin juga `public/sigi-mark.png` dan screenshot yang dirujuk. Route membaca `public/` dari folder project. |
| `og:title` mengikuti tiap halaman | `socialMetadata()` | Halaman yang mengisi `openGraph` sendiri menggantikan seluruh milik layout, jadi pakai fungsi ini. Layout jangan mengisi `openGraph.title`. |
| Schema `FAQPage` dan `BreadcrumbList` | `faqSchema()`, `breadcrumbSchema()`; dipakai di `FeatureDetail`, `SolutionDetail`, halaman tools | Datanya dari `faqs` dokumen, jadi ikut berubah saat diedit di CMS. |
| Judul ≤65 dan deskripsi ≤165 karakter | `metadata` tiap halaman, `src/lib/site-config.ts` | Kalau judul/deskripsi pindah ke CMS, beri batas panjang yang sama. |
| `llms.txt` | `public/llms.txt` | Harga ditulis manual; perbarui bila harga berubah. |
| Teks minimal 12px, area sentuh minimal 44px di HP | kelas `max-sm:text-xs`, `max-md:min-h-11` | Ikut terbawa bila komponennya disalin. |

## Saat dipasang di sigihr.tech

- `NEXT_PUBLIC_SITE_URL` menentukan canonical, sitemap, dan alamat gambar pratinjau (bawaan `https://sigihr.tech`).
- Formulir demo hanya meneruskan isian bila `CMS_URL` dan `CMS_CONTACT_API_KEY` terisi. Tanpa keduanya,
  lead baru sampai kalau pengunjung menekan tombol WhatsApp. Uji sekali setelah dipasang.
- Belum ada analytics. Yang perlu dicatat: klik Minta demo, kirim formulir, klik WhatsApp, pemakaian kalkulator.
- Setelah tayang: daftarkan domain di Google Search Console, kirim `/sitemap.xml`, dan cek bahwa
  semua alamat di sitemap tidak 404.
