import Script from 'next/script'
import { organizationSchema, websiteSchema, servicesSchema } from '@/lib/seo'

interface StructuredDataProps {
  type: 'organization' | 'website' | 'services' | 'custom'
  data?: any
}

const StructuredData = ({ type, data }: StructuredDataProps) => {
  const getSchema = () => {
    switch (type) {
      case 'organization':
        return organizationSchema
      case 'website':
        return websiteSchema
      case 'services':
        return servicesSchema
      case 'custom':
        return data
      default:
        return organizationSchema
    }
  }

  const schema = getSchema()

  return (
    <Script
      id={`structured-data-${type}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  )
}

export default StructuredData
