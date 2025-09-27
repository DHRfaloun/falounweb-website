import { Check, Star } from 'lucide-react'

const PackagesHero = () => {
  return (
    <section className="pt-32 pb-16 bg-gradient-to-br from-secondary-900 to-secondary-800">
      <div className="container-custom">
        <div className="text-center text-white">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Transparante prijzen
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Geen verborgen kosten, geen verrassingen. Kies het pakket dat perfect bij uw bedrijf en budget past.
          </p>
          
          {/* Key Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
            <div className="flex items-center justify-center space-x-3">
              <Check className="h-6 w-6 text-green-400" />
              <span className="text-gray-300">Geen opstartkosten</span>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <Check className="h-6 w-6 text-green-400" />
              <span className="text-gray-300">30 dagen garantie</span>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <Check className="h-6 w-6 text-green-400" />
              <span className="text-gray-300">Flexibel opzegbaar</span>
            </div>
          </div>

          {/* Popular Badge */}
          <div className="inline-flex items-center bg-primary-600 text-white px-6 py-3 rounded-full text-lg font-medium">
            <Star className="h-5 w-5 mr-2" />
            Silver pakket is het meest populair
          </div>
        </div>
      </div>
    </section>
  )
}

export default PackagesHero
