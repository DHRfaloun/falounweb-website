import { Star, Quote } from 'lucide-react'

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Maria van der Berg',
      role: 'Eigenaar Bakkerij Van Dijk',
      company: 'Bakkerij Van Dijk',
      content: 'Falounweb heeft onze website volledig getransformeerd. Sinds de nieuwe site hebben we 150% meer online bestellingen en zijn we veel professioneler geworden.',
      rating: 5,
      avatar: '/api/placeholder/64/64'
    },
    {
      name: 'Jan de Vries',
      role: 'Advocaat',
      company: 'Advocatenkantoor De Vries',
      content: 'De professionaliteit en snelheid waarmee Falounweb werkt is indrukwekkend. Onze nieuwe website straalt vertrouwen uit en trekt meer klanten aan.',
      rating: 5,
      avatar: '/api/placeholder/64/64'
    },
    {
      name: 'Lisa Meijer',
      role: 'Eigenaar',
      company: 'Mode & Meer',
      content: 'Onze webshop draait perfect! De gebruiksvriendelijkheid is enorm verbeterd en onze omzet is met 250% gestegen. Fantastisch werk!',
      rating: 5,
      avatar: '/api/placeholder/64/64'
    }
  ]

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Wat onze klanten zeggen
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meer dan 100 tevreden klanten vertrouwen op Falounweb voor hun digitale aanwezigheid.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card p-8 relative">
              <Quote className="h-8 w-8 text-primary-200 absolute top-6 right-6" />
              
              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white font-semibold mr-4">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                  <div className="text-sm text-primary-600">{testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-gray-200">
          <div className="text-center">
            <div className="text-3xl lg:text-4xl font-bold text-primary-600 mb-2">100+</div>
            <div className="text-gray-600">Websites gebouwd</div>
          </div>
          <div className="text-center">
            <div className="text-3xl lg:text-4xl font-bold text-primary-600 mb-2">99.9%</div>
            <div className="text-gray-600">Uptime garantie</div>
          </div>
          <div className="text-center">
            <div className="text-3xl lg:text-4xl font-bold text-primary-600 mb-2">24/7</div>
            <div className="text-gray-600">Support beschikbaar</div>
          </div>
          <div className="text-center">
            <div className="text-3xl lg:text-4xl font-bold text-primary-600 mb-2">5.0</div>
            <div className="text-gray-600">Gemiddelde beoordeling</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
