import Link from 'next/link'
import { Check, Star, ArrowRight } from 'lucide-react'

const MaintenancePackages = () => {
  const packages = [
    {
      name: 'Bronze',
      price: '29',
      period: '/maand',
      description: 'Perfect voor kleine websites',
      popular: false,
      features: [
        '1 wijziging per maand',
        'Wekelijkse automatische backup',
        'SSL certificaat inbegrepen',
        'E-mail support (48u reactietijd)',
        'Basis security updates',
        'Uptime monitoring',
        'Performance rapportage maandelijks'
      ],
      notIncluded: [
        'Prioriteit support',
        'SEO optimalisatie',
        'Content updates'
      ],
      href: '/contact?package=bronze'
    },
    {
      name: 'Silver',
      price: '79',
      period: '/maand',
      description: 'Ideal voor groeiende bedrijven',
      popular: true,
      features: [
        '5 wijzigingen per maand',
        'Prioriteit support (24u reactietijd)',
        'Dagelijkse automatische backups',
        'Maandelijkse security updates',
        'Performance monitoring & optimalisatie',
        'SEO basis rapportage',
        'Content updates (tekst & afbeeldingen)',
        'Plugin updates',
        'Database optimalisatie'
      ],
      notIncluded: [
        '24/7 support',
        'Geavanceerde SEO',
        'Design wijzigingen'
      ],
      href: '/contact?package=silver'
    },
    {
      name: 'Gold',
      price: '199',
      period: '/maand',
      description: 'Volledig onderhoudspakket',
      popular: false,
      features: [
        'Onbeperkte kleine wijzigingen',
        '24/7 prioriteit support',
        'Dagelijkse backups + restore service',
        'Wekelijkse security audits',
        'Performance optimalisatie',
        'SEO monitoring & rapportage',
        'Content management',
        'Design aanpassingen',
        'Database & server monitoring',
        'Proactieve updates',
        'Maandelijkse rapportage',
        'Telefonische support'
      ],
      notIncluded: [
        'Grote design overhauls',
        'Nieuwe functionaliteiten'
      ],
      href: '/contact?package=gold'
    }
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Onderhoudspakketten
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Alle pakketten bevatten hosting, SSL, backups en support. Kies het niveau van onderhoud dat bij uw website past.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {packages.map((pkg, index) => (
            <div key={index} className={`card p-8 relative ${pkg.popular ? 'ring-2 ring-primary-500 scale-105' : ''}`}>
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary-500 text-white px-6 py-2 rounded-full text-sm font-medium flex items-center">
                    <Star className="h-4 w-4 mr-1" />
                    Meest populair
                  </div>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                <p className="text-gray-600 mb-6">{pkg.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold text-gray-900">€{pkg.price}</span>
                  <span className="text-gray-600 ml-1">{pkg.period}</span>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="font-semibold text-gray-900 mb-4">Inbegrepen:</h4>
                <ul className="space-y-3">
                  {pkg.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {pkg.notIncluded.length > 0 && (
                <div className="mb-8">
                  <h4 className="font-semibold text-gray-900 mb-4">Niet inbegrepen:</h4>
                  <ul className="space-y-2">
                    {pkg.notIncluded.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start">
                        <div className="h-5 w-5 text-gray-400 mt-0.5 mr-3 flex-shrink-0">✗</div>
                        <span className="text-gray-500 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <Link
                href={pkg.href}
                className={`btn w-full justify-center ${
                  pkg.popular ? 'btn-primary' : 'btn-secondary'
                }`}
              >
                {pkg.popular ? 'Kies Silver' : `Kies ${pkg.name}`}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Alle pakketten zijn flexibel opzegbaar en bevatten 30 dagen geld-terug garantie.
          </p>
          <Link
            href="/contact"
            className="btn btn-secondary text-lg px-8 py-4"
          >
            Vraag advies aan
          </Link>
        </div>
      </div>
    </section>
  )
}

export default MaintenancePackages
