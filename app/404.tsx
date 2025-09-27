import Link from 'next/link'
import { Home, ArrowLeft, Search } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-primary-600 mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Pagina niet gevonden
          </h2>
          <p className="text-gray-600 mb-8">
            De pagina die u zoekt bestaat niet of is verplaatst. 
            Laten we u helpen de juiste pagina te vinden.
          </p>
        </div>

        <div className="space-y-4">
          <Link
            href="/"
            className="btn btn-primary w-full justify-center"
          >
            <Home className="mr-2 h-5 w-5" />
            Terug naar home
          </Link>
          
          <Link
            href="/portfolio"
            className="btn btn-secondary w-full justify-center"
          >
            <Search className="mr-2 h-5 w-5" />
            Bekijk portfolio
          </Link>
        </div>

        <div className="mt-12 text-sm text-gray-500">
          <p>Of neem contact met ons op:</p>
          <div className="mt-2 space-x-4">
            <a href="mailto:info@falounweb.nl" className="text-primary-600 hover:underline">
              info@falounweb.nl
            </a>
            <a href="tel:+31612345678" className="text-primary-600 hover:underline">
              +31 6 12 34 56 78
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
