export const siteConfig = {
  name: 'SigiHR',
  tagline: 'Rekrutmen AI & HRIS Terintegrasi Indonesia',
  description:
    'Saring CV lebih cepat, cek jejak digital kandidat dengan persetujuan UU PDP, dan kelola absensi, cuti, serta slip gaji tanpa harus ganti sistem sekaligus.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sigihr.tech',
  appUrl: 'https://sigihr.tech',
  locale: 'id_ID',
  whatsappDisplay: '+62 857-1437-1106',
  whatsappDigits: '6285714371106',
  // Ganti entitas legal & alamat ini saat pendirian badan hukum / peluncuran resmi selesai
  legalEntity: 'SigiHR Indonesia',
  city: 'Jakarta & Bandung, Indonesia',
  pilotQuotaLabel: '10–20 CV',
  responseSla: 'Balas maksimal 1 hari kerja',
} as const

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${siteConfig.whatsappDigits}?text=${encoded}`
}
