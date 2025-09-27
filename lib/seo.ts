import { Metadata } from 'next'

export const defaultMetadata: Metadata = {
  metadataBase: new URL('https://falounweb.nl'),
  title: {
    default: 'Falounweb — Websites bouwen & onderhouden | Professioneel webdesign NL',
    template: '%s | Falounweb'
  },
  description: 'Falounweb bouwt snelle, gebruiksvriendelijke websites en verzorgt professioneel onderhoud. Vraag een vrijblijvende offerte aan.',
  keywords: ['website bouwen', 'webdesign', 'website onderhoud', 'webshop', 'SEO', 'hosting', 'Nederland'],
  authors: [{ name: 'Falounweb' }],
  creator: 'Falounweb',
  publisher: 'Falounweb',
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
  verification: {
    google: 'your-google-verification-code',
  },
}

export function generateMetadata({
  title,
  description,
  keywords,
  canonical,
  openGraph,
  twitter,
}: {
  title?: string
  description?: string
  keywords?: string[]
  canonical?: string
  openGraph?: {
    title?: string
    description?: string
    url?: string
    images?: Array<{
      url: string
      width?: number
      height?: number
      alt?: string
    }>
  }
  twitter?: {
    title?: string
    description?: string
    images?: string[]
  }
}): Metadata {
  return {
    ...defaultMetadata,
    title: title ? `${title} | Falounweb` : defaultMetadata.title,
    description: description || defaultMetadata.description,
    keywords: keywords || defaultMetadata.keywords,
    alternates: {
      canonical: canonical || undefined,
    },
    openGraph: {
      ...defaultMetadata.openGraph,
      title: openGraph?.title || title || defaultMetadata.openGraph?.title,
      description: openGraph?.description || description || defaultMetadata.openGraph?.description,
      url: openGraph?.url,
      images: openGraph?.images || defaultMetadata.openGraph?.images,
    },
    twitter: {
      ...defaultMetadata.twitter,
      title: twitter?.title || title || defaultMetadata.twitter?.title,
      description: twitter?.description || description || defaultMetadata.twitter?.description,
      images: twitter?.images || defaultMetadata.twitter?.images,
    },
  }
}

// Structured Data
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Falounweb",
  "description": "Professionele websites die werken. Onderhoud dat rust geeft. Wij bouwen en onderhouden snelle, toegankelijke websites voor MKB en ondernemers in Nederland.",
  "url": "https://falounweb.nl",
  "logo": "https://falounweb.nl/logo.png",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+31-6-12345678",
    "contactType": "customer service",
    "email": "info@falounweb.nl",
    "availableLanguage": "Dutch"
  },
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "NL",
    "addressRegion": "Nederland"
  },
  "sameAs": [
    "https://www.facebook.com/falounweb",
    "https://www.twitter.com/falounweb",
    "https://www.linkedin.com/company/falounweb"
  ],
  "foundingDate": "2020",
  "numberOfEmployees": "2-10",
  "serviceArea": {
    "@type": "Country",
    "name": "Netherlands"
  }
}

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Falounweb",
  "url": "https://falounweb.nl",
  "description": "Professionele websites die werken. Onderhoud dat rust geeft.",
  "publisher": {
    "@type": "Organization",
    "name": "Falounweb",
    "url": "https://falounweb.nl"
  },
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://falounweb.nl/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
}

export const servicesSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Website Ontwikkeling",
    "description": "Professionele, responsive websites die converteren",
    "provider": {
      "@type": "Organization",
      "name": "Falounweb"
    },
    "areaServed": {
      "@type": "Country",
      "name": "Netherlands"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Website Pakketten",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Start Pakket",
            "description": "Perfect voor kleine bedrijven en freelancers"
          },
          "price": "2500",
          "priceCurrency": "EUR"
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Professional Pakket",
            "description": "Ideal voor groeiende bedrijven"
          },
          "price": "5000",
          "priceCurrency": "EUR"
        }
      ]
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "E-commerce Ontwikkeling",
    "description": "Complete webshop oplossingen voor uw bedrijf",
    "provider": {
      "@type": "Organization",
      "name": "Falounweb"
    },
    "areaServed": {
      "@type": "Country",
      "name": "Netherlands"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Website Onderhoud",
    "description": "24/7 ondersteuning en regelmatige updates",
    "provider": {
      "@type": "Organization",
      "name": "Falounweb"
    },
    "areaServed": {
      "@type": "Country",
      "name": "Netherlands"
    }
  }
]

export const breadcrumbSchema = (items: Array<{ name: string; url: string }>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": `https://falounweb.nl${item.url}`
  }))
})

export const faqSchema = (faqs: Array<{ question: string; answer: string }>) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
})
