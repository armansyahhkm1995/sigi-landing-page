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
- Belum ada: Payload, live preview, editor visual, i18n, GSAP, dan CI.
