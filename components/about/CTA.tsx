import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'

const CTA = () => {
  return (
    <section className="section-padding bg-primary-600">
      <div className="container-custom">
        <div className="text-center text-white">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Klaar om samen te werken?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
            Laten we een gesprek plannen en ontdekken hoe wij uw digitale doelen kunnen helpen realiseren.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="btn bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-4 inline-flex items-center justify-center"
            >
              Plan een gesprek
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <a
              href="tel:+31612345678"
              className="btn bg-primary-700 text-white hover:bg-primary-800 text-lg px-8 py-4 inline-flex items-center justify-center"
            >
              <Phone className="mr-2 h-5 w-5" />
              Bel direct
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTA
