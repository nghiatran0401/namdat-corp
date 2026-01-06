export interface Organization {
  '@type': 'Organization'
  name: string
  legalName: string
  url: string
  logo: string
  description: string
  foundingDate: string
  address: {
    '@type': 'PostalAddress'
    streetAddress: string
    addressLocality: string
    addressRegion: string
    addressCountry: string
  }
  contactPoint: {
    '@type': 'ContactPoint'
    telephone: string
    contactType: string
    email: string
    areaServed: string
    availableLanguage: string[]
  }
  sameAs: string[]
  aggregateRating?: {
    '@type': 'AggregateRating'
    ratingValue: string
    reviewCount: string
  }
}

export interface Product {
  '@type': 'Product'
  name: string
  description: string
  image: string[]
  brand: {
    '@type': 'Brand'
    name: string
  }
  manufacturer: {
    '@type': 'Organization'
    name: string
  }
  sku?: string
  category: string
  offers: {
    '@type': 'Offer'
    availability: string
    priceCurrency: string
    price?: string
    priceValidUntil?: string
    url: string
  }
  aggregateRating?: {
    '@type': 'AggregateRating'
    ratingValue: string
    reviewCount: string
  }
}

export interface BreadcrumbList {
  '@type': 'BreadcrumbList'
  itemListElement: Array<{
    '@type': 'ListItem'
    position: number
    name: string
    item: string
  }>
}

export interface Article {
  '@type': 'NewsArticle' | 'Article'
  headline: string
  description: string
  image: string[]
  datePublished: string
  dateModified: string
  author: {
    '@type': 'Organization' | 'Person'
    name: string
  }
  publisher: {
    '@type': 'Organization'
    name: string
    logo: {
      '@type': 'ImageObject'
      url: string
    }
  }
  mainEntityOfPage: {
    '@type': 'WebPage'
    '@id': string
  }
}

