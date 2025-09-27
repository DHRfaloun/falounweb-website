const LogosStrip = () => {
  const logos = [
    { name: 'Client 1', logo: '/api/placeholder/150/60' },
    { name: 'Client 2', logo: '/api/placeholder/150/60' },
    { name: 'Client 3', logo: '/api/placeholder/150/60' },
    { name: 'Client 4', logo: '/api/placeholder/150/60' },
    { name: 'Client 5', logo: '/api/placeholder/150/60' },
    { name: 'Client 6', logo: '/api/placeholder/150/60' }
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-semibold text-gray-600 mb-2">
            Vertrouwd door meer dan 100 bedrijven
          </h2>
          <p className="text-gray-500">
            Van startups tot gevestigde bedrijven
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100"
            >
              <div className="h-12 w-32 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-sm">
                {logo.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LogosStrip
