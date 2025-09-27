'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: 'Hoe lang duurt het om een website te bouwen?',
      answer: 'De gemiddelde doorlooptijd voor een website is 2-4 weken, afhankelijk van de complexiteit en omvang van het project. Voor een eenvoudige bedrijfswebsite rekenen wij 2 weken, voor een complexe webshop of maatwerk applicatie kan dit oplopen tot 6-8 weken.'
    },
    {
      question: 'Wat zijn de kosten voor een website?',
      answer: 'De kosten variëren sterk per project. Een eenvoudige bedrijfswebsite start vanaf €2.500, een webshop vanaf €5.000. Voor complexe maatwerk projecten kunnen de kosten oplopen tot €25.000+. Wij maken altijd een transparante offerte op maat.'
    },
    {
      question: 'Zit hosting bij de prijs inbegrepen?',
      answer: 'Hosting is niet standaard inbegrepen in de bouwprijs, maar wij bieden wel complete hosting pakketten aan. Onze hosting start vanaf €15/maand en bevat SSL, backups, updates en support. Wij regelen de volledige migratie voor u.'
    },
    {
      question: 'Kunnen jullie mijn bestaande website overnemen?',
      answer: 'Ja, wij kunnen uw bestaande website volledig overnemen. Dit geldt voor WordPress, Wix, Squarespace en andere platforms. Wij zorgen voor een naadloze migratie zonder verlies van data of SEO-waarde.'
    },
    {
      question: 'Wat gebeurt er na de oplevering?',
      answer: 'Na oplevering bieden wij verschillende onderhoudspakketten aan (vanaf €29/maand). Wij zorgen voor updates, backups, security en kleine wijzigingen. Voor grote wijzigingen maken wij een aparte offerte.'
    },
    {
      question: 'Bieden jullie SEO diensten aan?',
      answer: 'Ja, wij bieden complete SEO diensten aan. Dit omvat technische SEO, content optimalisatie, lokale SEO en linkbuilding. SEO is ook onderdeel van onze onderhoudspakketten, zodat uw website continu geoptimaliseerd wordt.'
    }
  ]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Veelgestelde vragen
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hier vindt u antwoorden op de meest gestelde vragen over onze diensten en processen.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="card">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  {openIndex === index ? (
                    <ChevronUp className="h-5 w-5 text-primary-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                
                {openIndex === index && (
                  <div className="px-6 pb-6">
                    <div className="border-t border-gray-200 pt-4">
                      <p className="text-gray-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">
              Staat uw vraag er niet tussen?
            </p>
            <a
              href="/contact"
              className="btn btn-primary"
            >
              Stel uw vraag
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ
