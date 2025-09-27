import { Mail, Phone, MessageCircle } from 'lucide-react'

const ContactHero = () => {
  return (
    <section className="pt-32 pb-16 bg-gradient-to-br from-secondary-900 to-secondary-800">
      <div className="container-custom">
        <div className="text-center text-white">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Laten we samenwerken
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Vraag een vrijblijvende offerte aan voor uw website of webshop. 
            Wij nemen binnen 24 uur contact met u op.
          </p>
          
          {/* Quick Contact Options */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+31612345678"
              className="inline-flex items-center justify-center px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
            >
              <Phone className="h-5 w-5 mr-2" />
              Bel nu: +31 6 12 34 56 78
            </a>
            <a
              href="mailto:info@falounweb.nl"
              className="inline-flex items-center justify-center px-6 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors duration-200"
            >
              <Mail className="h-5 w-5 mr-2" />
              info@falounweb.nl
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactHero
