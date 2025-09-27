import Link from 'next/link'
import { ArrowRight, Globe, ShoppingCart, Wrench, Server, Search } from 'lucide-react'

const ServicesPreview = () => {
  const services = [
    {
      icon: Globe,
      title: 'Websites bouwen',
      description: 'Professionele, responsive websites die converteren',
      href: '/diensten/websites',
      color: 'bg-blue-500'
    },
    {
      icon: ShoppingCart,
      title: 'Webshops',
      description: 'Complete e-commerce oplossingen voor uw bedrijf',
      href: '/diensten/webshops',
      color: 'bg-green-500'
    },
    {
      icon: Wrench,
      title: 'Onderhoud & Support',
      description: '24/7 ondersteuning en regelmatige updates',
      href: '/diensten/onderhoud',
      color: 'bg-orange-500'
    },
    {
      icon: Server,
      title: 'Hosting & Backups',
      description: 'Snelle, veilige hosting met automatische backups',
      href: '/diensten/hosting',
      color: 'bg-purple-500'
    },
    {
      icon: Search,
      title: 'SEO & Performance',
      description: 'Betere vindbaarheid en snellere laadtijden',
      href: '/diensten/seo',
      color: 'bg-red-500'
    }
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Onze diensten
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Van ontwerp tot onderhoud: wij zorgen voor een complete digitale aanwezigheid die uw bedrijf vooruit helpt.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="card p-8 group hover:-translate-y-2 transition-all duration-300">
              <div className={`inline-flex items-center justify-center w-14 h-14 ${service.color} rounded-xl mb-6`}>
                <service.icon className="h-7 w-7 text-white" />
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {service.title}
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <Link
                href={service.href}
                className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium group-hover:translate-x-1 transition-transform duration-200"
              >
                Meer informatie
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/diensten"
            className="btn btn-primary text-lg px-8 py-4"
          >
            Bekijk alle diensten
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ServicesPreview
