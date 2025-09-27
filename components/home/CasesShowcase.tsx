import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, TrendingUp, Clock, Users } from 'lucide-react'

const CasesShowcase = () => {
  const cases = [
    {
      title: 'Bakkerij Van Dijk',
      category: 'Lokale ondernemer',
      description: 'Moderne website voor traditionele bakkerij met online bestelsysteem',
      image: '/api/placeholder/600/400',
      results: {
        conversions: '+150%',
        speed: '2.1s',
        growth: '+85%'
      },
      href: '/portfolio/bakkerij-van-dijk'
    },
    {
      title: 'Advocatenkantoor De Vries',
      category: 'Professionele dienstverlening',
      description: 'Vertrouwenswekkende website met client portal en case management',
      image: '/api/placeholder/600/400',
      results: {
        conversions: '+200%',
        speed: '1.8s',
        growth: '+120%'
      },
      href: '/portfolio/advocatenkantoor-de-vries'
    },
    {
      title: 'Mode & Meer Webshop',
      category: 'E-commerce',
      description: 'Complete webshop met geavanceerde zoekfilters en betalingsintegratie',
      image: '/api/placeholder/600/400',
      results: {
        conversions: '+300%',
        speed: '2.3s',
        growth: '+250%'
      },
      href: '/portfolio/mode-meer-webshop'
    }
  ]

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Bewezen resultaten
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ontdek hoe wij onze klanten hebben geholpen om hun online aanwezigheid te verbeteren en meer klanten te bereiken.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {cases.map((caseItem, index) => (
            <div key={index} className="card overflow-hidden group">
              <div className="relative h-48 bg-gradient-to-br from-primary-500 to-primary-600">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute bottom-4 left-4">
                  <span className="inline-block bg-white/90 text-gray-900 px-3 py-1 rounded-full text-sm font-medium">
                    {caseItem.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {caseItem.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {caseItem.description}
                </p>

                {/* Results */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center">
                    <div className="flex items-center justify-center w-8 h-8 bg-green-100 rounded-lg mb-2 mx-auto">
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    </div>
                    <div className="text-lg font-semibold text-gray-900">{caseItem.results.conversions}</div>
                    <div className="text-xs text-gray-500">Conversies</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-lg mb-2 mx-auto">
                      <Clock className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="text-lg font-semibold text-gray-900">{caseItem.results.speed}</div>
                    <div className="text-xs text-gray-500">Laadtijd</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center w-8 h-8 bg-purple-100 rounded-lg mb-2 mx-auto">
                      <Users className="h-4 w-4 text-purple-600" />
                    </div>
                    <div className="text-lg font-semibold text-gray-900">{caseItem.results.growth}</div>
                    <div className="text-xs text-gray-500">Groei</div>
                  </div>
                </div>

                <Link
                  href={caseItem.href}
                  className="btn btn-secondary w-full justify-center group-hover:bg-primary-600 group-hover:text-white transition-all duration-200"
                >
                  Bekijk case
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/portfolio"
            className="btn btn-primary text-lg px-8 py-4"
          >
            Bekijk alle cases
          </Link>
        </div>
      </div>
    </section>
  )
}

export default CasesShowcase
