import type { Product, Organization, BreadcrumbList, Article } from '@/types/structured-data'

interface StructuredDataProps {
  type: 'organization' | 'product' | 'breadcrumb' | 'article'
  data: Organization | Product | BreadcrumbList | Article
}

export function StructuredData({ type, data }: StructuredDataProps) {
  const schemaType = 
    type === 'organization' ? 'Organization' : 
    type === 'product' ? 'Product' : 
    type === 'article' ? 'NewsArticle' : 
    'BreadcrumbList';
  
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        '@context': 'https://schema.org',
        ...data,
        '@type': schemaType,
      }),
      }}
    />
  )
}

// Organization Schema
export const organizationSchema: Organization = {
  '@type': 'Organization',
  name: 'Nam Đạt Rubber',
  legalName: 'NAM DAT TRADING SERVICE PRODUCTION COMPANY LIMITED',
  url: 'https://namdatrubber.com',
  logo: 'https://namdatrubber.com/logo.png',
  description:
    'Leading Vietnamese manufacturer and exporter of premium natural rubber products. TCVN 3769:2016 certified. 15,000 tons annual capacity.',
  foundingDate: '2011',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '1/27 Huynh Lan Khanh, Ward 2',
    addressLocality: 'Tan Binh District',
    addressRegion: 'Ho Chi Minh City',
    addressCountry: 'VN',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+84-28-8889-9979',
    contactType: 'Sales',
    email: 'contact@namdatrubber.com',
    areaServed: 'Worldwide',
    availableLanguage: ['en', 'vi'],
  },
  sameAs: [
    'https://facebook.com/namdatrubber',
    'https://linkedin.com/company/namdatrubber',
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    reviewCount: '150',
  },
}

