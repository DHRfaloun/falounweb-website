import { Heart, Shield, Clock, Award } from 'lucide-react'

const ValuesSection = () => {
  const values = [
    {
      icon: Heart,
      title: 'Passie voor kwaliteit',
      description: 'Wij leveren alleen werk waar we trots op zijn. Elke website wordt met zorg en aandacht voor detail gebouwd.',
      color: 'text-red-500'
    },
    {
      icon: Shield,
      title: 'Betrouwbaarheid',
      description: 'U kunt op ons rekenen. Wij leveren op tijd, binnen budget en communiceren helder over voortgang en uitdagingen.',
      color: 'text-blue-500'
    },
    {
      icon: Clock,
      title: 'Snelheid',
      description: 'Wij begrijpen dat tijd geld is. Daarom werken we efficiënt en leveren we snelle resultaten zonder kwaliteit in te leveren.',
      color: 'text-green-500'
    },
    {
      icon: Award,
      title: 'Innovatie',
      description: 'We blijven op de hoogte van de nieuwste technologieën en trends om u de beste oplossing te kunnen bieden.',
      color: 'text-purple-500'
    }
  ]

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Onze waarden
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Deze kernwaarden vormen de basis van alles wat wij doen en hoe wij met onze klanten omgaan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-lg mb-6">
                <value.icon className={`h-8 w-8 ${value.color}`} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {value.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ValuesSection
