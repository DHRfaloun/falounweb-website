import Link from 'next/link'
import { Check, ArrowRight, Globe, ShoppingCart, Layers, Zap } from 'lucide-react'

const BuildPackages = () => {
  const packages = [
    {
      name: 'Start',
      price: '2.500',
      description: 'Perfect voor kleine bedrijven en freelancers',
      icon: Globe,
      color: 'bg-blue-500',
      features: [
        'Tot 5 pagina\'s',
        'Responsive design',
        'Contactformulier',
        'SEO basis optimalisatie',
        'Google Analytics integratie',
        'SSL certificaat',
        '1 jaar hosting inbegrepen',
        '2 weken levering'
      ],
      notIncluded: [
        'CMS',
        'E-commerce functionaliteit',
        'Geavanceerde animaties',
        'Meertaligheid'
      ],
      href: '/contact?package=start'
    },
    {
      name: 'Professional',
      price: '5.000',
      description: 'Ideal voor groeiende bedrijven',
      icon: Layers,
      color: 'bg-green-500',
      popular: true,
      features: [
        'Tot 15 pagina\'s',
        'CMS (WordPress/Next.js)',
        'Geavanceerd contactformulier',
        'SEO geoptimaliseerd',
        'Google Analytics & Search Console',
        'Social media integratie',
        'Blog functionaliteit',
        'Klant portal (optioneel)',
        '1 jaar hosting inbegrepen',
        '3-4 weken levering'
      ],
      notIncluded: [
        'E-commerce',
        'Custom applicaties',
        'API integraties',
        'Geavanceerde animaties'
      ],
      href: '/contact?package=professional'
    },
    {
      name: 'E-commerce',
      price: '7.500',
      description: 'Complete webshop oplossing',
      icon: ShoppingCart,
      color: 'bg-purple-500',
      features: [
        'Onbeperkte producten',
        'Betalingsintegratie (Mollie, Stripe)',
        'Voorraadbeheer',
        'Klantaccounts',
        'Wishlist functionaliteit',
        'Kortingscodes',
        'Verzendkosten berekening',
        'SEO geoptimaliseerd',
        'Analytics & rapportage',
        '1 jaar hosting inbegrepen',
        '4-6 weken levering'
      ],
      notIncluded: [
        'Custom applicaties',
        'ERP integraties',
        'Geavanceerde automatisering'
      ],
      href: '/contact?package=ecommerce'
    },
    {
      name: 'Maatwerk',
      price: 'Vanaf 10.000',
      description: 'Volledig op maat gemaakte oplossing',
      icon: Zap,
      color: 'bg-orange-500',
      features: [
        'Volledig custom design',
        'Geavanceerde functionaliteiten',
        'API integraties',
        'Database ontwikkeling',
        'Custom applicaties',
        'Performance optimalisatie',
        'Beveiliging op maat',
        'Training & documentatie',
        '6 maanden ondersteuning',
        '6-12 weken levering'
      ],
      notIncluded: [
        'Geen beperkingen - alles mogelijk'
      ],
      href: '/contact?package=custom'
    }
  ]

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Bouwpakketten
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Van eenvoudige bedrijfswebsite tot complexe e-commerce oplossing. Alle pakketten bevatten hosting en support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {packages.map((pkg, index) => (
            <div key={index} className={`card p-6 relative ${pkg.popular ? 'ring-2 ring-primary-500 scale-105' : ''}`}>
              <div className="text-center mb-6">
                <div className={`inline-flex items-center justify-center w-16 h-16 ${pkg.color} rounded-2xl mb-4`}>
                  <pkg.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{pkg.description}</p>
                <div className="text-3xl font-bold text-gray-900">
                  €{pkg.price}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3 text-sm">Inbegrepen:</h4>
                <ul className="space-y-2">
                  {pkg.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="h-4 w-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {pkg.notIncluded.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3 text-sm">Niet inbegrepen:</h4>
                  <ul className="space-y-1">
                    {pkg.notIncluded.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start">
                        <div className="h-4 w-4 text-gray-400 mt-0.5 mr-2 flex-shrink-0">✗</div>
                        <span className="text-gray-500 text-xs">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <Link
                href={pkg.href}
                className={`btn w-full justify-center text-sm ${
                  pkg.popular ? 'btn-primary' : 'btn-secondary'
                }`}
              >
                Vraag offerte aan
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-white rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Geen geschikt pakket gevonden?
            </h3>
            <p className="text-gray-600 mb-6">
              Wij maken graag een offerte op maat voor uw specifieke wensen en eisen. 
              Elk project is uniek en verdient een persoonlijke aanpak.
            </p>
            <Link
              href="/contact"
              className="btn btn-primary text-lg px-8 py-4"
            >
              Vraag maatwerk offerte aan
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BuildPackages
