import type { Locale } from './config';
import { locations, type Location } from '../data/locations';
import { locationsEs } from '../data/locations-es';
import { categories, type Category } from '../data/categories';
import { categoriesEs } from '../data/categories-es';
import { getMoneyPageContent } from '../data/money-page-content';

export function getLocations(locale: Locale): Location[] {
  return locale === 'es' ? locationsEs : locations;
}

export function getLocationBySlug(slug: string, locale: Locale): Location | undefined {
  return getLocations(locale).find((location) => location.slug === slug);
}

export function getCategories(locale: Locale): Category[] {
  return locale === 'es' ? categoriesEs : categories;
}

export function getCategoryBySlug(slug: string, locale: Locale): Category | undefined {
  return getCategories(locale).find((category) => category.slug === slug);
}

/** Google Business Profile categories mapped to each editorial service silo. */
export const googleCategoriesBySlug: Record<string, string[]> = {
  'real-estate-agency': [
    'Real estate agency',
    'Commercial real estate agency',
    'Industrial real estate agency',
    'Property investment company',
  ],
  'real-estate-agent': ['Real estate agent', 'Real estate broker'],
  'real-estate-developer': ['Real estate developer', 'Builder', 'Real estate project developer'],
  'vacation-home-rental': [
    'Vacation home rental agency',
    'Holiday apartment',
    'Villa rental agency',
  ],
  'property-management': [
    'Property management company',
    'Property administration service',
    'Condominium management service',
  ],
  'real-estate-consultant': ['Real estate consultant', 'Property investment company'],
  'apartment-complex': ['Apartment building', 'Apartment rental agency', 'Condominium complex'],
  'home-builder': ['Home builder', 'Building firm', 'Architect', 'General contractor'],
  'real-estate-attorney': ['Real estate attorney', 'Notary public', 'Legal services'],
  'real-estate-appraiser': ['Real estate appraiser', 'Property valuation service'],
};

/* ------------------------------------------------------------------ */
/*  Spanish editorial content for the 70 location × category pages    */
/* ------------------------------------------------------------------ */

const categoryIntrosEs: Record<string, string> = {
  'real-estate-agency':
    'En {loc}, las agencias inmobiliarias acompañan todo el proceso: búsqueda de propiedades, análisis de precios, negociación y coordinación del cierre con abogados y notarios.',
  'real-estate-agent':
    'En {loc}, un agente inmobiliario independiente ofrece atención directa, conocimiento del terreno y acceso a oportunidades que no siempre aparecen en portales.',
  'real-estate-developer':
    'En {loc}, las promotoras inmobiliarias desarrollan proyectos residenciales y de uso mixto, desde la compra del terreno hasta la entrega y posventa.',
  'vacation-home-rental':
    'En {loc}, los servicios de alquiler vacacional gestionan reservas, precios dinámicos, limpieza, huéspedes y mantenimiento para propietarios que buscan rentabilidad.',
  'property-management':
    'En {loc}, las empresas de administración de propiedades se encargan de inquilinos, cobros, mantenimiento, inspecciones e informes para propietarios ausentes.',
  'real-estate-consultant':
    'En {loc}, un consultor inmobiliario aporta análisis de mercado, modelado financiero y criterio independiente antes de invertir o desarrollar.',
  'apartment-complex':
    'En {loc}, los complejos de apartamentos ofrecen viviendas con amenidades compartidas, seguridad y mantenimiento, orientadas a residentes e inversores.',
  'home-builder':
    'En {loc}, los constructores de viviendas ejecutan diseño, permisos y obra con materiales adaptados al clima caribeño y al terreno local.',
  'real-estate-attorney':
    'En {loc}, un abogado inmobiliario verifica el título, revisa contratos, coordina el cierre y protege al comprador frente a riesgos registrales o de linderos.',
  'real-estate-appraiser':
    'En {loc}, un tasador inmobiliario emite una opinión de valor independiente basada en ventas comparables, estado del inmueble y condiciones del mercado.',
};

const categoryMarketsEs: Record<string, string> = {
  'real-estate-agency':
    'El mercado de agencias en {loc} es competitivo: conviene comparar experiencia en la zona concreta, transacciones recientes, idiomas y estructura de honorarios por escrito.',
  'real-estate-agent':
    'Los agentes con mayor valor en {loc} conocen accesos, servicios, reglamentos de condominio y demanda de reventa; pida referencias de operaciones cerradas.',
  'real-estate-developer':
    'En {loc}, revise permisos, título del terreno, aprobaciones ambientales, cronograma de pagos y respaldo del desarrollador antes de firmar una preventa.',
  'vacation-home-rental':
    'En {loc}, la rentabilidad depende de ubicación, temporada, calidad de gestión y ocupación real; solicite estados netos de los últimos 12 meses.',
  'property-management':
    'En {loc}, las comisiones habituales se mueven entre 8% y 15% para alquileres largos y entre 20% y 30% para cortos; pida un contrato con alcance y límites de gasto.',
  'real-estate-consultant':
    'En {loc}, un buen consultor trabaja con escenarios conservadores, datos verificables y una estrategia de salida clara, no solo proyecciones optimistas.',
  'apartment-complex':
    'En {loc}, compare cuotas de mantenimiento, fondo de reserva, respaldo eléctrico, presión de agua y normas sobre alquiler a corto plazo.',
  'home-builder':
    'En {loc}, el costo de construcción varía según acceso, topografía y acabados; exija presupuesto por partidas, hitos verificables y garantía escrita.',
  'real-estate-attorney':
    'En {loc}, el cierre requiere certificado de título actualizado, deslinde, verificación de gravámenes y estimación escrita de impuestos y honorarios.',
  'real-estate-appraiser':
    'En {loc}, las tasaciones ayudan a negociar, financiar o asegurar una propiedad cuando los precios de oferta varían y las comparables son limitadas.',
};

const locationMarketsEs: Record<string, string> = {
  'santa-barbara-de-samana':
    'Como capital provincial, Santa Bárbara de Samaná concentra servicios, bancos, salud y oficinas públicas, con precios de entrada más moderados que Las Terrenas.',
  'las-terrenas':
    'Las Terrenas lidera la demanda internacional e inversora de la península, con mayor liquidez en condominios y villas bien ubicados cerca de la playa y del centro.',
  sanchez:
    'Sánchez ofrece precios de entrada más bajos, terrenos amplios y un mercado menos turístico, ideal para remodelación, tenencia larga o proyectos de valor agregado.',
  'el-valle':
    'El Valle combina playa, selva y parcelas amplias con baja densidad; los accesos, servicios y permisos requieren especial atención.',
  'las-galeras':
    'Las Galeras es un mercado pequeño y tranquilo, con playas destacadas y demanda de villas, eco-lodges y proyectos boutique.',
  'el-limon':
    'El Limón está dominado por terrenos, fincas y casas en ladera con vistas, con oportunidades para ecoturismo y proyectos rurales.',
  'arroyo-barril':
    'Arroyo Barril se beneficia del aeropuerto, la actividad portuaria y su cercanía a Samaná, con terrenos y locales de costo más accesible.',
};

export interface MoneyPageContent {
  intro: string;
  market: string;
  faq: string;
}

export function getLocalizedMoneyContent(
  locale: Locale,
  locationSlug: string,
  categorySlug: string,
): MoneyPageContent | null {
  if (locale === 'en') return getMoneyPageContent(locationSlug, categorySlug);

  const loc = getLocationBySlug(locationSlug, 'es');
  const cat = getCategoryBySlug(categorySlug, 'es');
  if (!loc || !cat) return null;

  const replaceLoc = (value: string) => value.replaceAll('{loc}', loc.name);
  const intro = replaceLoc(
    categoryIntrosEs[categorySlug] ??
      '{loc} cuenta con profesionales inmobiliarios preparados para acompañar tu operación.',
  );
  const market = `${locationMarketsEs[locationSlug] ?? ''} ${replaceLoc(
    categoryMarketsEs[categorySlug] ?? '',
  )}`.trim();
  const faq = `Para elegir ${cat.name.toLowerCase()} en ${loc.name}, revise servicios, experiencia local y honorarios por escrito. ${cat.howToChoose[0]} ${cat.howToChoose[1]}`;

  return { intro, market, faq };
}
