import type { Metadata } from 'next'
import { siteConfig } from '@/lib/site-config'
import type { FaqItem, ProductId } from '@/types/cms'

export const OG_IMAGES = {
  default: {
    eyebrow: 'SIGI ATS · SIGI HR · SIGI MOBILE',
    title: 'Satu platform HR, dari seleksi hingga harian',
    screenshot: 'screenshots/fitur/database-karyawan.jpg',
    screenshotWidth: 820,
  },
  ats: {
    eyebrow: 'SIGI ATS',
    title: 'Screening CV dan background check kandidat',
    screenshot: 'screenshots/fitur/screening-cv.jpg',
    screenshotWidth: 820,
  },
  hris: {
    eyebrow: 'SIGI HR',
    title: 'Data karyawan, cuti, shift, dan slip gaji',
    screenshot: 'screenshots/fitur/database-karyawan.jpg',
    screenshotWidth: 820,
  },
  mobile: {
    eyebrow: 'SIGI MOBILE',
    title: 'Absensi wajah dan persetujuan dari ponsel',
    screenshot: 'screenshots/fitur/absensi-online-og.jpg',
    screenshotWidth: 360,
  },
} as const

export type OgKey = ProductId | 'default'

/**
 * `openGraph` di halaman menggantikan seluruh `openGraph` induk, jadi semua isian bersama
 * disertakan di sini. Judul dan deskripsi sengaja kosong agar Next mengambilnya dari halaman.
 */
export const socialMetadata = (key: OgKey): Pick<Metadata, 'openGraph' | 'twitter'> => {
  const images = [{ url: `/og/${key}`, width: 1200, height: 630, alt: OG_IMAGES[key].title }]
  return {
    openGraph: { type: 'website', locale: siteConfig.locale, siteName: siteConfig.name, images },
    twitter: { card: 'summary_large_image', images },
  }
}

export const faqSchema = (items: readonly FaqItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
})

export const breadcrumbSchema = (trail: readonly { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Beranda', path: '/' }, ...trail].map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: new URL(item.path, siteConfig.url).toString(),
  })),
})
