'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Menu, X } from 'lucide-react'
import { siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'

const PRODUCT_LINKS = [
  { href: '/rekrutmen', title: 'Rekrutmen AI (ATS + BGC)', desc: 'Resume Screening & Background Check UU PDP' },
  { href: '/mobile-app', title: 'Aplikasi Mobile', desc: 'Absensi wajah, Anti-Fake GPS & approval' },
  { href: '/#hris-core', title: 'Core HRIS', desc: 'Database, cuti, lembur, shift & slip gaji' },
]

const MAIN_LINKS = [
  { href: '/harga', label: 'Harga' },
  { href: '/tools', label: 'Tools Gratis' },
  { href: '/#faq', label: 'FAQ' },
]

export function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [productOpen, setProductOpen] = useState(false)

  useEffect(() => {
    setMobileOpen(false)
    setProductOpen(false)
  }, [pathname])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
        setProductOpen(false)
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
    <header className="sticky top-0 z-50 border-b border-border-soft bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight text-navy">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-sm font-extrabold text-white">
            S
          </span>
          <span>
            {siteConfig.name}
            <span className="text-brand">.</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          <div
            className="relative"
            onMouseEnter={() => setProductOpen(true)}
            onMouseLeave={() => setProductOpen(false)}
          >
            <button
              type="button"
              aria-expanded={productOpen}
              onClick={() => setProductOpen((prev) => !prev)}
              className="inline-flex min-h-11 items-center gap-1 rounded-lg px-3 text-sm font-medium text-ink transition hover:bg-canvas hover:text-navy"
            >
              Produk
              <ChevronDown className={cn('h-4 w-4 transition-transform', productOpen && 'rotate-180')} />
            </button>
            {productOpen && (
              <div className="absolute left-0 top-full w-80 pt-2">
                <div className="rounded-2xl border border-border-soft bg-white p-2 shadow-xl">
                  {PRODUCT_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded-xl p-3 transition hover:bg-canvas"
                    >
                      <div className="text-sm font-semibold text-navy">{item.title}</div>
                      <div className="mt-0.5 text-xs text-ink-muted">{item.desc}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {MAIN_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium transition hover:bg-canvas hover:text-navy',
                pathname === item.href ? 'text-brand' : 'text-ink',
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/demo?interest=pilot-ats"
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-brand px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-hover"
          >
            Jadwalkan Demo
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border-soft text-navy transition hover:bg-canvas md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer (close button sits inside drawer header, never occluded) */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi mobile"
          className="fixed inset-0 z-[60] flex flex-col bg-white md:hidden"
        >
          <div className="flex h-16 items-center justify-between border-b border-border-soft px-5">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 text-lg font-bold text-navy"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-sm font-extrabold text-white">
                S
              </span>
              <span>
                {siteConfig.name}
                <span className="text-brand">.</span>
              </span>
            </Link>
            <button
              type="button"
              aria-label="Tutup menu"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border-soft bg-canvas text-navy"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Produk</p>
            <div className="mt-2 space-y-1">
              {PRODUCT_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl border border-border-soft bg-canvas/70 px-4 py-3"
                >
                  <div className="text-sm font-semibold text-navy">{item.title}</div>
                  <div className="text-xs text-ink-muted">{item.desc}</div>
                </Link>
              ))}
            </div>

            <div className="mt-6 space-y-1 border-t border-border-soft pt-5">
              {MAIN_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-12 items-center rounded-xl px-2 text-base font-semibold text-navy hover:bg-canvas"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="border-t border-border-soft bg-canvas p-5">
            <Link
              href="/demo?interest=pilot-ats"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-12 w-full items-center justify-center rounded-xl bg-brand px-5 text-sm font-semibold text-white shadow-sm"
            >
              Jadwalkan Demo &amp; Pilot Gratis
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
