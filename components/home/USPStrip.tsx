import { Zap, Shield, DollarSign } from 'lucide-react'

const USPStrip = () => {
  const usps = [
    {
      icon: Zap,
      title: 'Snelle levering',
      description: 'Website live in 2-4 weken',
      color: 'text-yellow-500'
    },
    {
      icon: Shield,
      title: 'Volledig beheer',
      description: 'Wij regelen alles voor u',
      color: 'text-green-500'
    },
    {
      icon: DollarSign,
      title: 'Transparante prijzen',
      description: 'Geen verborgen kosten',
      color: 'text-blue-500'
    }
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {usps.map((usp, index) => (
            <div key={index} className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-lg mb-6 group-hover:shadow-xl transition-shadow duration-300">
                <usp.icon className={`h-8 w-8 ${usp.color}`} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {usp.title}
              </h3>
              <p className="text-gray-600">
                {usp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default USPStrip
