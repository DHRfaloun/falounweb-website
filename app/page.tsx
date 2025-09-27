import Hero from '@/components/home/Hero'
import USPStrip from '@/components/home/USPStrip'
import ServicesPreview from '@/components/home/ServicesPreview'
import CasesShowcase from '@/components/home/CasesShowcase'
import PricingTeaser from '@/components/home/PricingTeaser'
import Testimonials from '@/components/home/Testimonials'
import LogosStrip from '@/components/home/LogosStrip'

export default function HomePage() {
  return (
    <>
      <Hero />
      <USPStrip />
      <ServicesPreview />
      <CasesShowcase />
      <PricingTeaser />
      <Testimonials />
      <LogosStrip />
    </>
  )
}
