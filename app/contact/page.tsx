import { Metadata } from 'next'
import ContactHero from '@/components/contact/ContactHero'
import ContactForm from '@/components/contact/ContactForm'
import ContactInfo from '@/components/contact/ContactInfo'
import FAQ from '@/components/contact/FAQ'

export const metadata: Metadata = {
  title: 'Contact & Offerte aanvragen',
  description: 'Vraag een vrijblijvende offerte aan voor uw website of webshop. Wij nemen binnen 24 uur contact met u op.',
  openGraph: {
    title: 'Contact & Offerte aanvragen | Falounweb',
    description: 'Vraag een vrijblijvende offerte aan voor uw website of webshop. Wij nemen binnen 24 uur contact met u op.',
  },
}

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <div className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </div>
      <FAQ />
    </>
  )
}
