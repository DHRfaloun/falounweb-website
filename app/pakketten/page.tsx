import { Metadata } from 'next'
import PackagesHero from '@/components/packages/PackagesHero'
import MaintenancePackages from '@/components/packages/MaintenancePackages'
import BuildPackages from '@/components/packages/BuildPackages'
import PackageComparison from '@/components/packages/PackageComparison'
import PackageFAQ from '@/components/packages/PackageFAQ'

export const metadata: Metadata = {
  title: 'Pakketten & Prijzen',
  description: 'Transparante prijzen voor websites, webshops en onderhoud. Kies het pakket dat bij uw bedrijf past. Van €29/maand tot volledig maatwerk.',
  openGraph: {
    title: 'Pakketten & Prijzen | Falounweb',
    description: 'Transparante prijzen voor websites, webshops en onderhoud. Kies het pakket dat bij uw bedrijf past.',
  },
}

export default function PackagesPage() {
  return (
    <>
      <PackagesHero />
      <MaintenancePackages />
      <BuildPackages />
      <PackageComparison />
      <PackageFAQ />
    </>
  )
}
