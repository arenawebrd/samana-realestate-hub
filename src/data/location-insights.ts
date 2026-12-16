import type { Locale } from '../i18n/config';

export interface LocalizedText {
  en: string;
  es: string;
}

export interface LocationInsight {
  slug: string;
  gettingThere: LocalizedText;
  marketPulse: LocalizedText;
  risks: { en: string[]; es: string[] };
  sourceIds: string[];
}

export const locationInsights: Record<string, LocationInsight> = {
  'las-terrenas': {
    slug: 'las-terrenas',
    gettingThere: {
      en: 'About 45–60 minutes by road from El Catey International Airport (AZS) in Sánchez. Many international travellers fly to Santo Domingo (roughly 2–3 hours by road), Puerto Plata or Punta Cana and drive. A car is practical for beaches and services spread along the coast.',
      es: 'A unos 45–60 minutos por carretera del Aeropuerto Internacional El Catey (AZS) en Sánchez. Muchos viajeros internacionales vuelan a Santo Domingo (unas 2–3 horas por carretera), Puerto Plata o Punta Cana y conducen. Un auto es práctico para playas y servicios dispersos en la costa.',
    },
    marketPulse: {
      en: 'The peninsula’s most liquid and international market: restaurants, bilingual services, beaches and the deepest short-term rental base in Samaná. Analysis of MITUR data cited by CLIC Inmobiliaria estimates around 2,092 active short-term listings in Las Terrenas against roughly 2,775 hotel rooms across the whole peninsula; MITUR reported Samaná hotel occupancy near 59% in 2025. Growth is real but strained: local reporting in 2025 described 30+ projects and around 5,000 rooms under construction alongside water shortages, power complaints and drainage failures.',
      es: 'El mercado más líquido e internacional de la península: restaurantes, servicios bilingües, playas y la base de alquiler corto más profunda de Samaná. Un análisis de datos de MITUR citado por CLIC Inmobiliaria estima unas 2,092 listas activas de alquiler corto en Las Terrenas frente a unas 2,775 habitaciones hoteleras en toda la península; MITUR reportó una ocupación hotelera de Samaná cercana al 59% en 2025. El crecimiento es real pero tenso: la prensa local describió en 2025 más de 30 proyectos y unas 5,000 habitaciones en construcción junto a escasez de agua, quejas eléctricas y fallas de drenaje.',
    },
    risks: {
      en: [
        'Water supply and drainage: shortages, protests and flood exposure documented in 2025; check storage, pressure and street drainage.',
        'Electricity reliability: tourism associations have requested structural fixes for Las Terrenas and El Limón; budget backup power.',
        'New supply and seasonality: rising inventory can pressure nightly rates; annual occupancy is far below peak-season claims.',
        'Environmental constraints: wetland filling, erosion and the 60-metre public coastal zone require survey and permit checks.',
      ],
      es: [
        'Agua y drenaje: escasez, protestas y exposición a inundaciones documentadas en 2025; revisa almacenamiento, presión y drenaje de la calle.',
        'Fiabilidad eléctrica: asociaciones turísticas han pedido soluciones estructurales para Las Terrenas y El Limón; presupuesta respaldo.',
        'Nueva oferta y estacionalidad: más inventario puede presionar tarifas; la ocupación anual está muy por debajo de la temporada alta.',
        'Límites ambientales: relleno de humedales, erosión y franja costera pública de 60 metros exigen revisión de deslinde y permisos.',
      ],
    },
    sourceIds: [
      'hoyTerransBoom',
      'placcTerrenas',
      'nuevoDiarioWater',
      'diarioLibrePower',
      'listinEnvironment',
      'clicMitur',
      'miturMemory2025',
      'evalúaMarket',
      'drlistingsSamana',
    ],
  },
  'las-galeras': {
    slug: 'las-galeras',
    gettingThere: {
      en: 'At the eastern tip of the peninsula, roughly 30–40 minutes from Santa Bárbara de Samaná and about 1h15–1h30 from El Catey airport by road. A vehicle is needed for beaches, services and day trips.',
      es: 'En el extremo este de la península, a unos 30–40 minutos de Santa Bárbara de Samaná y alrededor de 1h15–1h30 del aeropuerto El Catey por carretera. Se necesita vehículo para playas, servicios y excursiones.',
    },
    marketPulse: {
      en: 'A nature-led, low-density market: around 130 km² and roughly 35% protected territory according to local destination data, with Playa Rincón, Frontón and diving anchoring tourism. The 700-hectare Rincón Bay masterplan signals long-term luxury ambitions, but it is a multi-year project with permitting, execution and absorption risk. Rental demand is seasonal and boutique, and resale is thin — plan for a long hold.',
      es: 'Un mercado de baja densidad y naturaleza: unos 130 km² y cerca del 35% de territorio protegido según datos turísticos locales, con Playa Rincón, Frontón y el buceo como anclas. El masterplan Rincón Bay de 700 hectáreas muestra ambición de lujo a largo plazo, pero es un proyecto plurianual con riesgo de permisos, ejecución y absorción. La demanda de alquiler es estacional y boutique, y la reventa es lenta: planifica una tenencia larga.',
    },
    risks: {
      en: [
        'Thin resale and price discovery: few comparable transactions and longer selling times.',
        'Services and healthcare: limited local services; longer trips for hospitals and major shopping.',
        'Rincón Bay execution and timeline: mega-project plans can change or take far longer than marketing suggests.',
        'Title, access and environment: confirm survey, legal road access, protected areas and the 60-metre coastal setback.',
      ],
      es: [
        'Reventa y precios: pocas transacciones comparables y plazos de venta más largos.',
        'Servicios y salud: oferta local limitada; traslados más largos para hospitales y compras mayores.',
        'Ejecución y plazos de Rincón Bay: los planes de megaproyectos pueden cambiar o tardar mucho más de lo que sugiere el marketing.',
        'Título, acceso y ambiente: confirma deslinde, acceso vial legal, áreas protegidas y retiro costero de 60 metros.',
      ],
    },
    sourceIds: ['lasGalerasOfficial', 'rinconBay', 'listinEnvironment', 'evalúaMarket', 'drlistingsSamana'],
  },
  'santa-barbara-de-samana': {
    slug: 'santa-barbara-de-samana',
    gettingThere: {
      en: 'Around 40–60 minutes by road from El Catey International Airport (AZS) in Sánchez, and roughly 2–2.5 hours from Santo Domingo via the Samaná highway. Arroyo Barril’s domestic airport and port area are west of town.',
      es: 'A unos 40–60 minutos por carretera del Aeropuerto Internacional El Catey (AZS) en Sánchez, y unas 2–2.5 horas desde Santo Domingo por la autopista a Samaná. El aeropuerto doméstico y la zona portuaria de Arroyo Barril quedan al oeste.',
    },
    marketPulse: {
      en: 'Provincial capital and service hub: banks, healthcare, schools, government offices and a Malecón reconstructed with major public investment in 2025. MITUR reported 64,218 cruise passengers in Samaná in 2025 (+46% year on year), and new terminal projects — Samaná Bayport by the capital and Samaná Port in nearby Arroyo Barril — are reshaping the waterfront. Demand is steadier for year-round living and local business; short-term rental depth is much thinner than Las Terrenas.',
      es: 'Capital provincial y centro de servicios: bancos, salud, colegios, oficinas públicas y un Malecón reconstruido con fuerte inversión pública en 2025. MITUR reportó 64,218 cruceristas en Samaná en 2025 (+46% interanual), y nuevos proyectos portuarios —Samaná Bayport junto a la capital y Samaná Port en Arroyo Barril— transforman el frente marítimo. La demanda es más estable para vivir todo el año y negocio local; la profundidad de alquiler corto es mucho menor que en Las Terrenas.',
    },
    risks: {
      en: [
        'Tourism rental demand is less proven than in Las Terrenas; do not underwrite purely on cruise projections.',
        'Older housing stock: check roof, damp, electrical and plumbing systems carefully.',
        'Cruise growth brings congestion and seasonal pressure on services; port project timelines can change.',
        'Flood, drainage and title checks on older or inherited properties.',
      ],
      es: [
        'La demanda de alquiler turístico está menos probada que en Las Terrenas; no evalúes solo con proyecciones de cruceros.',
        'Vivienda más antigua: revisa con cuidado techo, humedad, electricidad y plomería.',
        'El crecimiento de cruceros trae congestión y presión estacional sobre servicios; los plazos portuarios pueden cambiar.',
        'Revisa inundaciones, drenaje y título en propiedades antiguas o heredadas.',
      ],
    },
    sourceIds: ['miturCruises2025', 'portBayport', 'portSamanaPort', 'hoySamanaWorks', 'drlistingsSamana', 'evalúaMarket', 'caribbeanJournal'],
  },
  sanchez: {
    slug: 'sanchez',
    gettingThere: {
      en: 'About 10–15 minutes from El Catey International Airport (AZS) and 20–30 minutes from Santa Bárbara de Samaná; Santo Domingo is roughly 1.5–2 hours by highway. Best suited to travellers with a vehicle.',
      es: 'A unos 10–15 minutos del Aeropuerto Internacional El Catey (AZS) y 20–30 minutos de Santa Bárbara de Samaná; Santo Domingo queda a unas 1.5–2 horas por autopista. Conviene para quienes tienen vehículo.',
    },
    marketPulse: {
      en: 'A historic port town with lower entry prices, larger plots and a more local rhythm than Las Terrenas. El Catey international airport sits in Sánchez, and nearby Arroyo Barril is building the US$68 million Samaná Port cruise terminal — an infrastructure tailwind whose timeline is still under construction. Liquidity is moderate to thin and older titles and buildings require careful checks.',
      es: 'Pueblo portuario histórico con precios de entrada más bajos, parcelas más grandes y un ritmo más local que Las Terrenas. El aeropuerto internacional El Catey está en Sánchez y el cercano Arroyo Barril construye la terminal de cruceros Samaná Port de US$68 millones, un impulso de infraestructura cuyo calendario sigue en obra. La liquidez es moderada a limitada y los títulos y edificaciones antiguas exigen revisión cuidadosa.',
    },
    risks: {
      en: [
        'Lower liquidity and fewer international buyers than Las Terrenas.',
        'Older buildings and titles: renovation budgets and title/survey issues are more common.',
        'Flooding and drainage near the bay or rivers; confirm legal utility connections.',
        'Cruise/port benefits depend on project completion and local spillover; avoid speculative pricing.',
      ],
      es: [
        'Menor liquidez y menos compradores internacionales que en Las Terrenas.',
        'Edificaciones y títulos antiguos: son más comunes los sobrecostos de remodelación y problemas de título/deslinde.',
        'Inundaciones y drenaje cerca de la bahía o ríos; confirma conexiones legales de servicios.',
        'Los beneficios del puerto dependen de su culminación y derrame local; evita precios especulativos.',
      ],
    },
    sourceIds: ['drlistingsSamana', 'portSamanaPort', 'dr1Port', 'hoySamanaWorks', 'evalúaMarket'],
  },
  'el-valle': {
    slug: 'el-valle',
    gettingThere: {
      en: 'About 25–35 minutes east of Santa Bárbara de Samaná by road and roughly 1h15–1h30 from El Catey airport. A vehicle is essential.',
      es: 'A unos 25–35 minutos al este de Santa Bárbara de Samaná por carretera y alrededor de 1h15–1h30 del aeropuerto El Catey. El vehículo es imprescindible.',
    },
    marketPulse: {
      en: 'A low-density eco-coast between rainforest hills and a broad beach, appealing to privacy seekers, eco-lodges and boutique retreats. The market is small and buyer-specific, with few comparable sales and limited services. Environmental permits, access and utilities are decisive; this is a long-term lifestyle and nature play rather than a liquid rental market.',
      es: 'Una costa eco de baja densidad entre colinas de selva y una playa amplia, atractiva para quien busca privacidad, eco-lodges y retiros boutique. El mercado es pequeño y específico, con pocas ventas comparables y servicios limitados. Permisos ambientales, accesos y servicios son decisivos; es una apuesta de estilo de vida y naturaleza a largo plazo más que un mercado líquido de alquiler.',
    },
    risks: {
      en: [
        'Very thin market and limited exit options.',
        'Road access, water, electricity and internet require property-specific verification.',
        'Environmental and coastal rules (forest, rivers, 60-metre zone, protected areas) can restrict development.',
        'Construction logistics and permitting can extend timelines and budgets.',
      ],
      es: [
        'Mercado muy limitado y pocas opciones de salida.',
        'Accesos, agua, electricidad e internet requieren verificación específica de cada propiedad.',
        'Normas ambientales y costeras (bosque, ríos, franja de 60 metros, áreas protegidas) pueden restringir el desarrollo.',
        'La logística de construcción y los permisos pueden alargar plazos y presupuestos.',
      ],
    },
    sourceIds: ['listinEnvironment', 'law305', 'evalúaMarket', 'drlistingsSamana'],
  },
  'el-limon': {
    slug: 'el-limon',
    gettingThere: {
      en: 'Roughly 25–30 minutes from Santa Bárbara de Samaná and Las Terrenas, and around 45–60 minutes from El Catey airport. Roads are narrower, so a vehicle is needed.',
      es: 'A unos 25–30 minutos de Santa Bárbara de Samaná y Las Terrenas, y alrededor de 45–60 minutos del aeropuerto El Catey. Los caminos son más estrechos, así que se necesita vehículo.',
    },
    marketPulse: {
      en: 'A rural, hilly district known for Salto El Limón waterfall, fincas and hillside land. Entry prices are lower and plots larger, but services are limited and tourism spend is concentrated around day trips rather than overnight stays. Eco-lodge and small hospitality projects can work with a clear concept; local tourism associations have flagged electricity reliability as a concern.',
      es: 'Un distrito rural y montañoso conocido por el Salto El Limón, fincas y terrenos en ladera. Los precios de entrada son más bajos y las parcelas más grandes, pero los servicios son limitados y el gasto turístico se concentra en excursiones de un día más que en pernocta. Eco-lodges y pequeños proyectos de hospitalidad pueden funcionar con un concepto claro; asociaciones turísticas locales han señalado la fiabilidad eléctrica como preocupación.',
    },
    risks: {
      en: [
        'Power and water reliability; budget solar/generator and storage.',
        'Road access, gradients and drainage on hillside plots.',
        'Land classification, water rights and environmental permits for eco or agricultural use.',
        'Small rental pool and limited resale liquidity.',
      ],
      es: [
        'Fiabilidad de energía y agua; presupuesta solar/generador y almacenamiento.',
        'Accesos viales, pendientes y drenaje en parcelas de ladera.',
        'Clasificación del suelo, derechos de agua y permisos ambientales para uso eco o agrícola.',
        'Poca oferta de alquiler y liquidez limitada de reventa.',
      ],
    },
    sourceIds: ['diarioLibrePower', 'listinEnvironment', 'evalúaMarket', 'drlistingsSamana'],
  },
  'arroyo-barril': {
    slug: 'arroyo-barril',
    gettingThere: {
      en: 'About 10–15 minutes west of Santa Bárbara de Samaná and roughly 45–60 minutes from El Catey International Airport (AZS). Arroyo Barril has a domestic airport; international flights use El Catey in Sánchez.',
      es: 'A unos 10–15 minutos al oeste de Santa Bárbara de Samaná y alrededor de 45–60 minutos del Aeropuerto Internacional El Catey (AZS). Arroyo Barril tiene aeropuerto doméstico; los vuelos internacionales usan El Catey en Sánchez.',
    },
    marketPulse: {
      en: 'An emerging port and logistics district on Samaná Bay. The US$68 million Samaná Port cruise terminal public-private project at the old Puerto Duarte began construction in 2025, with authorities projecting a first cruise call in late 2026 and significant direct and indirect jobs. Local roads and public spaces have received investment. The thesis is infrastructure-led but early: land prices can anticipate benefits that take years to arrive.',
      es: 'Un distrito portuario y logístico emergente en la bahía de Samaná. El proyecto público-privado de la terminal de cruceros Samaná Port de US$68 millones en el antiguo Puerto Duarte inició obras en 2025, con proyección oficial de primera escala a finales de 2026 y empleos directos e indirectos significativos. Se ha invertido en calles y espacios públicos locales. La tesis es de infraestructura pero temprana: los precios del suelo pueden anticipar beneficios que tardan años en llegar.',
    },
    risks: {
      en: [
        'Timeline risk: terminal opening and visitor volumes are projections until operations are proven.',
        'Flooding and drainage near the bay and low-lying areas.',
        'Speculative land pricing; verify zoning, airport-area restrictions and title.',
        'Environmental and social impacts of port growth; services and housing are still developing.',
      ],
      es: [
        'Riesgo de calendario: apertura y volúmenes de visitantes son proyecciones hasta que la operación se demuestre.',
        'Inundaciones y drenaje cerca de la bahía y zonas bajas.',
        'Precios de suelo especulativos; verifica zonificación, restricciones del área aeroportuaria y título.',
        'Impactos ambientales y sociales del crecimiento portuario; servicios y vivienda aún en desarrollo.',
      ],
    },
    sourceIds: ['portSamanaPort', 'dr1Port', 'arroyoBarrilGov', 'hoySamanaWorks', 'drlistingsSamana', 'evalúaMarket'],
  },
};

export function getLocationInsight(slug: string): LocationInsight | undefined {
  return locationInsights[slug];
}

export function pickInsightText(value: LocalizedText, locale: Locale): string {
  return value[locale];
}
