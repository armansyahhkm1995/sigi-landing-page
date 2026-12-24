'use client'

import { ArrowUp, MessageCircle, Phone } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { buildWhatsAppUrl } from '@/lib/site-config'
import { cn } from '@/lib/utils'

/** Tombol "ke atas" muncul setelah pengunjung menggulir sejauh ini. */
const SHOW_TO_TOP_AFTER_PX = 600

/** Halaman produk menyebut nama produknya di pesan, agar tim tahu minat calon pelanggan. */
const PRODUCT_BY_PATH: Record<string, string> = {
  '/rekrutmen': 'Sigi ATS',
  '/hris': 'Sigi HR',
  '/mobile-app': 'Sigi Mobile',
}

/** Tombol mengambang di kanan bawah: kembali ke atas dan chat WhatsApp. */
export function FloatingActions() {
  const product = PRODUCT_BY_PATH[usePathname()] ?? 'SigiHR'
  const [showToTop, setShowToTop] = useState(false)

  useEffect(() => {
    const update = () => setShowToTop(window.scrollY > SHOW_TO_TOP_AFTER_PX)

    update()
    window.addEventListener('scroll', update, { passive: true })

    return () => window.removeEventListener('scroll', update)
  }, [])

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <div className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 flex flex-col items-end gap-3 md:right-6">
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Kembali ke atas"
        className={cn(
          'mr-1 grid h-12 w-12 place-items-center rounded-full border border-line bg-paper text-ink shadow-lg transition hover:bg-tint-sky',
          !showToTop && 'invisible translate-y-2 opacity-0',
        )}
      >
        <ArrowUp aria-hidden className="h-5 w-5" />
      </button>

      <a
        href={buildWhatsAppUrl(`Halo tim SigiHR, saya ingin bertanya tentang ${product}.`)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat lewat WhatsApp"
        className="flex h-14 min-w-14 items-center justify-center gap-2 rounded-full bg-[#0f7a5a] text-white shadow-xl transition hover:bg-[#0c664b] md:px-5"
      >
        <span aria-hidden className="relative grid h-7 w-7 place-items-center">
          <MessageCircle className="h-7 w-7" />
          <Phone className="absolute h-3 w-3 fill-current" />
        </span>
        <span className="hidden text-sm font-semibold md:inline">Chat WhatsApp</span>
      </a>
    </div>
  )
}
