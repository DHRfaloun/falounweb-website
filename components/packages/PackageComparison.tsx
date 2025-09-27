'use client'

import { useState } from 'react'
import { Check, X } from 'lucide-react'

const PackageComparison = () => {
  const [selectedType, setSelectedType] = useState<'maintenance' | 'build'>('maintenance')

  const maintenanceFeatures = [
    { name: 'Wijzigingen per maand', bronze: '1', silver: '5', gold: 'Onbeperkt' },
    { name: 'Support reactietijd', bronze: '48 uur', silver: '24 uur', gold: '24/7' },
    { name: 'Backup frequentie', bronze: 'Wekelijks', silver: 'Dagelijks', gold: 'Dagelijks + restore' },
    { name: 'Security updates', bronze: 'Basis', silver: 'Maandelijks', gold: 'Wekelijks + audits' },
    { name: 'SEO rapportage', bronze: 'Nee', silver: 'Basis', gold: 'Geavanceerd' },
    { name: 'Performance monitoring', bronze: 'Basis', silver: 'Uitgebreid', gold: 'Proactief' },
    { name: 'Content updates', bronze: 'Nee', silver: 'Ja', gold: 'Volledig beheer' },
    { name: 'Telefonische support', bronze: 'Nee', silver: 'Nee', gold: 'Ja' }
  ]

  const buildFeatures = [
    { name: 'Aantal pagina\'s', start: '5', professional: '15', ecommerce: 'Onbeperkt', custom: 'Onbeperkt' },
    { name: 'CMS', start: 'Nee', professional: 'Ja', ecommerce: 'Ja', custom: 'Ja' },
    { name: 'E-commerce', start: 'Nee', professional: 'Nee', ecommerce: 'Ja', custom: 'Ja' },
    { name: 'SEO optimalisatie', start: 'Basis', professional: 'Uitgebreid', ecommerce: 'Uitgebreid', custom: 'Volledig' },
    { name: 'API integraties', start: 'Nee', professional: 'Basis', ecommerce: 'Uitgebreid', custom: 'Onbeperkt' },
    { name: 'Custom design', start: 'Template', professional: 'Aangepast', ecommerce: 'Aangepast', custom: 'Volledig custom' },
    { name: 'Levertijd', start: '2 weken', professional: '3-4 weken', ecommerce: '4-6 weken', custom: '6-12 weken' },
    { name: 'Ondersteuning', start: '1 jaar', professional: '1 jaar', ecommerce: '1 jaar', custom: '6 maanden' }
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Pakket vergelijking
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Vergelijk alle pakketten en kies het beste voor uw behoeften.
          </p>
        </div>

        {/* Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setSelectedType('maintenance')}
              className={`px-6 py-3 rounded-md font-medium transition-all duration-200 ${
                selectedType === 'maintenance'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Onderhoudspakketten
            </button>
            <button
              onClick={() => setSelectedType('build')}
              className={`px-6 py-3 rounded-md font-medium transition-all duration-200 ${
                selectedType === 'build'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Bouwpakketten
            </button>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded-2xl shadow-lg overflow-hidden">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-900">
                  Feature
                </th>
                {selectedType === 'maintenance' ? (
                  <>
                    <th className="px-6 py-4 text-center text-sm font-medium text-gray-900">
                      Bronze<br />
                      <span className="text-xs text-gray-500">€29/maand</span>
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-medium text-gray-900">
                      Silver<br />
                      <span className="text-xs text-gray-500">€79/maand</span>
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-medium text-gray-900">
                      Gold<br />
                      <span className="text-xs text-gray-500">€199/maand</span>
                    </th>
                  </>
                ) : (
                  <>
                    <th className="px-6 py-4 text-center text-sm font-medium text-gray-900">
                      Start<br />
                      <span className="text-xs text-gray-500">€2.500</span>
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-medium text-gray-900">
                      Professional<br />
                      <span className="text-xs text-gray-500">€5.000</span>
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-medium text-gray-900">
                      E-commerce<br />
                      <span className="text-xs text-gray-500">€7.500</span>
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-medium text-gray-900">
                      Maatwerk<br />
                      <span className="text-xs text-gray-500">€10.000+</span>
                    </th>
                  </>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {(selectedType === 'maintenance' ? maintenanceFeatures : buildFeatures).map((feature, index) => (
                <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {feature.name}
                  </td>
                  {selectedType === 'maintenance' ? (
                    <>
                      <td className="px-6 py-4 text-center text-sm text-gray-700">
                        {feature.bronze}
                      </td>
                      <td className="px-6 py-4 text-center text-sm text-gray-700">
                        {feature.silver}
                      </td>
                      <td className="px-6 py-4 text-center text-sm text-gray-700">
                        {feature.gold}
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="px-6 py-4 text-center text-sm text-gray-700">
                        {feature.start}
                      </td>
                      <td className="px-6 py-4 text-center text-sm text-gray-700">
                        {feature.professional}
                      </td>
                      <td className="px-6 py-4 text-center text-sm text-gray-700">
                        {feature.ecommerce}
                      </td>
                      <td className="px-6 py-4 text-center text-sm text-gray-700">
                        {feature.custom}
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Nog vragen over de pakketten? Wij helpen u graag kiezen.
          </p>
          <a
            href="/contact"
            className="btn btn-primary text-lg px-8 py-4"
          >
            Vraag advies aan
          </a>
        </div>
      </div>
    </section>
  )
}

export default PackageComparison
