import type { Locale } from '../i18n/config';

export interface LocalizedText {
  en: string;
  es: string;
}

export interface PartnerProfile {
  slug: string;
  monogram: string;
  cover: string;
  logo?: string;
  gallery?: string[];
  galleryCaptions?: { en: string[]; es: string[] };
  heroTagline: LocalizedText;
  about: { en: string[]; es: string[] };
  specialties: { en: string[]; es: string[] };
  services: Array<{
    title: LocalizedText;
    text: LocalizedText;
  }>;
  faqs: Array<{
    q: LocalizedText;
    a: LocalizedText;
  }>;
}

/**
 * Curated landing-page content for the featured partner.
 * Business facts (phone, rating, hours, address) come from listings.ts / the CSV.
 * To feature a new partner, add its slug in partners.ts and an entry here.
 */
export const partnerProfiles: Record<string, PartnerProfile> = {
  'ff-real-estate': {
    slug: 'ff-real-estate',
    monogram: 'FF',
    cover: '/images/partners/ff-real-estate.jpg',
    logo: '/images/partners/ff-logo.png',
    gallery: ['/images/partners/ff-office.jpg', '/images/partners/ff-team.jpg', '/images/partners/ff-hero.jpg'],
    galleryCaptions: {
      en: ['FF Real Estate office — Las Terrenas', 'Our local team', 'Caribbean living in Samaná'],
      es: ['Oficina FF Real Estate — Las Terrenas', 'Nuestro equipo local', 'Vida caribeña en Samaná'],
    },
    heroTagline: {
      en: 'Luxury villas, apartments and rentals in Las Terrenas — with a multilingual local team.',
      es: 'Villas de lujo, apartamentos y alquileres en Las Terrenas, con un equipo local multilingüe.',
    },
    about: {
      en: [
        'FF Real Estate is a luxury real estate agency in Las Terrenas, Samaná, specializing in beachfront villas, modern apartments and high-end homes. Based between Plaza Colonial and Puerto Plaza on Calle Juan Pablo Duarte, the team guides buyers, sellers and investors through every step of the process in one of the Caribbean’s most desirable destinations.',
        'With years of experience in the local market, the team offers personalized advice whether you are buying your dream home, selling at the best market value or investing for rental income. Multilingual support in English, Spanish, French, German and Italian makes the process seamless for international clients.',
      ],
      es: [
        'FF Real Estate es una agencia inmobiliaria de lujo en Las Terrenas, Samaná, especializada en villas frente al mar, apartamentos modernos y viviendas de alta gama. Con base entre Plaza Colonial y Puerto Plaza, en la calle Juan Pablo Duarte, el equipo acompaña a compradores, vendedores e inversores en cada paso del proceso en uno de los destinos más deseados del Caribe.',
        'Con años de experiencia en el mercado local, el equipo ofrece asesoría personalizada ya sea que busques tu casa soñada, vendas al mejor valor de mercado o inviertas para ingresos por alquiler. La atención multilingüe en inglés, español, francés, alemán e italiano facilita el proceso a clientes internacionales.',
      ],
    },
    specialties: {
      en: [
        'Luxury villas and beachfront homes',
        'Modern apartments and high-end residences',
        'Buying, selling and renting guidance',
        'Property management for owners and investors',
        'Market analysis and property valuation',
        'Investment consulting and legal guidance',
      ],
      es: [
        'Villas de lujo y casas frente al mar',
        'Apartamentos modernos y residencias de alta gama',
        'Asesoría en compra, venta y alquiler',
        'Administración de propiedades para propietarios e inversores',
        'Análisis de mercado y valuación de propiedades',
        'Consultoría de inversión y guía legal',
      ],
    },
    services: [
      {
        title: { en: 'Luxury property search', es: 'Búsqueda de propiedades de lujo' },
        text: {
          en: 'A curated shortlist of beachfront villas, modern apartments and high-end homes matched to your budget, area and investment goals.',
          es: 'Una preselección cuidada de villas frente al mar, apartamentos modernos y viviendas de alta gama ajustada a tu presupuesto, zona y objetivos de inversión.',
        },
      },
      {
        title: { en: 'Buying, selling & renting', es: 'Compra, venta y alquiler' },
        text: {
          en: 'Pricing guidance, viewings, offer negotiation and coordination with your independent attorney through to a clean closing.',
          es: 'Orientación de precios, visitas, negociación de ofertas y coordinación con tu abogado independiente hasta un cierre limpio.',
        },
      },
      {
        title: { en: 'Property management', es: 'Administración de propiedades' },
        text: {
          en: 'Full management for absentee owners: maintenance, tenant screening, rental management and regular inspections — popular with vacation-home investors.',
          es: 'Gestión integral para propietarios ausentes: mantenimiento, selección de inquilinos, administración de alquileres e inspecciones regulares — muy valorada por inversores de casas vacacionales.',
        },
      },
      {
        title: { en: 'Multilingual local team', es: 'Equipo local multilingüe' },
        text: {
          en: 'Personalized assistance in English, Spanish, French, German and Italian with clients and local professionals throughout the entire process.',
          es: 'Asistencia personalizada en inglés, español, francés, alemán e italiano con clientes y profesionales locales durante todo el proceso.',
        },
      },
    ],
    faqs: [
      {
        q: { en: 'Where is FF Real Estate located?', es: '¿Dónde está ubicada FF Real Estate?' },
        a: {
          en: 'Between Plaza Colonial and Puerto Plaza, on Calle Juan Pablo Duarte in Las Terrenas 32000 — in the commercial centre of town. Use the map on this page for directions and check opening hours before visiting.',
          es: 'Entre Plaza Colonial y Puerto Plaza, en la calle Juan Pablo Duarte, Las Terrenas 32000, en el centro comercial del pueblo. Usa el mapa de esta página para llegar y revisa el horario antes de visitar.',
        },
      },
      {
        q: { en: 'What does FF Real Estate specialise in?', es: '¿En qué se especializa FF Real Estate?' },
        a: {
          en: 'FF Real Estate works on luxury villas, modern apartments and high-end homes, plus buying, selling, renting and property management for buyers, sellers and investors in Las Terrenas and across Samaná province.',
          es: 'FF Real Estate trabaja villas de lujo frente al mar, apartamentos modernos y viviendas de alta gama, además de compra, venta, alquiler y administración de propiedades para compradores, vendedores e inversores en Las Terrenas y toda la provincia de Samaná.',
        },
      },
    ],
  },
};

export function getPartnerProfile(slug: string): PartnerProfile | undefined {
  return partnerProfiles[slug];
}

export function getPartnerCover(slug: string, fallback = '/images/locations/las-terrenas.jpg'): string {
  return partnerProfiles[slug]?.cover ?? fallback;
}

export function pickLocalized(value: LocalizedText, locale: Locale): string {
  return value[locale];
}
