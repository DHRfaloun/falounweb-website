import Link from 'next/link'
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    diensten: [
      { name: 'Websites bouwen', href: '/diensten/websites' },
      { name: 'Webshops', href: '/diensten/webshops' },
      { name: 'Onderhoud & Support', href: '/diensten/onderhoud' },
      { name: 'Hosting & Backups', href: '/diensten/hosting' },
      { name: 'SEO & Performance', href: '/diensten/seo' },
    ],
    bedrijf: [
      { name: 'Over ons', href: '/over-ons' },
      { name: 'Portfolio', href: '/portfolio' },
      { name: 'Pakketten & Prijzen', href: '/pakketten' },
      { name: 'Blog', href: '/blog' },
      { name: 'Contact', href: '/contact' },
    ],
    juridisch: [
      { name: 'Privacybeleid', href: '/privacybeleid' },
      { name: 'Algemene Voorwaarden', href: '/algemene-voorwaarden' },
      { name: 'Cookiebeleid', href: '/cookiebeleid' },
      { name: 'Sitemap', href: '/sitemap.xml' },
    ],
  }

  return (
    <footer className="bg-secondary-900 text-white">
      {/* Main Footer Content */}
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <span className="text-xl font-bold">Falounweb</span>
            </Link>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Professionele websites die werken. Onderhoud dat rust geeft. 
              Wij bouwen en onderhouden snelle, toegankelijke websites voor MKB en ondernemers in Nederland.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300">
                <Phone className="h-5 w-5 text-primary-400" />
                <a href="tel:+31612345678" className="hover:text-primary-400 transition-colors">
                  +31 6 12 34 56 78
                </a>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Mail className="h-5 w-5 text-primary-400" />
                <a href="mailto:info@falounweb.nl" className="hover:text-primary-400 transition-colors">
                  info@falounweb.nl
                </a>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <MapPin className="h-5 w-5 text-primary-400" />
                <span>Nederland</span>
              </div>
            </div>
          </div>

          {/* Diensten */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Diensten</h3>
            <ul className="space-y-3">
              {footerLinks.diensten.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-primary-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Bedrijf */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Bedrijf</h3>
            <ul className="space-y-3">
              {footerLinks.bedrijf.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-primary-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Nieuwsbrief & Social */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Blijf op de hoogte</h3>
            <p className="text-gray-300 mb-4">
              Ontvang tips over webdesign, SEO en digitale marketing.
            </p>
            <form className="space-y-3 mb-6">
              <input
                type="email"
                placeholder="Uw e-mailadres"
                className="w-full px-4 py-3 bg-secondary-800 border border-secondary-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="btn btn-primary w-full justify-center"
              >
                Inschrijven
              </button>
            </form>
            
            {/* Social Media */}
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-secondary-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-secondary-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors duration-200"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-secondary-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-secondary-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-secondary-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-wrap justify-center md:justify-start space-x-6">
              {footerLinks.juridisch.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 hover:text-primary-400 transition-colors duration-200 text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <p className="text-gray-400 text-sm text-center md:text-right">
              © {currentYear} Falounweb. Alle rechten voorbehouden.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
