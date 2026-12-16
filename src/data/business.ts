const siteUrl = (import.meta.env.SITE || 'https://samanarealestatehub.com').replace(/\/$/, '');

/**
 * Global business / entity data used across the site and JSON-LD.
 * Keep NAP (name, address, phone) identical everywhere for local SEO.
 */
export const business = {
  name: 'Samana Real Estate Hub',
  legalName: 'Samana Real Estate Hub',
  tagline: 'Your gateway to real estate in Samana, Dominican Republic.',
  description:
    'Independent local directory of real estate agencies, agents, developers, property managers and property services across Samana province, Dominican Republic. Explore local business profiles in Las Terrenas, Santa Barbara de Samana, Sanchez, El Valle, Las Galeras, El Limon and Arroyo Barril.',
  shortDescription:
    'Find trusted real estate agencies, agents and property services across Samana province.',
  founded: 2024,
  contentUpdated: '2026-12-16',
  address: {
    street: '',
    suburb: 'Santa Barbara de Samana',
    city: 'Santa Barbara de Samana',
    province: 'Samana',
    region: 'DO-20',
    postalCode: '32000',
    country: 'DO',
    formatted: 'Santa Barbara de Samana, Samana 32000, Dominican Republic',
  },
  geo: {
    lat: 19.2056,
    lng: -69.3369,
  },
  phone: '',
  phoneE164: '',
  email: 'hello@samanarealestatehub.com',
  leadEmail: (import.meta.env.PUBLIC_LEAD_EMAIL || 'hello@samanarealestatehub.com').trim(),
  /** Optional CRM / webhook endpoint. Leave empty to fall back to mailto: delivery. */
  leadEndpoint: (import.meta.env.PUBLIC_LEAD_ENDPOINT || '').trim(),
  hours: [
    { day: 'Mon-Fri', open: '08:00', close: '18:00' },
    { day: 'Saturday', open: '09:00', close: '14:00' },
    { day: 'Sunday', open: 'Closed', close: '' },
  ],
  serviceAreas: [
    'Santa Barbara de Samana',
    'Las Terrenas',
    'Sanchez',
    'El Valle',
    'Las Galeras',
    'El Limon',
    'Arroyo Barril',
  ],
  socials: {
    google: '',
    instagram: '',
    facebook: '',
  },
  review: {
    rating: 0,
    count: 0,
    source: 'Google',
  },
  logo: '/logo.svg',
  defaultOgImage: '/og/default.jpg',
  siteUrl,
} as const;

export type Business = typeof business;
