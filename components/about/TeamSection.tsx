import { Linkedin, Twitter, Mail } from 'lucide-react'

const TeamSection = () => {
  const team = [
    {
      name: 'Mohammed Faloun',
      role: 'Founder & Lead Developer',
      description: 'Full-stack developer met 8+ jaar ervaring in web development. Gespecialiseerd in React, Next.js en moderne webtechnologieën.',
      image: '/api/placeholder/300/300',
      social: {
        linkedin: 'https://linkedin.com/in/mohammedfaloun',
        twitter: 'https://twitter.com/mohammedfaloun',
        email: 'mohammed@falounweb.nl'
      }
    },
    {
      name: 'Sarah de Vries',
      role: 'UX/UI Designer',
      description: 'Creative designer met een oog voor detail en gebruikerservaring. Gespecialiseerd in conversie-gerichte designs en accessibility.',
      image: '/api/placeholder/300/300',
      social: {
        linkedin: 'https://linkedin.com/in/sarahdevries',
        twitter: 'https://twitter.com/sarahdevries',
        email: 'sarah@falounweb.nl'
      }
    }
  ]

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Ons team
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ontmoet de mensen achter Falounweb. Wij zijn gepassioneerd over technologie en helpen graag uw digitale dromen waar te maken.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {team.map((member, index) => (
            <div key={index} className="card p-8 text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-2xl font-bold">
                {member.name.split(' ').map(n => n[0]).join('')}
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {member.name}
              </h3>
              
              <p className="text-primary-600 font-medium mb-4">
                {member.role}
              </p>
              
              <p className="text-gray-600 leading-relaxed mb-6">
                {member.description}
              </p>

              <div className="flex justify-center space-x-4">
                <a
                  href={member.social.linkedin}
                  className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-primary-100 transition-colors duration-200"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5 text-gray-600" />
                </a>
                <a
                  href={member.social.twitter}
                  className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-primary-100 transition-colors duration-200"
                  aria-label="Twitter"
                >
                  <Twitter className="h-5 w-5 text-gray-600" />
                </a>
                <a
                  href={`mailto:${member.social.email}`}
                  className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-primary-100 transition-colors duration-200"
                  aria-label="Email"
                >
                  <Mail className="h-5 w-5 text-gray-600" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TeamSection
