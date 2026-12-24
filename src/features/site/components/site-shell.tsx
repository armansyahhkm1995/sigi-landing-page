import { RevealObserver } from '@/features/site/components/reveal-observer'
import { ScrollProgressBar } from '@/features/site/components/scroll-progress'
import { SiteFooter } from '@/features/site/components/site-footer'
import { SiteHeader } from '@/features/site/components/site-header'

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ScrollProgressBar />
      <SiteHeader />
      <main id="konten-utama">{children}</main>
      <SiteFooter />
      <RevealObserver />
    </>
  )
}
