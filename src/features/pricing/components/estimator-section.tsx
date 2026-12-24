import { MotionSection } from '@/features/sigi/components/motion-section'
import { PricingEstimator } from '@/features/pricing/components/pricing-estimator'

export function EstimatorSection() {
  return (
    <MotionSection id="hris-pricing" className="bg-tint-sky py-16 md:py-20">
      <div className="container-page" data-gsap-reveal>
        <PricingEstimator />
      </div>
    </MotionSection>
  )
}
