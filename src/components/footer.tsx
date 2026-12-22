import Link from 'next/link'
import { Mail, MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl, siteConfig } from '@/lib/site-config'

export function Footer() {
  const waUrl = buildWhatsAppUrl(
    'Halo tim SigiHR, saya ingin menjadwalkan demo dan mengetahui lebih lanjut tentang Pilot Gratis 10–20 CV.',
  )

  return (
    <footer className="border-t border-slate-800 bg-navy text-slate-300">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 text-xl font-bold text-white">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-sm font-extrabold text-white">
                S
              </span>
              {siteConfig.name}
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Ekosistem Rekrutmen AI deterministik, Background Check berbasis persetujuan UU PDP, Core HRIS, dan Aplikasi
              Mobile untuk perusahaan Indonesia.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Produk</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/rekrutmen" className="hover:text-white">
                  Rekrutmen AI (ATS + BGC)
                </Link>
              </li>
              <li>
                <Link href="/mobile-app" className="hover:text-white">
                  Aplikasi Mobile
                </Link>
              </li>
              <li>
                <Link href="/#hris-core" className="hover:text-white">
                  Core HRIS
                </Link>
              </li>
              <li>
                <Link href="/harga" className="hover:text-white">
                  Harga &amp; Kuota CV
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Sumber Daya</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/tools" className="hover:text-white">
                  Kalkulator HR Gratis
                </Link>
              </li>
              <li>
                <Link href="/demo?interest=pilot-ats" className="hover:text-white">
                  Pilot Gratis 10–20 CV
                </Link>
              </li>
              <li>
                <Link href="/privasi" className="hover:text-white">
                  Kebijakan Privasi (UU PDP)
                </Link>
              </li>
              <li>
                <Link href="/syarat-ketentuan" className="hover:text-white">
                  Syarat &amp; Ketentuan
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Kontak</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-200 hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  {siteConfig.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 text-slate-200 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-brand" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="text-xs text-slate-400">{siteConfig.city}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.legalEntity}. Seluruh hak dilindungi.</p>
          <p>{siteConfig.responseSla} • Selaras prinsip UU PDP No. 27 Tahun 2022</p>
        </div>
      </div>
    </footer>
  )
}
