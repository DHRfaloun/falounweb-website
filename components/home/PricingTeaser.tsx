import Link from 'next/link'
import { Check, Star } from 'lucide-react'

const PricingTeaser = () => {
  const packages = [
    {
      name: 'Bronze',
      price: '29',
      period: '/maand',
      description: 'Perfect voor kleine websites',
      features: [
        '1 wijziging per maand',
        'Wekelijkse backup',
        'E-mail support',
        'Basis security updates'
      ],
      popular: false,
      href: '/pakketten#bronze'
    },
    {
      name: 'Silver',
      price: '79',
      period: '/maand',
      description: 'Ideal voor groeiende bedrijven',
      features: [
        '5 wijzigingen per maand',
        'Prioriteit support',
        'Maandelijkse security updates',
        'Performance monitoring',
        'SEO basis rapportage'
      ],
      popular: true,
      href: '/pakketten#silver'
    },
    {
      name: 'Gold',
      price: '199',
      period: '/maand',
      description: 'Volledig onderhoudspakket',
      features: [
        'Onbeperkte kleine wijzigingen',
        '24/7 support',
        'Dagelijkse backups',
        'Performance optimalisatie',
        'SEO monitoring & rapportage',
        'Security audits'
      ],
      popular: false,
      href: '/pakketten#gold'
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
            Kies het onderhoudspakket dat bij uw website en budget past. Alle pakketten bevatten hosting, backups en support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <div key={index} className={`card p-8 relative ${pkg.popular ? 'ring-2 ring-primary-500 scale-105' : ''}`}>
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary-500 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center">
                    <Star className="h-4 w-4 mr-1" />
                    Meest populair
                  </div>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                <p className="text-gray-600 mb-4">{pkg.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold text-gray-900">€{pkg.price}</span>
                  <span className="text-gray-600 ml-1">{pkg.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={pkg.href}
                className={`btn w-full justify-center ${
                  pkg.popular ? 'btn-primary' : 'btn-secondary'
                }`}
              >
                {pkg.popular ? 'Kies Silver' : `Kies ${pkg.name}`}
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Ook eenmalige bouwprojecten? Bekijk onze bouwpakketten.
          </p>
          <Link
            href="/pakketten"
            className="btn btn-secondary text-lg px-8 py-4"
          >
            Bekijk alle pakketten
          </Link>
        </div>
      </div>
    </section>
  )
}

export default PricingTeaser
