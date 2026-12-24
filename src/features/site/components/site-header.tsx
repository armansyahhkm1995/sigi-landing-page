'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { BrandLogo } from '@/features/site/components/brand-logo'
import { siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'

const MAIN_LINKS = [
  { href: '/rekrutmen', label: 'Sigi ATS' },
  { href: '/hris', label: 'Sigi HR' },
  { href: '/mobile-app', label: 'Sigi Mobile' },
  { href: '/harga', label: 'Harga' },
  { href: '/tools', label: 'Tools' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  // Tutup menu saat pindah halaman, disesuaikan saat render agar tidak merender dua kali.
  const [openedOn, setOpenedOn] = useState(pathname)
  if (openedOn !== pathname) {
    setOpenedOn(pathname)
    setMobileOpen(false)
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-paper/95 md:backdrop-blur">
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={`${siteConfig.name}, ke beranda`}
          className="max-md:inline-flex max-md:min-h-11 max-md:items-center"
        >
          <BrandLogo name={siteConfig.name} tone="dark" />
        </Link>

        {/* Desktop navigation — matching baseline flat header style */}
        <nav
          aria-label="Menu utama"
          className="hidden items-center gap-6 text-sm font-medium text-ink-soft md:flex"
        >
          {MAIN_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'inline-flex min-h-11 items-center py-2 transition-colors hover:text-ink',
                pathname === item.href && 'font-semibold text-accent-deep',
              )}
            >
              {item.label}
            </Link>
          ))}

          <Link href="/demo?interest=suite-enterprise" className="btn min-h-10 px-5 text-xs">
            Minta demo
          </Link>
        </nav>

        {/* Mobile trigger */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer (close button lives inside drawer header — no occlusion trap) */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi mobile"
          className="fixed inset-0 z-[60] flex flex-col bg-paper md:hidden"
        >
          <div className="flex h-[4.5rem] items-center justify-between border-b border-line px-4">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="max-md:inline-flex max-md:min-h-11 max-md:items-center"
            >
              <BrandLogo name={siteConfig.name} tone="dark" />
            </Link>
            <button
              type="button"
              aria-label="Tutup menu"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-tint-sky text-ink"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-6">
            <div className="space-y-1">
              {MAIN_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-12 items-center rounded-xl px-2 text-base font-semibold text-ink hover:bg-tint-sky"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="border-t border-line bg-tint-sky/60 p-4">
            <Link
              href="/demo?interest=suite-enterprise"
              onClick={() => setMobileOpen(false)}
              className="btn w-full"
            >
              Coba Ekosistem SigiHR
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
