import { Target, Users, Zap } from 'lucide-react'

const MissionSection = () => {
  const missions = [
    {
      icon: Target,
      title: 'Onze missie',
      description: 'Wij maken digitale aanwezigheid toegankelijk voor elk bedrijf. Van kleine ondernemers tot gevestigde organisaties - iedereen verdient een professionele website die werkt.'
    },
    {
      icon: Users,
      title: 'Onze visie',
      description: 'Een Nederland waar elk bedrijf een sterke online aanwezigheid heeft. Wij streven naar een digitale wereld waar technologie mensen helpt, niet hindert.'
    },
    {
      icon: Zap,
      title: 'Onze aanpak',
      description: 'Eenvoud, transparantie en kwaliteit staan centraal. Wij geloven in duidelijke communicatie, eerlijke prijzen en resultaten die er toe doen.'
    }
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Waarom Falounweb?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Wij combineren technische expertise met een persoonlijke aanpak om het beste resultaat voor uw bedrijf te bereiken.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {missions.map((mission, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-2xl mb-6">
                <mission.icon className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {mission.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {mission.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default MissionSection
