import { Navbar } from '@/components/landing/navbar'
import { Hero } from '@/components/landing/hero'
import { SocialProof } from '@/components/landing/social-proof'
import { FeatureShowcase } from '@/components/landing/feature-showcase'
import { WorkflowDemo } from '@/components/landing/workflow-demo'
import { Metrics } from '@/components/landing/metrics'
import { Pricing } from '@/components/landing/pricing'
import { Comparison } from '@/components/landing/comparison'
import { Testimonials } from '@/components/landing/testimonials'
import { Faq } from '@/components/landing/faq'
import { FinalCta } from '@/components/landing/final-cta'
import { Footer } from '@/components/landing/footer'

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <FeatureShowcase />
        <WorkflowDemo />
        <Metrics />
        <Pricing />
        <Comparison />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
