import { JsonLd } from '@/features/site/components/json-ld'
import { HOME_FAQS } from '@/features/site/content/content'
import { siteConfig } from '@/lib/site-config'
import { Hero } from '@/features/home/components/hero'
import { MarketProblems } from '@/features/home/components/market-problems'
import { ProductsOverview } from '@/features/home/components/products-overview'
import { AtsSection } from '@/features/home/components/ats-section'
import { HrSection } from '@/features/home/components/hr-section'
import { MobileSection } from '@/features/home/components/mobile-section'
import { PricingSection } from '@/features/home/components/pricing-section'
import { FaqSection } from '@/features/home/components/faq-section'
import { ClosingCta } from '@/features/home/components/closing-cta'

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: siteConfig.name,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web, Android',
  inLanguage: 'id',
  description: siteConfig.description,
  url: siteConfig.url,
  offers: {
    '@type': 'Offer',
    price: '19900',
    priceCurrency: 'IDR',
    description: 'Sigi ATS, Sigi HR, dan Sigi Mobile tersedia modular maupun paket Suite terpadu.',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQS.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={softwareSchema} />
      <JsonLd data={faqSchema} />
      <Hero />
      <MarketProblems />
      <ProductsOverview />
      <AtsSection />
      <HrSection />
      <MobileSection />
      <PricingSection />
      <FaqSection />
      <ClosingCta />
    </>
  )
}
