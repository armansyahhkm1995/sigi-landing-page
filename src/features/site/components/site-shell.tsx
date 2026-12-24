import { SmoothScroll } from '@/features/home/components/smooth-scroll'
import { FloatingActions } from '@/features/site/components/floating-actions'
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
      <FloatingActions />
      <SmoothScroll />
    </>
  )
}
