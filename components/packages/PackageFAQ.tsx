'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

const PackageFAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: 'Wat is het verschil tussen de onderhoudspakketten?',
      answer: 'Het belangrijkste verschil zit in het aantal wijzigingen per maand en de reactietijd van support. Bronze (1 wijziging, 48u), Silver (5 wijzigingen, 24u), Gold (onbeperkt, 24/7). Alle pakketten bevatten hosting, SSL, backups en security updates.'
    },
    {
      question: 'Kunnen pakketten worden aangepast tijdens het contract?',
      answer: 'Ja, u kunt altijd upgraden of downgraden tussen pakketten. Wijzigingen worden doorgevoerd per de eerste van de volgende maand. Bij een upgrade betaalt u het verschil, bij een downgrade krijgt u het teveel betaalde terug.'
    },
    {
      question: 'Wat gebeurt er als ik meer wijzigingen nodig heb?',
      answer: 'Voor het Bronze pakket kunt u extra wijzigingen bestellen voor €25 per wijziging. Voor Silver en Gold pakketten kunt u tegen meerprijs uitbreiden. Bij structureel meer wijzigingen adviseren wij een upgrade naar een hoger pakket.'
    },
    {
      question: 'Zijn er opzegtermijnen?',
      answer: 'Alle onderhoudspakketten zijn maandelijks opzegbaar met een opzegtermijn van 30 dagen. Bouwprojecten worden in één keer afgerekend en hebben geen opzegtermijn. Wij vragen wel om een maand van tevoren op te zeggen voor een soepele overdracht.'
    },
    {
      question: 'Wat is inbegrepen bij de bouwpakketten?',
      answer: 'Alle bouwpakketten bevatten: responsive design, SEO optimalisatie, SSL certificaat, 1 jaar hosting, Google Analytics, contactformulier en basis training. E-commerce pakketten bevatten daarnaast betalingsintegratie, voorraadbeheer en klantaccounts.'
    },
    {
      question: 'Kunnen jullie mijn bestaande website overnemen?',
      answer: 'Ja, wij kunnen uw bestaande website volledig overnemen. Dit geldt voor WordPress, Wix, Squarespace en andere platforms. Wij zorgen voor een naadloze migratie zonder verlies van data, SEO-waarde of downtime.'
    },
    {
      question: 'Wat als ik ontevreden ben over het resultaat?',
      answer: 'Wij bieden 30 dagen geld-terug garantie op alle pakketten. Als u niet tevreden bent, krijgt u het volledige bedrag terug. Daarnaast werken wij altijd in fases met tussentijdse feedback om te zorgen dat het eindresultaat aan uw verwachtingen voldoet.'
    },
    {
      question: 'Bieden jullie training voor het CMS?',
      answer: 'Ja, bij alle bouwpakketten bieden wij basis training voor het CMS. Dit kan via video\'s, screenshots of een persoonlijke sessie. Voor complexere projecten bieden wij uitgebreidere training tegen meerprijs.'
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
            Veelgestelde vragen over pakketten
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hier vindt u antwoorden op de meest gestelde vragen over onze pakketten en prijzen.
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

export default PackageFAQ
