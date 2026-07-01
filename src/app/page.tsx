import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'
import StatsBar from '@/components/home/StatsBar'
import Services from '@/components/home/Services'
import WhyUs from '@/components/home/WhyUs'
import HowItWorks from '@/components/home/HowItWorks'
import CalculatorPreview from '@/components/home/CalculatorPreview'
import Testimonials from '@/components/home/Testimonials'
import BlogPreview from '@/components/home/BlogPreview'
import CTABanner from '@/components/home/CTABanner'
import Partners from '@/components/home/Partners'

export const metadata: Metadata = {
  title: 'AetherFreight | Global Freight & Logistics Solutions',
  description:
    'Professional air freight, sea freight, door-to-door delivery and customs clearance services worldwide. Trusted by 500+ global businesses.',
}

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <Services />
      <WhyUs />
      <HowItWorks />
      <CalculatorPreview />
      <Testimonials />
      <CTABanner />
      <BlogPreview />
      <Partners />
    </>
  )
}
