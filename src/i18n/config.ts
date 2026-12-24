export type Locale = 'en' | 'es';

export const locales: Locale[] = ['en', 'es'];
export const defaultLocale: Locale = 'en';

/** Native Spanish slugs for service categories (canonical/internal keys stay English). */
export const categorySlugs: Record<string, { en: string; es: string }> = {
  'real-estate-agency': { en: 'real-estate-agency', es: 'agencia-inmobiliaria' },
  'real-estate-agent': { en: 'real-estate-agent', es: 'agente-inmobiliario' },
  'real-estate-developer': { en: 'real-estate-developer', es: 'promotora-inmobiliaria' },
  'vacation-home-rental': { en: 'vacation-home-rental', es: 'alquiler-vacacional' },
  'property-management': { en: 'property-management', es: 'administracion-de-propiedades' },
  'real-estate-consultant': { en: 'real-estate-consultant', es: 'consultor-inmobiliario' },
  'apartment-complex': { en: 'apartment-complex', es: 'complejo-de-apartamentos' },
  'home-builder': { en: 'home-builder', es: 'constructor-de-viviendas' },
  'real-estate-attorney': { en: 'real-estate-attorney', es: 'abogado-inmobiliario' },
  'real-estate-appraiser': { en: 'real-estate-appraiser', es: 'tasador-inmobiliario' },
};

/** Native Spanish slugs for property-type buyer guides. */
export const propertyTypeSlugs: Record<string, string> = {
  'villas-for-sale-las-terrenas': 'villas-en-venta-las-terrenas',
  'apartments-for-sale-las-terrenas': 'apartamentos-en-venta-las-terrenas',
  'homes-for-sale-las-terrenas': 'casas-en-venta-las-terrenas',
  'beachfront-properties-for-sale-las-terrenas': 'propiedades-frente-al-mar-en-las-terrenas',
  'land-for-sale-samana': 'terrenos-en-venta-samana',
  'commercial-properties-for-sale-samana': 'locales-comerciales-en-venta-samana',
};

export function localizePropertyTypeSlug(slug: string, locale: Locale): string {
  if (locale === 'en') return slug;
  return propertyTypeSlugs[slug] ?? slug;
}

export function canonicalPropertyTypeSlug(slug: string, locale: Locale): string {
  if (locale === 'en') return slug;
  const found = Object.entries(propertyTypeSlugs).find(([, es]) => es === slug);
  return found?.[0] ?? slug;
}

/** Native Spanish slugs for Las Terrenas neighborhood guides. */
export const neighborhoodSlugsEs: Record<string, string> = {
  'playa-bonita': 'playa-bonita',
  'punta-popy': 'punta-popy',
  coson: 'playa-coson',
  'las-ballenas': 'playa-las-ballenas',
  'el-portillo': 'el-portillo',
  'la-ceiba': 'la-ceiba',
  'los-puentes': 'los-puentes',
  'el-catey': 'el-catey',
};

export function localizeNeighborhoodSlug(slug: string, locale: Locale): string {
  if (locale === 'en') return slug;
  return neighborhoodSlugsEs[slug] ?? slug;
}

export function canonicalNeighborhoodSlug(slug: string, locale: Locale): string {
  if (locale === 'en') return slug;
  const found = Object.entries(neighborhoodSlugsEs).find(([, es]) => es === slug);
  return found?.[0] ?? slug;
}

/** Native Spanish slugs for rental guides. */
export const rentalSlugsEs: Record<string, string> = {
  'long-term-rentals-las-terrenas': 'alquileres-largo-plazo-las-terrenas',
  'rental-management-las-terrenas': 'administracion-de-alquileres-las-terrenas',
};

export function localizeRentalSlug(slug: string, locale: Locale): string {
  if (locale === 'en') return slug;
  return rentalSlugsEs[slug] ?? slug;
}

export function canonicalRentalSlug(slug: string, locale: Locale): string {
  if (locale === 'en') return slug;
  const found = Object.entries(rentalSlugsEs).find(([, es]) => es === slug);
  return found?.[0] ?? slug;
}

/** Native Spanish slugs for guide articles. */
export const guideSlugsEs: Record<string, string> = {
  'buying-property-in-samana-guide': 'guia-comprar-propiedad-en-samana',
  'best-areas-to-buy-property-in-samana': 'mejores-zonas-para-comprar-propiedad-en-samana',
  'foreigners-buying-property-dominican-republic': 'extranjeros-comprar-propiedad-republica-dominicana',
  'cost-of-buying-property-dominican-republic': 'costos-comprar-propiedad-republica-dominicana',
  'property-management-and-vacation-rentals-in-samana': 'administracion-propiedades-y-alquiler-vacacional-en-samana',
  'selling-a-property-in-samana': 'vender-propiedad-en-samana',
  'living-in-las-terrenas-guide': 'vivir-en-las-terrenas-guia',
  'is-samana-safe': 'es-segura-samana',
  'cost-of-living-in-samana': 'costo-de-vida-en-samana',
  'moving-to-samana-and-retiring': 'mudarse-y-jubilarse-en-samana',
  'samana-vs-punta-cana': 'samana-vs-punta-cana',
  'confotur-and-property-taxes-samana': 'confotur-e-impuestos-de-propiedad-en-samana',
};

export function localizeCategorySlug(slug: string, locale: Locale): string {
  if (locale === 'en') return slug;
  return categorySlugs[slug]?.es ?? slug;
}

export function canonicalCategorySlug(slug: string, locale: Locale): string {
  if (locale === 'en') return slug;
  const found = Object.entries(categorySlugs).find(([, pair]) => pair.es === slug);
  return found?.[0] ?? slug;
}

export function localizeGuideSlug(slug: string, locale: Locale): string {
  if (locale === 'en') return slug;
  return guideSlugsEs[slug] ?? slug;
}

export function canonicalGuideSlug(slug: string, locale: Locale): string {
  if (locale === 'en') return slug;
  const found = Object.entries(guideSlugsEs).find(([, es]) => es === slug);
  return found?.[0] ?? slug;
}

const routeSegmentsEs: Record<string, string> = {
  locations: 'ubicaciones',
  properties: 'propiedades',
  neighborhoods: 'barrios',
  rentals: 'alquileres',
  categories: 'categorias',
  listings: 'agencias',
  guides: 'guias',
  'get-matched': 'contacto',
  'list-your-business': 'publica-tu-negocio',
  about: 'sobre-nosotros',
  privacy: 'privacidad',
  terms: 'terminos',
  sitemap: 'mapa-del-sitio',
};

const routeSegmentsEn: Record<string, string> = Object.fromEntries(
  Object.entries(routeSegmentsEs).map(([en, es]) => [es, en]),
);

/**
 * Convert an English canonical path into the public path for the target locale.
 * Query strings and hashes are preserved. Spanish uses native paths and slugs:
 * /locations/las-terrenas/real-estate-agency/ → /es/ubicaciones/las-terrenas/agencia-inmobiliaria/
 */
export function localizePath(path: string, locale: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'en') return clean;

  const match = clean.match(/^([^?#]*)(\?[^#]*)?(#.*)?$/);
  const pathname = match?.[1] || '/';
  const suffix = `${match?.[2] || ''}${match?.[3] || ''}`;

  if (pathname === '/' || pathname === '') return `/es/${suffix}`;

  const parts = pathname.split('/').filter(Boolean);
  const [first, ...rest] = parts;
  let out: string[];

  switch (first) {
    case 'locations':
      if (rest.length === 0) out = ['ubicaciones'];
      else if (rest.length === 1) out = ['ubicaciones', rest[0]];
      else out = ['ubicaciones', rest[0], localizeCategorySlug(rest[1], 'es')];
      break;
    case 'properties':
      out = rest.length === 0 ? ['propiedades'] : ['propiedades', localizePropertyTypeSlug(rest[0], 'es')];
      break;
    case 'neighborhoods':
      out = rest.length === 0 ? ['barrios'] : ['barrios', localizeNeighborhoodSlug(rest[0], 'es')];
      break;
    case 'rentals':
      out = rest.length === 0 ? ['alquileres'] : ['alquileres', localizeRentalSlug(rest[0], 'es')];
      break;
    case 'categories':
      out = rest.length === 0 ? ['categorias'] : ['categorias', localizeCategorySlug(rest[0], 'es')];
      break;
    case 'listings':
      out = ['agencias', ...rest];
      break;
    case 'guides':
      out = rest.length === 0 ? ['guias'] : ['guias', localizeGuideSlug(rest[0], 'es')];
      break;
    default:
      out = routeSegmentsEs[first]
        ? [routeSegmentsEs[first], ...rest]
        : parts;
  }

  return `/es/${out.join('/')}/${suffix}`;
}

/** Translate a native Spanish pathname back to its English canonical path. */
export function canonicalizeSpanishPath(pathname: string): string {
  if (pathname !== '/es' && pathname !== '/es/' && !pathname.startsWith('/es/')) {
    return pathname;
  }
  if (pathname === '/es' || pathname === '/es/') return '/';
  const parts = pathname.replace(/^\/es/, '').split('/').filter(Boolean);
  const [first, ...rest] = parts;
  let out: string[];

  if (first === 'ubicaciones') {
    out = ['locations', rest[0], ...(rest[1] ? [canonicalCategorySlug(rest[1], 'es')] : [])].filter(Boolean);
  } else if (first === 'propiedades') {
    out = rest[0] ? ['properties', canonicalPropertyTypeSlug(rest[0], 'es')] : ['properties'];
  } else if (first === 'barrios') {
    out = rest[0] ? ['neighborhoods', canonicalNeighborhoodSlug(rest[0], 'es')] : ['neighborhoods'];
  } else if (first === 'alquileres') {
    out = rest[0] ? ['rentals', canonicalRentalSlug(rest[0], 'es')] : ['rentals'];
  } else if (first === 'categorias') {
    out = rest[0] ? ['categories', canonicalCategorySlug(rest[0], 'es')] : ['categories'];
  } else if (first === 'agencias') {
    out = ['listings', ...rest];
  } else if (first === 'guias') {
    out = rest[0] ? ['guides', canonicalGuideSlug(rest[0], 'es')] : ['guides'];
  } else {
    out = [routeSegmentsEn[first] ?? first, ...rest];
  }

  return out.length === 0 ? '/' : `/${out.join('/')}/`;
}

export function localizeSlugForRoute(slug: string, locale: Locale): string {
  return localizeGuideSlug(slug, locale);
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'es' : 'en';
}

export function isLocale(value: string): value is Locale {
  return value === 'en' || value === 'es';
}

/** Canonical English path for any localized pathname. */
export function stripLocale(pathname: string): string {
  return canonicalizeSpanishPath(pathname);
}

/** Equivalent page URL in another locale, preserving the exact page (native slugs). */
export function alternateLocalePath(pathname: string, target: Locale): string {
  const canonical = canonicalizeSpanishPath(pathname);
  return localizePath(canonical, target);
}

export function localeFromPath(pathname: string): Locale {
  return pathname === '/es' || pathname.startsWith('/es/') ? 'es' : 'en';
}
