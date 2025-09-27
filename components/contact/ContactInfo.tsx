import { Phone, Mail, MapPin, Clock, MessageCircle, Calendar } from 'lucide-react'

const ContactInfo = () => {
  const contactMethods = [
    {
      icon: Phone,
      title: 'Bel ons',
      description: 'Voor spoedvragen of direct contact',
      value: '+31 6 12 34 56 78',
      action: 'tel:+31612345678',
      actionText: 'Bel nu'
    },
    {
      icon: Mail,
      title: 'E-mail ons',
      description: 'Voor uitgebreide vragen en offertes',
      value: 'info@falounweb.nl',
      action: 'mailto:info@falounweb.nl',
      actionText: 'Stuur e-mail'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      description: 'Snelle vragen via WhatsApp',
      value: '+31 6 12 34 56 78',
      action: 'https://wa.me/31612345678',
      actionText: 'WhatsApp'
    },
    {
      icon: Calendar,
      title: 'Plan gesprek',
      description: 'Plan een gratis adviesgesprek in',
      value: '30 minuten gratis',
      action: 'https://calendly.com/falounweb',
      actionText: 'Plan nu'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Contact Methods */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-gray-900">Direct contact</h3>
        {contactMethods.map((method, index) => (
          <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <method.icon className="h-6 w-6 text-primary-600" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-lg font-medium text-gray-900">{method.title}</h4>
              <p className="text-gray-600 text-sm mb-2">{method.description}</p>
              <p className="text-gray-900 font-medium mb-3">{method.value}</p>
              <a
                href={method.action}
                className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium text-sm"
              >
                {method.actionText}
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Office Hours */}
      <div className="bg-primary-50 rounded-lg p-6">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <Clock className="h-6 w-6 text-primary-600" />
            </div>
          </div>
          <div>
            <h4 className="text-lg font-medium text-gray-900 mb-2">Openingstijden</h4>
            <div className="space-y-1 text-gray-700">
              <div className="flex justify-between">
                <span>Maandag - Vrijdag:</span>
                <span className="font-medium">09:00 - 17:00</span>
              </div>
              <div className="flex justify-between">
                <span>Weekend:</span>
                <span className="font-medium">Op afspraak</span>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-3">
              Voor spoedgevallen zijn wij ook buiten kantoortijden bereikbaar.
            </p>
          </div>
        </div>
      </div>

      {/* Location */}
      <div className="bg-gray-50 rounded-lg p-6">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
              <MapPin className="h-6 w-6 text-gray-600" />
            </div>
          </div>
          <div>
            <h4 className="text-lg font-medium text-gray-900 mb-2">Locatie</h4>
            <p className="text-gray-700">
              Wij werken voornamelijk remote, maar zijn beschikbaar voor 
              persoonlijke afspraken in de regio Nederland.
            </p>
          </div>
        </div>
      </div>

      {/* Response Time */}
      <div className="bg-green-50 rounded-lg p-6">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <MessageCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div>
            <h4 className="text-lg font-medium text-gray-900 mb-2">Snelle reactie</h4>
            <p className="text-gray-700">
              Wij reageren binnen 24 uur op alle aanvragen. Voor spoedgevallen 
              zijn wij direct bereikbaar via telefoon of WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactInfo
