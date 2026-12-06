import { SITE } from '../data/site';
import type { Project } from '../data/projects';
import { absUrl } from './url';

const ORG_ID = `${SITE.url}/#organization`;

export function organizationSchema(logoUrl: string, imageUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': ['HomeAndConstructionBusiness', 'RealEstateAgent'],
    '@id': ORG_ID,
    name: SITE.name,
    alternateName: ['Madhav Group', 'Madhav Developers', 'માધવ બિલ્ડર્સ'],
    description: SITE.description,
    url: absUrl('/'),
    logo: logoUrl,
    image: imageUrl,
    telephone: SITE.phone,
    email: SITE.email,
    priceRange: '₹₹₹',
    currenciesAccepted: 'INR',
    knowsLanguage: ['en', 'gu', 'hi'],
    slogan: SITE.tagline,
    founder: { '@type': 'Person', name: SITE.founder },
    employee: SITE.team.map((t) => ({ '@type': 'Person', name: t.name, jobTitle: t.role })),
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    ...(SITE.geo ? { geo: { '@type': 'GeoCoordinates', ...SITE.geo } } : {}),
    hasMap: SITE.mapUrl,
    openingHours: SITE.hours,
    areaServed: SITE.areasServed.map((name) => ({ '@type': 'City', name })),
    contactPoint: [
      { '@type': 'ContactPoint', telephone: SITE.phone, contactType: 'sales', areaServed: 'IN', availableLanguage: ['English', 'Gujarati', 'Hindi'] },
      { '@type': 'ContactPoint', telephone: SITE.phone2, contactType: 'customer service', areaServed: 'IN', availableLanguage: ['English', 'Gujarati', 'Hindi'] },
    ],
    sameAs: Object.values(SITE.social),
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: absUrl('/'),
    name: SITE.name,
    inLanguage: 'en-IN',
    publisher: { '@id': ORG_ID },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: absUrl(it.path) })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function projectSchema(p: Project, images: string[]) {
  const path = `/projects/${p.slug}/`;
  return {
    '@context': 'https://schema.org',
    '@type': p.schemaType,
    '@id': `${absUrl(path)}#project`,
    name: p.name,
    alternateName: p.tagline,
    description: p.seoDescription,
    url: absUrl(path),
    image: images,
    address: {
      '@type': 'PostalAddress',
      streetAddress: p.address,
      addressLocality: p.city,
      addressRegion: 'Gujarat',
      postalCode: p.postalCode,
      addressCountry: 'IN',
    },
    hasMap: p.mapUrl,
    amenityFeature: p.amenities.map((a) => ({ '@type': 'LocationFeatureSpecification', name: a.label, value: true })),
    containedInPlace: { '@type': 'City', name: p.city },
    ...(p.rera ? { identifier: { '@type': 'PropertyValue', propertyID: 'GujRERA', value: p.rera } } : {}),
    tourBookingPage: absUrl('/contact/'),
    publicAccess: false,
    keywords: p.keywords.join(', '),
    ...(p.schemaType === 'ShoppingCenter' ? { parentOrganization: { '@id': ORG_ID } } : { provider: { '@id': ORG_ID } }),
  };
}

export function itemListSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: absUrl(it.path) })),
  };
}
