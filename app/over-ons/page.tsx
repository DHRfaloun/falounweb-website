import { Metadata } from 'next'
import AboutHero from '@/components/about/AboutHero'
import TeamSection from '@/components/about/TeamSection'
import MissionSection from '@/components/about/MissionSection'
import ProcessSection from '@/components/about/ProcessSection'
import ValuesSection from '@/components/about/ValuesSection'
import CTA from '@/components/about/CTA'

export const metadata: Metadata = {
  title: 'Over ons',
  description: 'Leer het team van Falounweb kennen. Wij zijn gepassioneerd over het bouwen van websites die werken en onderhoud dat rust geeft.',
  openGraph: {
    title: 'Over ons | Falounweb',
    description: 'Leer het team van Falounweb kennen. Wij zijn gepassioneerd over het bouwen van websites die werken.',
  },
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <MissionSection />
      <ValuesSection />
      <TeamSection />
      <ProcessSection />
      <CTA />
    </>
  )
}
