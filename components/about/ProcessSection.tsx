import { Search, PenTool, Code, Rocket, Wrench } from 'lucide-react'

const ProcessSection = () => {
  const steps = [
    {
      number: '01',
      title: 'Onderzoek & Analyse',
      description: 'We beginnen met een uitgebreid gesprek over uw doelen, doelgroep en concurrentie. Dit vormt de basis voor een succesvolle website.',
      icon: Search
    },
    {
      number: '02',
      title: 'Design & Prototyping',
      description: 'Op basis van uw wensen maken we wireframes en designs. U krijgt inzicht in de structuur en het uiterlijk van uw website.',
      icon: PenTool
    },
    {
      number: '03',
      title: 'Development',
      description: 'Onze developers bouwen uw website met de nieuwste technologieën. Focus op snelheid, beveiliging en gebruiksvriendelijkheid.',
      icon: Code
    },
    {
      number: '04',
      title: 'Testing & Launch',
      description: 'Uitgebreide tests op verschillende apparaten en browsers. Daarna lanceren we uw website en zorgen we voor een soepele overgang.',
      icon: Rocket
    },
    {
      number: '05',
      title: 'Onderhoud & Support',
      description: 'Na de lancering blijven we beschikbaar voor updates, onderhoud en ondersteuning. Uw website blijft altijd up-to-date.',
      icon: Wrench
    }
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Ons werkproces
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Van idee tot lancering: wij begeleiden u door elk stap van het proces met transparante communicatie en professionele uitvoering.
          </p>
        </div>

        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <div className="relative">
                  <div className="w-20 h-20 bg-primary-100 rounded-2xl flex items-center justify-center">
                    <step.icon className="h-10 w-10 text-primary-600" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {step.number}
                  </div>
                </div>
              </div>
              
              <div className="flex-1 text-center lg:text-left">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProcessSection
