import { MotionSection } from '@/features/sigi/components/motion-section'
import { FaqAccordion } from '@/features/site/components/faq-accordion'
import { HOME_FAQS } from '@/features/site/content/content'

export function FaqSection() {
  return (
    <MotionSection id="faq" className="bg-paper py-16 md:py-20">
      <div className="container-page max-w-4xl" data-gsap-reveal>
        <div className="text-center">
          <p className="eyebrow">FAQ</p>
          <h2 className="t-head mt-2 text-ink">Pertanyaan umum</h2>
        </div>
        <div className="mt-8">
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </div>
    </MotionSection>
  )
}
