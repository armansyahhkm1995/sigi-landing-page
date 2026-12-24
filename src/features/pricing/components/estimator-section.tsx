import { PricingEstimator } from '@/features/pricing/components/pricing-estimator'

export function EstimatorSection() {
  return (
    <section id="hris-pricing" className="bg-tint-sky py-16 md:py-20">
      <div className="container-page" data-reveal>
        <PricingEstimator />
      </div>
    </section>
  )
}
