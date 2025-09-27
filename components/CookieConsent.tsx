'use client'

import { useState, useEffect } from 'react'
import { X, Cookie } from 'lucide-react'

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) {
      setIsVisible(true)
    }
  }, [])

  const acceptCookies = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    setIsVisible(false)
    // Initialize analytics here
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: 'granted',
        ad_storage: 'granted'
      })
    }
  }

  const rejectCookies = () => {
    localStorage.setItem('cookie-consent', 'rejected')
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-white border-t border-gray-200 shadow-lg">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between space-y-4 lg:space-y-0">
          <div className="flex items-start space-x-3">
            <Cookie className="h-6 w-6 text-primary-600 mt-1 flex-shrink-0" />
            <div className="text-sm">
              <p className="text-gray-900 font-medium mb-1">
                Wij gebruiken cookies
              </p>
              <p className="text-gray-600">
                We gebruiken cookies om de website te verbeteren, analytics te verzamelen en gepersonaliseerde content te tonen. 
                Door verder te gaan, gaat u akkoord met ons{' '}
                <a href="/cookiebeleid" className="text-primary-600 hover:underline">
                  cookiebeleid
                </a>.
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 w-full lg:w-auto">
            <button
              onClick={rejectCookies}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors duration-200"
            >
              Alleen noodzakelijk
            </button>
            <button
              onClick={acceptCookies}
              className="btn btn-primary text-sm px-6 py-2"
            >
              Alle cookies accepteren
            </button>
            <button
              onClick={rejectCookies}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
              aria-label="Sluiten"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CookieConsent
