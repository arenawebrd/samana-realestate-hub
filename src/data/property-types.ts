import type { Locale } from '../i18n/config';

export interface PropertyFaq {
  q: string;
  a: string;
}

export interface PropertyPriceBand {
  label: string;
  range: string;
}

export interface LocalizedPropertyTypeContent {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  subtitle: string;
  intro: string;
  market: string;
  priceBands: PropertyPriceBand[];
  checklistTitle: string;
  checklist: string[];
  faqs: PropertyFaq[];
  keywords: string[];
}

export interface PropertyTypePageData {
  /** Canonical English slug. */
  slug: string;
  locationSlug: string;
  image: string;
  relatedCategorySlugs: string[];
  relatedGuideSlugs: string[];
  relatedPropertySlugs: string[];
  en: LocalizedPropertyTypeContent;
  es: LocalizedPropertyTypeContent;
}

export const propertyTypes: PropertyTypePageData[] = [
  {
    slug: 'villas-for-sale-las-terrenas',
    locationSlug: 'las-terrenas',
    image: '/images/locations/las-terrenas.webp',
    relatedCategorySlugs: ['real-estate-agency', 'real-estate-agent', 'real-estate-attorney'],
    relatedGuideSlugs: [
      'best-areas-to-buy-property-in-samana',
      'buying-property-in-samana-guide',
      'cost-of-buying-property-dominican-republic',
    ],
    relatedPropertySlugs: [
      'apartments-for-sale-las-terrenas',
      'homes-for-sale-las-terrenas',
      'beachfront-properties-for-sale-las-terrenas',
    ],
    en: {
      title: 'Villas for Sale in Las Terrenas, Samaná',
      description:
        'Villas for sale in Las Terrenas: beachfront homes in Playa Bonita, Cosón and Las Ballenas, gated communities and private pools. Price guide and buyer checklist.',
      eyebrow: 'Property guide · Las Terrenas',
      h1: 'Villas for sale in Las Terrenas',
      subtitle:
        'Beachfront villas, garden homes and gated-community properties in Samaná’s most active market.',
      intro:
        'Las Terrenas offers the widest selection of villas in Samaná province, from beachfront houses on Playa Bonita and Las Ballenas to hillside homes in Cosón and smaller garden villas near the town centre. Most international buyers are looking for a private pool, outdoor living and either a walkable location or easy access to the beach.',
      market:
        'Indicative 2026 asking prices for villas typically run from around US$250,000 for a well-kept three-bedroom property inland or within a gated community, to US$650,000–US$1.2M for prime beach-access homes, and above US$2M for large beachfront estates. Condition, title, access, rental history and management fees explain much of the gap between similar-looking listings.',
      priceBands: [
        { label: 'Garden or gated-community villas', range: 'US$250,000 – US$650,000' },
        { label: 'Beach-access villas with pool', range: 'US$650,000 – US$1.2M+' },
        { label: 'Beachfront estates', range: 'US$2M+' },
      ],
      checklistTitle: 'What to verify before buying a villa in Las Terrenas',
      checklist: [
        'Title certificate (certificado de título), survey and any concession status for land near the coastline.',
        'Written HOA or condominium fees, reserve fund, rental rules and pending maintenance.',
        'Real performance of the property: net rental income after management, taxes, utilities and vacancy.',
        'Access, water pressure, generator capacity and internet quality — visit during heavy rain if possible.',
      ],
      faqs: [
        {
          q: 'How much does a villa cost in Las Terrenas?',
          a: 'Indicative 2026 prices start around US$250,000 for a smaller gated or garden villa and commonly reach US$650,000–US$1.2M for beach-access homes with pools. Beachfront estates can exceed US$2M. Condition, location and rental history vary widely, so each property needs an independent valuation and legal review.',
        },
        {
          q: 'Can foreigners buy a villa in Las Terrenas?',
          a: 'Yes. Foreigners can own property in the Dominican Republic with the same title protection as citizens. Coastal and protected-zone rules still apply, so an independent attorney should verify title, boundaries and any environmental restrictions before you pay a deposit.',
        },
        {
          q: 'Which areas of Las Terrenas are best for a villa?',
          a: 'Playa Bonita and Las Ballenas are popular for beachfront and beach-access villas, Cosón suits buyers seeking privacy and larger plots, and the town centre or La Ceiba offer walkability and easier access to services. Choose based on lifestyle, rental strategy and how much maintenance you want.',
        },
      ],
      keywords: [
        'villas for sale Las Terrenas',
        'Las Terrenas villas',
        'beachfront villas Las Terrenas',
        'villas Las Terrenas Samaná',
        'buy villa Las Terrenas',
      ],
    },
    es: {
      title: 'Villas en Venta en Las Terrenas, Samaná',
      description:
        'Villas en venta en Las Terrenas: frente al mar en Playa Bonita, Cosón y Las Ballenas, comunidades cerradas y piscina privada. Guía de precios y checklist de compra.',
      eyebrow: 'Guía de propiedad · Las Terrenas',
      h1: 'Villas en venta en Las Terrenas',
      subtitle:
        'Villas frente al mar, casas con jardín y propiedades en comunidades cerradas en el mercado más activo de Samaná.',
      intro:
        'Las Terrenas concentra la mayor oferta de villas de la provincia de Samaná: desde casas frente a la playa en Playa Bonita y Las Ballenas hasta viviendas en laderas de Cosón y villas más pequeñas cerca del centro. La mayoría de los compradores internacionales busca piscina privada, vida al aire libre y una ubicación caminable o con acceso fácil a la playa.',
      market:
        'Los precios orientativos de 2026 para villas suelen comenzar alrededor de US$250,000 para una propiedad de tres habitaciones bien mantenida en zona interior o comunidad cerrada, llegar a US$650,000–US$1.2M en casas con acceso a playa y superar US$2M en grandes propiedades frente al mar. El estado, el título, los accesos, el historial de alquiler y las cuotas administrativas explican gran parte de las diferencias.',
      priceBands: [
        { label: 'Villas con jardín o en comunidad cerrada', range: 'US$250,000 – US$650,000' },
        { label: 'Villas con acceso a playa y piscina', range: 'US$650,000 – US$1.2M+' },
        { label: 'Propiedades frente al mar', range: 'US$2M+' },
      ],
      checklistTitle: 'Qué verificar antes de comprar una villa en Las Terrenas',
      checklist: [
        'Certificado de título, deslinde y estado de concesión si el terreno está cerca de la costa.',
        'Cuotas de condominio o mantenimiento por escrito, fondo de reserva, normas de alquiler y pendientes.',
        'Rendimiento real de la propiedad: ingreso neto tras administración, impuestos, servicios y vacancia.',
        'Accesos, presión de agua, capacidad del generador y calidad de internet; visita en temporada de lluvias si puedes.',
      ],
      faqs: [
        {
          q: '¿Cuánto cuesta una villa en Las Terrenas?',
          a: 'Como referencia para 2026, las villas parten de unos US$250,000 para una casa pequeña con jardín o en comunidad cerrada y suelen situarse entre US$650,000 y US$1.2M cuando tienen acceso a playa y piscina. Las propiedades frente al mar pueden superar US$2M. Cada inmueble requiere tasación independiente y revisión legal.',
        },
        {
          q: '¿Pueden los extranjeros comprar una villa en Las Terrenas?',
          a: 'Sí. Los extranjeros pueden ser propietarios en República Dominicana con la misma protección de título que los ciudadanos. Igual conviene que un abogado independiente verifique título, linderos y restricciones ambientales o costeras antes de pagar un depósito.',
        },
        {
          q: '¿Qué zonas de Las Terrenas son mejores para una villa?',
          a: 'Playa Bonita y Las Ballenas son populares por sus villas frente al mar o con acceso a playa; Cosón atrae a quien busca privacidad y terrenos más amplios; el centro y La Ceiba ofrecen cercanía a servicios y una vida más caminable. La mejor zona depende de tu estilo de vida y estrategia de alquiler.',
        },
      ],
      keywords: [
        'villas en venta Las Terrenas',
        'villas Las Terrenas',
        'villas frente al mar Las Terrenas',
        'comprar villa en Las Terrenas',
        'villas en venta Samaná',
      ],
    },
  },
  {
    slug: 'apartments-for-sale-las-terrenas',
    locationSlug: 'las-terrenas',
    image: '/images/categories/apartment-complex.webp',
    relatedCategorySlugs: ['real-estate-agency', 'real-estate-agent', 'property-management'],
    relatedGuideSlugs: [
      'living-in-las-terrenas-guide',
      'cost-of-buying-property-dominican-republic',
      'property-management-and-vacation-rentals-in-samana',
    ],
    relatedPropertySlugs: [
      'villas-for-sale-las-terrenas',
      'homes-for-sale-las-terrenas',
      'beachfront-properties-for-sale-las-terrenas',
    ],
    en: {
      title: 'Apartments & Condos for Sale in Las Terrenas',
      description:
        'Apartments and condos for sale in Las Terrenas: beach-access complexes, pools, parking and rental potential. Indicative 2026 prices and key checks before buying.',
      eyebrow: 'Property guide · Las Terrenas',
      h1: 'Apartments & condos for sale in Las Terrenas',
      subtitle: 'Beach-access condos, town-centre apartments and resort-style complexes with shared amenities.',
      intro:
        'Condominiums are the most liquid segment of the Las Terrenas market. Buyers can choose between beachfront and beach-access complexes near Playa Bonita and Las Ballenas, walkable apartments around the town centre, and quieter gated communities on the edge of town. Shared pools, security and low-maintenance ownership make them popular with remote workers, couples and rental investors.',
      market:
        'Indicative 2026 prices generally range from about US$90,000 for a smaller older unit to US$450,000 for a large, renovated apartment in a well-run beach-access complex, with a few premium penthouses above that. Monthly HOA fees, reserve funds, short-term rental permissions and the building’s occupancy history matter as much as the asking price.',
      priceBands: [
        { label: 'Entry-level or older apartments', range: 'US$90,000 – US$180,000' },
        { label: 'Modern beach-access condos', range: 'US$180,000 – US$350,000' },
        { label: 'Premium penthouses and beachfront units', range: 'US$350,000 – US$450,000+' },
      ],
      checklistTitle: 'What to check before buying a condo in Las Terrenas',
      checklist: [
        'Condominium bylaws, monthly HOA fee, reserve fund and any special assessments.',
        'Short-term rental rules, management options and actual net income of comparable units.',
        'Building condition: roof, generator, water pumps, lift and beach or pool access.',
        'Title deed, developer track record and whether the unit is on the cadastral plan as described.',
      ],
      faqs: [
        {
          q: 'How much does an apartment cost in Las Terrenas?',
          a: 'Indicative 2026 prices start around US$90,000 for smaller or older units, typically reach US$180,000–US$350,000 for modern beach-access condos, and can exceed US$450,000 for premium penthouses or beachfront apartments. Review HOA fees and the building’s condition before comparing prices.',
        },
        {
          q: 'Are Las Terrenas condos a good rental investment?',
          a: 'Well-located and well-managed condos in Las Terrenas can generate short-term rental income, but returns vary by building, season and management. Ask for actual net statements after HOA fees, management commission, cleaning, utilities and taxes rather than projected gross yields.',
        },
        {
          q: 'Can I buy a condo in the Dominican Republic as a foreigner?',
          a: 'Yes. Foreign buyers have the same property rights as Dominican citizens. Have an independent attorney review the title, condominium regulations, developer permits and any rental restrictions before signing.',
        },
      ],
      keywords: [
        'apartments for sale Las Terrenas',
        'condos for sale Las Terrenas',
        'Las Terrenas condos',
        'apartamentos en venta Las Terrenas',
        'beachfront condos Las Terrenas',
      ],
    },
    es: {
      title: 'Apartamentos y Condos en Venta en Las Terrenas',
      description:
        'Apartamentos y condos en venta en Las Terrenas: complejos con acceso a playa, piscina, parqueo y potencial de alquiler. Precios orientativos 2026 y qué revisar antes de comprar.',
      eyebrow: 'Guía de propiedad · Las Terrenas',
      h1: 'Apartamentos y condos en venta en Las Terrenas',
      subtitle: 'Condos con acceso a playa, apartamentos céntricos y complejos con amenidades compartidas.',
      intro:
        'Los condominios son el segmento más líquido del mercado de Las Terrenas. Puedes elegir entre complejos frente a la playa o con acceso a Playa Bonita y Las Ballenas, apartamentos caminables cerca del centro y comunidades cerradas más tranquilas. Las piscinas compartidas, la seguridad y el mantenimiento reducido los hacen atractivos para trabajadores remotos, parejas e inversores de alquiler.',
      market:
        'Los precios orientativos de 2026 van desde unos US$90,000 para un apartamento más pequeño o antiguo hasta US$450,000 para una unidad amplia y renovada en un complejo con acceso a playa; algunos penthouses premium superan esa cifra. Las cuotas mensuales de mantenimiento, el fondo de reserva, las normas de alquiler corto y el historial del edificio importan tanto como el precio.',
      priceBands: [
        { label: 'Apartamentos de entrada o más antiguos', range: 'US$90,000 – US$180,000' },
        { label: 'Condos modernos con acceso a playa', range: 'US$180,000 – US$350,000' },
        { label: 'Penthouses y unidades frente al mar', range: 'US$350,000 – US$450,000+' },
      ],
      checklistTitle: 'Qué revisar antes de comprar un condo en Las Terrenas',
      checklist: [
        'Reglamento del condominio, cuota mensual de mantenimiento, fondo de reserva y derramas pendientes.',
        'Normas de alquiler corto, opciones de administración e ingreso neto real de unidades similares.',
        'Estado del edificio: techo, generador, bombas de agua, ascensor y acceso a playa o piscina.',
        'Título de propiedad, trayectoria del desarrollador y que la unidad figure como se describe en el plano catastral.',
      ],
      faqs: [
        {
          q: '¿Cuánto cuesta un apartamento en Las Terrenas?',
          a: 'Como referencia para 2026, los precios parten de unos US$90,000 en unidades pequeñas o antiguas, suelen ubicarse entre US$180,000 y US$350,000 en condos modernos con acceso a playa y pueden superar US$450,000 en penthouses o unidades frente al mar. Revisa cuotas y estado del edificio antes de comparar.',
        },
        {
          q: '¿Son buena inversión los condos de Las Terrenas para alquiler?',
          a: 'Los condos bien ubicados y bien administrados en Las Terrenas pueden generar ingresos por alquiler corto, pero el rendimiento depende del edificio, la temporada y la gestión. Pide estados netos reales después de mantenimiento, comisión de administración, limpieza, servicios e impuestos.',
        },
        {
          q: '¿Puede un extranjero comprar un condo en República Dominicana?',
          a: 'Sí. Los compradores extranjeros tienen los mismos derechos de propiedad que los ciudadanos dominicanos. Conviene que un abogado independiente revise título, reglamento de condominio, permisos del desarrollador y restricciones de alquiler antes de firmar.',
        },
      ],
      keywords: [
        'apartamentos en venta Las Terrenas',
        'condos en venta Las Terrenas',
        'condominios Las Terrenas',
        'comprar apartamento Las Terrenas',
        'condos frente al mar Las Terrenas',
      ],
    },
  },
  {
    slug: 'homes-for-sale-las-terrenas',
    locationSlug: 'las-terrenas',
    image: '/images/categories/home-builder.webp',
    relatedCategorySlugs: ['real-estate-agency', 'home-builder', 'real-estate-appraiser'],
    relatedGuideSlugs: [
      'buying-property-in-samana-guide',
      'foreigners-buying-property-dominican-republic',
      'living-in-las-terrenas-guide',
    ],
    relatedPropertySlugs: [
      'villas-for-sale-las-terrenas',
      'apartments-for-sale-las-terrenas',
      'land-for-sale-samana',
    ],
    en: {
      title: 'Homes for Sale in Las Terrenas, Samaná',
      description:
        'Homes for sale in Las Terrenas: townhouses, family houses and finished homes near the beach and town centre. Price ranges, location tips and buying checklist.',
      eyebrow: 'Property guide · Las Terrenas',
      h1: 'Homes for sale in Las Terrenas',
      subtitle: 'Townhouses, family houses and ready-to-move homes close to the beach, schools and services.',
      intro:
        'Beyond resort villas, Las Terrenas has a practical market for houses and townhouses: two- and three-bedroom homes in gated communities, family houses near schools and services, and smaller homes within walking distance of the centre. These properties appeal to buyers who plan to live in Samaná for more of the year, work remotely or keep a manageable second home.',
      market:
        'Indicative 2026 prices for houses commonly range from around US$180,000 for a compact home or townhouse outside the prime beach strip to US$900,000+ for a large renovated house near the coast. Buyers should compare total ownership costs including maintenance, generator, water storage, insurance and property tax, not only the purchase price.',
      priceBands: [
        { label: 'Townhouses and compact homes', range: 'US$180,000 – US$350,000' },
        { label: 'Family houses near town', range: 'US$350,000 – US$650,000' },
        { label: 'Large renovated homes near the coast', range: 'US$650,000 – US$900,000+' },
      ],
      checklistTitle: 'What to check before buying a house in Las Terrenas',
      checklist: [
        'Verify access road, title and cadastral measurements; confirm there are no boundary or right-of-way issues.',
        'Test water pressure, power stability, generator and internet — essential for year-round living or remote work.',
        'Ask for the last property tax receipt (IPI if applicable) and confirm the seller’s legal representative.',
        'Budget realistically for repairs, roof maintenance, painting and storm-season preparation.',
      ],
      faqs: [
        {
          q: 'How much is a house in Las Terrenas?',
          a: 'Indicative 2026 prices start around US$180,000 for a compact home or townhouse, typically run US$350,000–US$650,000 for a family house near town, and can exceed US$900,000 for a large renovated house close to the coast. Verify the physical condition and title before comparing prices.',
        },
        {
          q: 'Is it better to buy a house or a condo in Las Terrenas?',
          a: 'A house gives you more space, privacy and outdoor areas but requires more maintenance and independent management. A condo offers shared amenities, security and easier lock-up ownership. The right choice depends on whether you plan to live in the property, rent it short-term or use it seasonally.',
        },
        {
          q: 'What are the ongoing costs of owning a house in Samaná?',
          a: 'Expect maintenance and repairs, property insurance, generator fuel or maintenance, water storage and treatment, internet, security and property tax where applicable. In a gated community, HOA fees also apply. Ask the seller for the last 12 months of utility and maintenance costs.',
        },
      ],
      keywords: [
        'homes for sale Las Terrenas',
        'houses for sale Las Terrenas',
        'Las Terrenas houses',
        'family homes Las Terrenas',
        'casas en venta Las Terrenas',
      ],
    },
    es: {
      title: 'Casas en Venta en Las Terrenas, Samaná',
      description:
        'Casas en venta en Las Terrenas: townhouses, casas familiares y viviendas terminadas cerca de la playa y del centro. Rangos de precios, zonas y checklist de compra.',
      eyebrow: 'Guía de propiedad · Las Terrenas',
      h1: 'Casas en venta en Las Terrenas',
      subtitle: 'Townhouses, casas familiares y viviendas listas para mudarse cerca de la playa, escuelas y servicios.',
      intro:
        'Además de las villas resort, Las Terrenas tiene un mercado práctico de casas y townhouses: viviendas de dos y tres habitaciones en comunidades cerradas, casas familiares cerca de escuelas y servicios, y hogares más pequeños a poca distancia del centro. Son opciones para quien quiere vivir más tiempo en Samaná, trabajar remotamente o mantener una segunda casa manejable.',
      market:
        'Los precios orientativos de 2026 para casas suelen ir desde unos US$180,000 para una vivienda o townhouse compacto fuera de la primera línea de playa hasta US$900,000 o más por una casa amplia y renovada cerca de la costa. Conviene comparar los costos totales: mantenimiento, generador, almacenamiento de agua, seguro y impuesto de propiedad.',
      priceBands: [
        { label: 'Townhouses y casas compactas', range: 'US$180,000 – US$350,000' },
        { label: 'Casas familiares cerca del centro', range: 'US$350,000 – US$650,000' },
        { label: 'Casas amplias renovadas cerca de la costa', range: 'US$650,000 – US$900,000+' },
      ],
      checklistTitle: 'Qué revisar antes de comprar una casa en Las Terrenas',
      checklist: [
        'Verifica camino de acceso, título y medidas catastrales; confirma que no haya problemas de linderos o servidumbres.',
        'Prueba presión de agua, estabilidad eléctrica, generador e internet, claves para vivir todo el año o trabajar remoto.',
        'Pide el último comprobante de impuesto inmobiliario (IPI si corresponde) y confirma la representación legal del vendedor.',
        'Presupuesta reparaciones, mantenimiento de techo, pintura y preparación para la temporada de lluvias y huracanes.',
      ],
      faqs: [
        {
          q: '¿Cuánto cuesta una casa en Las Terrenas?',
          a: 'Como referencia para 2026, las casas parten de unos US$180,000 en viviendas compactas o townhouses, suelen situarse entre US$350,000 y US$650,000 cerca del centro y pueden superar US$900,000 si están amplias, renovadas y cerca de la costa. Revisa estado físico y título antes de comparar.',
        },
        {
          q: '¿Conviene comprar casa o apartamento en Las Terrenas?',
          a: 'Una casa ofrece más espacio, privacidad y áreas exteriores, pero exige más mantenimiento y gestión independiente. Un condo aporta amenidades compartidas, seguridad y una propiedad más fácil de cerrar al viajar. La decisión depende de si vas a vivir allí, alquilarla o usarla por temporadas.',
        },
        {
          q: '¿Cuáles son los gastos recurrentes de una casa en Samaná?',
          a: 'Debes prever mantenimiento y reparaciones, seguro de propiedad, combustible o mantenimiento de generador, almacenamiento y tratamiento de agua, internet, seguridad e impuesto inmobiliario cuando aplique. En comunidades cerradas se suman cuotas de mantenimiento. Pide al vendedor los últimos 12 meses de gastos.',
        },
      ],
      keywords: [
        'casas en venta Las Terrenas',
        'casas Las Terrenas',
        'townhouses Las Terrenas',
        'comprar casa en Las Terrenas',
        'viviendas en venta Las Terrenas',
      ],
    },
  },
  {
    slug: 'beachfront-properties-for-sale-las-terrenas',
    locationSlug: 'las-terrenas',
    image: '/images/categories/vacation-home-rental.webp',
    relatedCategorySlugs: ['real-estate-agency', 'real-estate-attorney', 'real-estate-appraiser'],
    relatedGuideSlugs: [
      'best-areas-to-buy-property-in-samana',
      'foreigners-buying-property-dominican-republic',
      'buying-property-in-samana-guide',
    ],
    relatedPropertySlugs: [
      'villas-for-sale-las-terrenas',
      'apartments-for-sale-las-terrenas',
      'land-for-sale-samana',
    ],
    en: {
      title: 'Beachfront Properties for Sale in Las Terrenas',
      description:
        'Beachfront and beach-access properties for sale in Las Terrenas: Playa Bonita, Las Ballenas, Cosón and El Portillo. Legal checks, price ranges and buying tips.',
      eyebrow: 'Property guide · Las Terrenas',
      h1: 'Beachfront properties for sale in Las Terrenas',
      subtitle: 'Beachfront villas, beach-access condos and prime coastal land across Las Terrenas’ best beaches.',
      intro:
        'Beachfront and first-line beach-access property is the most sought-after and most restricted segment of the Samaná coast. Playa Bonita, Las Ballenas, Cosón and the El Portillo road concentrate most of the premium supply, from private villas to small beachfront condominium buildings. Views, direct sand access and privacy command a clear premium over similar inland homes.',
      market:
        'Indicative 2026 prices for beachfront villas and large beach-access homes typically start around US$650,000 and can exceed US$2M for prime beachfront estates, while beachfront condos commonly range from US$350,000 to US$450,000+. Erosion, title depth, access rights and environmental restrictions matter more here than in any other segment, so due diligence takes longer.',
      priceBands: [
        { label: 'Beach-access villas and homes', range: 'US$650,000 – US$1.2M' },
        { label: 'Beachfront condos', range: 'US$350,000 – US$450,000+' },
        { label: 'Prime beachfront estates', range: 'US$2M+' },
      ],
      checklistTitle: 'What to verify before buying beachfront property in Samaná',
      checklist: [
        'Confirm whether the land is private titled property or a coastal concession, and how far the shoreline sits from the build.',
        'Ask for a survey, environmental constraints and evidence of erosion or storm-surge history over recent years.',
        'Check legal beach access, setbacks, building permits and any protected-zone or mangrove restrictions.',
        'Review insurance, maintenance costs and rental rules for the specific building or gated community.',
      ],
      faqs: [
        {
          q: 'How much does beachfront property cost in Las Terrenas?',
          a: 'Indicative 2026 prices for beachfront villas and large beach-access homes generally start around US$650,000 and can exceed US$2M for prime estates. Beachfront condos commonly range from US$350,000 to US$450,000+. Legal status, setbacks and condition can change value significantly.',
        },
        {
          q: 'Can foreigners buy beachfront property in the Dominican Republic?',
          a: 'Foreigners can own titled property, including homes near the coast. Land within the coastal zone and protected areas can involve concessions or restrictions, so an independent Dominican attorney must verify title and environmental status before any deposit.',
        },
        {
          q: 'Is beachfront property a good rental investment in Las Terrenas?',
          a: 'Prime beachfront homes can attract strong short-term rental demand, but returns depend on access, privacy, condition, management and seasonality. Ask for net income statements after management fees, maintenance, taxes and vacancy, not just gross projections.',
        },
      ],
      keywords: [
        'beachfront property for sale Las Terrenas',
        'beachfront homes Las Terrenas',
        'beach access villas Las Terrenas',
        'oceanfront property Samaná',
        'propiedades frente al mar Las Terrenas',
      ],
    },
    es: {
      title: 'Propiedades Frente al Mar en Venta en Las Terrenas',
      description:
        'Propiedades frente al mar y con acceso a playa en venta en Las Terrenas: Playa Bonita, Las Ballenas, Cosón y El Portillo. Revisión legal, precios orientativos y consejos.',
      eyebrow: 'Guía de propiedad · Las Terrenas',
      h1: 'Propiedades frente al mar en venta en Las Terrenas',
      subtitle: 'Villas frente al mar, condos con acceso a playa y terrenos costeros privilegiados en las mejores playas de Las Terrenas.',
      intro:
        'Las propiedades frente al mar o de primera línea con acceso a playa son el segmento más deseado y más regulado de la costa de Samaná. Playa Bonita, Las Ballenas, Cosón y la carretera de El Portillo concentran la oferta premium, desde villas privadas hasta pequeños edificios de condominios. Las vistas, el acceso directo a la arena y la privacidad tienen una prima clara sobre viviendas similares tierra adentro.',
      market:
        'Los precios orientativos de 2026 para villas frente al mar o casas grandes con acceso a playa parten de unos US$650,000 y pueden superar US$2M en propiedades privilegiadas; los condos frente al mar suelen situarse entre US$350,000 y US$450,000 o más. Erosión, profundidad del título, derechos de acceso y restricciones ambientales pesan más aquí que en cualquier otro segmento.',
      priceBands: [
        { label: 'Villas y casas con acceso a playa', range: 'US$650,000 – US$1.2M' },
        { label: 'Condos frente al mar', range: 'US$350,000 – US$450,000+' },
        { label: 'Grandes propiedades frente al mar', range: 'US$2M+' },
      ],
      checklistTitle: 'Qué verificar antes de comprar frente al mar en Samaná',
      checklist: [
        'Confirma si el terreno es propiedad privada con título o concesión costera, y a qué distancia está la construcción de la orilla.',
        'Solicita deslinde, restricciones ambientales y evidencia de erosión o eventos de tormenta recientes.',
        'Verifica acceso legal a la playa, retiros, permisos de construcción y restricciones de zonas protegidas o manglares.',
        'Revisa seguro, costos de mantenimiento y normas de alquiler del edificio o comunidad.',
      ],
      faqs: [
        {
          q: '¿Cuánto cuesta una propiedad frente al mar en Las Terrenas?',
          a: 'Para 2026, las villas frente al mar o casas grandes con acceso a playa suelen comenzar alrededor de US$650,000 y pueden superar US$2M en propiedades privilegiadas. Los condos frente al mar suelen costar entre US$350,000 y US$450,000 o más. El estatus legal, los retiros y el estado influyen mucho en el valor.',
        },
        {
          q: '¿Pueden los extranjeros comprar frente al mar en República Dominicana?',
          a: 'Los extranjeros pueden ser dueños de propiedades con título, incluidas viviendas cerca de la costa. Los terrenos en zona costera y áreas protegidas pueden implicar concesiones o restricciones, por lo que un abogado dominicano independiente debe verificar título y estatus ambiental antes de cualquier depósito.',
        },
        {
          q: '¿Es buena inversión de alquiler una propiedad frente al mar en Las Terrenas?',
          a: 'Las casas frente al mar pueden atraer buena demanda de alquiler corto, pero el retorno depende del acceso, privacidad, estado, gestión y temporada. Pide estados de ingreso neto tras comisiones, mantenimiento, impuestos y vacancia, no solo proyecciones brutas.',
        },
      ],
      keywords: [
        'propiedades frente al mar Las Terrenas',
        'casas frente al mar Las Terrenas',
        'villas con acceso a playa Las Terrenas',
        'terrenos frente al mar Samaná',
        'comprar frente al mar Samaná',
      ],
    },
  },
  {
    slug: 'land-for-sale-samana',
    locationSlug: 'santa-barbara-de-samana',
    image: '/images/categories/real-estate-developer.webp',
    relatedCategorySlugs: ['real-estate-developer', 'real-estate-attorney', 'real-estate-appraiser'],
    relatedGuideSlugs: [
      'buying-property-in-samana-guide',
      'foreigners-buying-property-dominican-republic',
      'best-areas-to-buy-property-in-samana',
    ],
    relatedPropertySlugs: [
      'villas-for-sale-las-terrenas',
      'commercial-properties-for-sale-samana',
      'homes-for-sale-las-terrenas',
    ],
    en: {
      title: 'Land for Sale in Samaná, Dominican Republic',
      description:
        'Land and lots for sale in Samaná: Las Terrenas, Las Galeras, El Limón and Sánchez. Price per m², title checks, access and development questions to ask first.',
      eyebrow: 'Property guide · Samaná province',
      h1: 'Land for sale in Samaná',
      subtitle: 'Residential lots, development parcels and countryside land across Samaná province.',
      intro:
        'Land is still available across Samaná province at lower entry prices than finished houses, from residential lots in Las Terrenas and Las Galeras to larger parcels near El Limón, Sánchez and the highway corridor. Buyers use land for a future home, a small development or a long-term hold, but the quality of access, utilities and title varies far more than with completed property.',
      market:
        'Indicative 2026 land prices range from around US$30–US$80 per m² for inland rural parcels with basic access, to US$80–US$150 per m² for serviced lots in growing areas, and US$150–US$250+ per m² near prime beaches or established communities. Always confirm the exact m², frontage, topography and whether the price includes any approved plans.',
      priceBands: [
        { label: 'Rural or inland parcels', range: 'US$30 – US$80 per m²' },
        { label: 'Serviced lots in growing areas', range: 'US$80 – US$150 per m²' },
        { label: 'Prime lots near beaches or gated projects', range: 'US$150 – US$250+ per m²' },
      ],
      checklistTitle: 'What to verify before buying land in Samaná',
      checklist: [
        'Title certificate and a recent licensed survey (deslinde) confirming boundaries, area and road access.',
        'Planning status: land use, zoning, permitted density, environmental or coastal restrictions and utility easements.',
        'Real cost to build: access road, electricity connection, water well or tank, septic, clearing and permits.',
        'Check for squatters, boundary disputes, agricultural claims or pre-existing liens before paying a deposit.',
      ],
      faqs: [
        {
          q: 'How much does land cost in Samaná?',
          a: 'Indicative 2026 prices range from roughly US$30–US$80 per m² for rural or inland parcels, US$80–US$150 per m² for serviced lots in growing areas, and US$150–US$250+ per m² near prime beaches or established gated communities. Access, utilities and clear title explain most price differences.',
        },
        {
          q: 'Can foreigners buy land in the Dominican Republic?',
          a: 'Yes, foreigners can own land with a clear title, with the same rights as citizens. Without full-time residency, foreigners need a Dominican tax ID (RNC) and a local fiduciary representative for land matters. Border areas and certain protected zones have special restrictions, so independent legal advice is essential.',
        },
        {
          q: 'What should I check before buying a lot to build on?',
          a: 'Verify title, survey and access; confirm the lot can be legally connected to electricity and water; check zoning and building permits; and compare quotes for clearing, foundation and access works. Ask neighboring owners and the local municipality about planned infrastructure or restrictions.',
        },
      ],
      keywords: [
        'land for sale Samaná',
        'lots for sale Samaná',
        'terrenos en venta Samaná',
        'land Las Terrenas',
        'development land Samaná',
      ],
    },
    es: {
      title: 'Terrenos en Venta en Samaná, República Dominicana',
      description:
        'Terrenos y solares en venta en Samaná: Las Terrenas, Las Galeras, El Limón y Sánchez. Precio por m², revisión de título, acceso y preguntas antes de comprar.',
      eyebrow: 'Guía de propiedad · Provincia de Samaná',
      h1: 'Terrenos en venta en Samaná',
      subtitle: 'Solares residenciales, parcelas para desarrollo y terrenos rurales en toda la provincia de Samaná.',
      intro:
        'Aún hay terrenos disponibles en toda la provincia de Samaná a precios de entrada más bajos que una casa terminada, desde solares residenciales en Las Terrenas y Las Galeras hasta parcelas más grandes cerca de El Limón, Sánchez y la carretera. Se compran para construir una vivienda, desarrollar un proyecto pequeño o mantener a largo plazo, pero el acceso, los servicios y el título varían mucho más que en una propiedad terminada.',
      market:
        'Como referencia para 2026, los terrenos van desde unos US$30–US$80 por m² en parcelas rurales o interiores con acceso básico, hasta US$80–US$150 por m² en solares con servicios en zonas en crecimiento, y US$150–US$250 o más por m² cerca de playas privilegiadas o comunidades consolidadas. Confirma siempre los m² exactos, el frente, la topografía y si el precio incluye planos aprobados.',
      priceBands: [
        { label: 'Parcelas rurales o interiores', range: 'US$30 – US$80 por m²' },
        { label: 'Solares con servicios en zonas en crecimiento', range: 'US$80 – US$150 por m²' },
        { label: 'Solares privilegiados cerca de playas o proyectos', range: 'US$150 – US$250+ por m²' },
      ],
      checklistTitle: 'Qué verificar antes de comprar un terreno en Samaná',
      checklist: [
        'Certificado de título y deslinde reciente firmado por agrimensor que confirme linderos, área y acceso vial.',
        'Uso de suelo, zonificación, densidad permitida, restricciones ambientales o costeras y servidumbres de servicios.',
        'Costo real de construcción: camino de acceso, conexión eléctrica, pozo o tanque de agua, séptico, limpieza y permisos.',
        'Verificar ocupantes, disputas de linderos, reclamos agrícolas o gravámenes antes de pagar un depósito.',
      ],
      faqs: [
        {
          q: '¿Cuánto cuesta un terreno en Samaná?',
          a: 'Como referencia para 2026, los terrenos van de unos US$30–US$80 por m² en parcelas rurales o interiores, US$80–US$150 por m² en solares con servicios en zonas en crecimiento y US$150–US$250 o más por m² cerca de playas privilegiadas o comunidades consolidadas. El acceso, los servicios y un título limpio explican gran parte de las diferencias.',
        },
        {
          q: '¿Pueden los extranjeros comprar terrenos en República Dominicana?',
          a: 'Sí. Los extranjeros pueden ser propietarios de terrenos con título claro y los mismos derechos que los ciudadanos. Sin residencia permanente, necesitan un RNC dominicano y un mandatario fiduciario local para asuntos de terreno. Las zonas fronterizas y ciertas áreas protegidas tienen restricciones especiales, por lo que conviene asesoría legal independiente.',
        },
        {
          q: '¿Qué debo revisar antes de comprar un solar para construir?',
          a: 'Verifica título, deslinde y acceso; confirma que el solar se puede conectar legalmente a electricidad y agua; revisa zonificación y permisos de construcción; y compara presupuestos de limpieza, fundación y acceso. Pregunta a vecinos y al ayuntamiento por obras previstas o restricciones.',
        },
      ],
      keywords: [
        'terrenos en venta Samaná',
        'solares en venta Samaná',
        'terrenos en venta Las Terrenas',
        'lotes en venta Las Galeras',
        'comprar terreno Samaná',
      ],
    },
  },
  {
    slug: 'commercial-properties-for-sale-samana',
    locationSlug: 'santa-barbara-de-samana',
    image: '/images/categories/real-estate-agency.webp',
    relatedCategorySlugs: ['real-estate-agency', 'real-estate-consultant', 'real-estate-attorney'],
    relatedGuideSlugs: [
      'buying-property-in-samana-guide',
      'best-areas-to-buy-property-in-samana',
      'selling-a-property-in-samana',
    ],
    relatedPropertySlugs: [
      'land-for-sale-samana',
      'villas-for-sale-las-terrenas',
      'apartments-for-sale-las-terrenas',
    ],
    en: {
      title: 'Commercial Property for Sale in Samaná',
      description:
        'Commercial property for sale in Samaná: shops, restaurants, offices, hotels and mixed-use buildings in Las Terrenas and Santa Bárbara de Samaná. Buyer guide and price ranges.',
      eyebrow: 'Property guide · Samaná province',
      h1: 'Commercial property for sale in Samaná',
      subtitle: 'Storefronts, restaurants, offices, small hotels and mixed-use buildings along Samaná’s busiest corridors.',
      intro:
        'Commercial property in Samaná is concentrated along a few active corridors: the centre of Las Terrenas, the main road toward El Portillo, the seafront and commercial centre of Santa Bárbara de Samaná, and smaller tourist strips in Las Galeras and El Limón. Supply is limited and often comes as a mixed-use building with a shop or restaurant below and apartments above.',
      market:
        'Indicative 2026 prices range from around US$80,000–US$250,000 for smaller retail units or local commercial premises to US$250,000–US$600,000 for well-located restaurants, offices or small hotels; prime mixed-use buildings can exceed that. Foot traffic, parking, permitted use, lease history and operating expenses decide whether a commercial purchase makes sense.',
      priceBands: [
        { label: 'Small retail or office units', range: 'US$80,000 – US$250,000' },
        { label: 'Restaurants, bars and boutique retail', range: 'US$250,000 – US$600,000' },
        { label: 'Small hotels and mixed-use buildings', range: 'US$600,000+' },
      ],
      checklistTitle: 'What to check before buying commercial property in Samaná',
      checklist: [
        'Confirm permitted commercial use, tourism or municipal licences, and any alcohol or operating restrictions.',
        'Review existing leases, tenant history, rent collection, security deposits and occupancy rates.',
        'Check foot traffic at different hours, parking access, road works and seasonality in the specific corridor.',
        'Verify title, utilities, building strength and any planned expropriation or zoning change with the municipality.',
      ],
      faqs: [
        {
          q: 'How much does commercial property cost in Samaná?',
          a: 'Indicative 2026 prices start around US$80,000–US$250,000 for small retail or office premises and rise to US$250,000–US$600,000 for established restaurants or small hotels. Prime mixed-use buildings on high-traffic streets can exceed that. Location and the quality of existing leases matter more than the headline size.',
        },
        {
          q: 'Can foreigners own commercial property in the Dominican Republic?',
          a: 'Yes. Foreigners can buy and own commercial real estate with the same rights as citizens. Some activities require special licences (tourism, alcohol, health permits), so check permitted use and whether existing licences transfer with the business.',
        },
        {
          q: 'What should I check before buying a restaurant or hotel in Samaná?',
          a: 'Review the last two years of financial statements, occupancy and average nightly rate, staffing costs, maintenance and the condition of equipment. Confirm permits, lease terms if the land or building is rented, and the reason the owner is selling before making an offer.',
        },
      ],
      keywords: [
        'commercial property for sale Samaná',
        'commercial real estate Samaná',
        'locales comerciales en venta Samaná',
        'restaurant for sale Las Terrenas',
        'hotel for sale Samaná',
      ],
    },
    es: {
      title: 'Locales Comerciales en Venta en Samaná',
      description:
        'Locales comerciales en venta en Samaná: tiendas, restaurantes, oficinas, hoteles y edificios de uso mixto en Las Terrenas y Santa Bárbara de Samaná. Guía y rangos de precios.',
      eyebrow: 'Guía de propiedad · Provincia de Samaná',
      h1: 'Locales comerciales en venta en Samaná',
      subtitle: 'Locales, restaurantes, oficinas, pequeños hoteles y edificios de uso mixto en las zonas de mayor tráfico de Samaná.',
      intro:
        'Las propiedades comerciales en Samaná se concentran en pocos corredores activos: el centro de Las Terrenas, la carretera hacia El Portillo, el malecón y centro comercial de Santa Bárbara de Samaná, y pequeñas zonas turísticas en Las Galeras y El Limón. La oferta es limitada y suele aparecer como edificio de uso mixto, con local o restaurante abajo y apartamentos arriba.',
      market:
        'Los precios orientativos de 2026 van desde US$80,000–US$250,000 para locales pequeños o comercios de barrio hasta US$250,000–US$600,000 para restaurantes, oficinas o pequeños hoteles bien ubicados; los edificios mixtos privilegiados pueden superar eso. El flujo peatonal, el estacionamiento, el uso permitido, el historial de alquileres y los gastos operativos determinan si la compra tiene sentido.',
      priceBands: [
        { label: 'Locales pequeños u oficinas', range: 'US$80,000 – US$250,000' },
        { label: 'Restaurantes, bares y comercio boutique', range: 'US$250,000 – US$600,000' },
        { label: 'Pequeños hoteles y edificios de uso mixto', range: 'US$600,000+' },
      ],
      checklistTitle: 'Qué revisar antes de comprar un local comercial en Samaná',
      checklist: [
        'Confirma uso comercial permitido, licencias turísticas o municipales y restricciones de operación o de alcohol.',
        'Revisa contratos de alquiler vigentes, historial de inquilinos, cobros, depósitos y ocupación.',
        'Evalúa flujo peatonal en distintos horarios, acceso y parqueo, obras viales y estacionalidad del corredor.',
        'Verifica título, servicios, estado estructural y cualquier expropiación o cambio de zonificación previsto con el ayuntamiento.',
      ],
      faqs: [
        {
          q: '¿Cuánto cuesta una propiedad comercial en Samaná?',
          a: 'Como referencia para 2026, los locales pequeños u oficinas rondan US$80,000–US$250,000 y los restaurantes establecidos o pequeños hoteles suelen situarse entre US$250,000 y US$600,000. Los edificios mixtos privilegiados en calles de alto tráfico pueden superar esas cifras. La ubicación y la calidad de los alquileres existentes pesan más que el tamaño.',
        },
        {
          q: '¿Pueden los extranjeros comprar locales comerciales en República Dominicana?',
          a: 'Sí. Los extranjeros pueden comprar y poseer inmuebles comerciales con los mismos derechos que los ciudadanos. Algunas actividades requieren licencias especiales (turismo, alcohol, sanidad), así que verifica el uso permitido y si las licencias existentes se transfieren con el negocio.',
        },
        {
          q: '¿Qué debo revisar antes de comprar un restaurante u hotel en Samaná?',
          a: 'Revisa los últimos dos años de estados financieros, ocupación y tarifa promedio, costos de personal, mantenimiento y estado de los equipos. Confirma permisos, términos del alquiler si el local o inmueble es arrendado y el motivo de venta del propietario antes de hacer una oferta.',
        },
      ],
      keywords: [
        'locales comerciales en venta Samaná',
        'propiedades comerciales Samaná',
        'comprar restaurante Las Terrenas',
        'hotel en venta Samaná',
        'edificio comercial Las Terrenas',
      ],
    },
  },
];

export function getPropertyTypePage(slug: string, locale: Locale): {
  page: PropertyTypePageData;
  content: LocalizedPropertyTypeContent;
} | null {
  const page = propertyTypes.find((item) => item.slug === slug);
  if (!page) return null;
  return { page, content: page[locale] };
}

export function getPropertyTypePages(locale: Locale): Array<{
  page: PropertyTypePageData;
  content: LocalizedPropertyTypeContent;
}> {
  return propertyTypes.map((page) => ({ page, content: page[locale] }));
}

export const propertyTypesHubCopy = {
  en: {
    title: 'Properties for Sale in Samaná: Villas, Condos & Land',
    description:
      'Compare villas, apartments, houses, beachfront homes, land and commercial property for sale in Las Terrenas and across Samaná province, Dominican Republic.',
    eyebrow: 'Buyer guides · Samaná province',
    h1: 'Property for sale in Samaná',
    subtitle: 'Start with the property type you want, then compare areas and local agencies with context.',
    intro:
      'Samaná has several distinct property markets: beach-access condos in Las Terrenas, villas and family homes near town, land across the province and a small commercial segment on the main corridors. Choose a property type below to see indicative 2026 price ranges, what to check before buying and local agencies that can help.',
    cta: 'Browse featured agencies',
    hubsLabel: 'Property types',
  },
  es: {
    title: 'Propiedades en Venta en Samaná: Villas, Condos y Terrenos',
    description:
      'Compara villas, apartamentos, casas, propiedades frente al mar, terrenos y locales comerciales en venta en Las Terrenas y toda la provincia de Samaná, República Dominicana.',
    eyebrow: 'Guías de compra · Provincia de Samaná',
    h1: 'Propiedades en venta en Samaná',
    subtitle: 'Empieza por el tipo de propiedad que buscas y luego compara zonas y agencias locales con contexto.',
    intro:
      'Samaná tiene varios mercados distintos: condos con acceso a playa en Las Terrenas, villas y casas familiares cerca del centro, terrenos en toda la provincia y un segmento comercial pequeño en los corredores principales. Elige un tipo de propiedad para ver rangos orientativos de precios 2026, qué revisar antes de comprar y agencias locales que pueden ayudarte.',
    cta: 'Ver agencias destacadas',
    hubsLabel: 'Tipos de propiedad',
  },
} as const;
