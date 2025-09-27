import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CookieConsent from '@/components/CookieConsent'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Falounweb — Websites bouwen & onderhouden | Professioneel webdesign NL',
    template: '%s | Falounweb'
  },
  description: 'Falounweb bouwt snelle, gebruiksvriendelijke websites en verzorgt professioneel onderhoud. Vraag een vrijblijvende offerte aan.',
  keywords: ['website bouwen', 'webdesign', 'website onderhoud', 'webshop', 'SEO', 'hosting', 'Nederland'],
  authors: [{ name: 'Falounweb' }],
  creator: 'Falounweb',
  publisher: 'Falounweb',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://falounweb.nl'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'nl_NL',
    url: 'https://falounweb.nl',
    siteName: 'Falounweb',
    title: 'Falounweb — Websites bouwen & onderhouden | Professioneel webdesign NL',
    description: 'Falounweb bouwt snelle, gebruiksvriendelijke websites en verzorgt professioneel onderhoud. Vraag een vrijblijvende offerte aan.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Falounweb - Professionele websites',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Falounweb — Websites bouwen & onderhouden | Professioneel webdesign NL',
    description: 'Falounweb bouwt snelle, gebruiksvriendelijke websites en verzorgt professioneel onderhoud. Vraag een vrijblijvende offerte aan.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#0f172a" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="antialiased">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  )
}
