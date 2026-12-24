import type { Locale } from '../i18n/config';

export interface NeighborhoodFaq {
  q: string;
  a: string;
}

export interface NeighborhoodPriceBand {
  label: string;
  range: string;
}

export interface NeighborhoodThingToKnow {
  title: string;
  text: string;
}

export interface LocalizedNeighborhoodContent {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  subtitle: string;
  intro: string;
  character: string;
  bestFor: string[];
  market: string;
  priceBands: NeighborhoodPriceBand[];
  thingsTitle: string;
  thingsToKnow: NeighborhoodThingToKnow[];
  faqs: NeighborhoodFaq[];
  keywords: string[];
}

export interface NeighborhoodPageData {
  /** Canonical English slug. */
  slug: string;
  /** Canonical Spanish slug. */
  slugEs: string;
  locationSlug: string;
  image: string;
  propertyTypeSlugs: string[];
  relatedGuideSlugs: string[];
  en: LocalizedNeighborhoodContent;
  es: LocalizedNeighborhoodContent;
}

export const neighborhoods: NeighborhoodPageData[] = [
  {
    slug: 'playa-bonita',
    slugEs: 'playa-bonita',
    locationSlug: 'las-terrenas',
    image: '/images/locations/las-terrenas.webp',
    propertyTypeSlugs: [
      'villas-for-sale-las-terrenas',
      'beachfront-properties-for-sale-las-terrenas',
      'apartments-for-sale-las-terrenas',
    ],
    relatedGuideSlugs: [
      'best-areas-to-buy-property-in-samana',
      'buying-property-in-samana-guide',
      'living-in-las-terrenas-guide',
    ],
    en: {
      title: 'Playa Bonita, Las Terrenas: Villas, Condos & Area Guide',
      description:
        'Living and buying property in Playa Bonita, Las Terrenas: beachfront villas, boutique condos, indicative 2026 prices, rental appeal and what to check before buying.',
      eyebrow: 'Neighborhood guide · Las Terrenas',
      h1: 'Playa Bonita',
      subtitle: 'Las Terrenas’ classic upscale beach address, halfway between town comfort and a quieter coastline.',
      intro:
        'Playa Bonita sits roughly 4 km west of the centre of Las Terrenas, where the town’s lively beach strip gives way to a rockier, more intimate cove lined with villas, small hotels and a handful of low-rise condominium buildings. It has long been one of the most recognised addresses on the Samaná coast because the beach is walkable, the water is swimmable in calm weather and the views toward the headland feel less built-up than the town centre.',
      character:
        'Upscale, low-rise and mostly residential, with a small cluster of restaurants and beach bars. Buyers choose Playa Bonita for beach access, privacy and a calmer atmosphere while keeping the town centre 10–15 minutes away by car or taxi.',
      bestFor: [
        'Buyers wanting a recognised beach address with strong short-term rental appeal.',
        'Couples and families looking for a lock-up-and-leave villa or condo near a swimmable beach.',
        'Owners who prefer low-rise buildings and a quieter evening scene than the town centre.',
      ],
      market:
        'Indicative 2026 prices in Playa Bonita reflect its beachside premium: modern condos typically range from around US$180,000 to US$350,000, villas with pools commonly run from US$650,000 to US$1.2M, and beachfront estates can exceed US$2M. The gap between similar listings usually comes down to how close the property is to the sand, whether the view is protected, the condition of the building and the quality of rental management.',
      priceBands: [
        { label: 'Condos and apartments near the beach', range: 'US$180,000 – US$350,000' },
        { label: 'Villas with pool and beach access', range: 'US$650,000 – US$1.2M' },
        { label: 'Beachfront villas and estates', range: 'US$2M+' },
      ],
      thingsTitle: 'What to know before buying in Playa Bonita',
      thingsToKnow: [
        {
          title: 'Beach access is not all equal',
          text: 'Some properties sit across the coastal road from the sand and others have direct access. Confirm legal pedestrian access to the beach and whether the seller or community holds any beachfront concession.',
        },
        {
          title: 'Check building rules and rental demand',
          text: 'Ask for the condominium bylaws, short-term rental rules, HOA fees and reserve fund. Request actual occupancy and net income for comparable units rather than developer projections.',
        },
        {
          title: 'Test the utilities',
          text: 'Water storage, pressure, generator capacity and internet speed matter for both living and guest reviews. Visit in rainy season if you can and talk to neighbours about power cuts and road conditions.',
        },
      ],
      faqs: [
        {
          q: 'Is Playa Bonita a good area to buy in Las Terrenas?',
          a: 'Yes, for buyers who want a recognised beach address with good short-term rental potential. It is more expensive than inland Las Terrenas, so compare total costs, HOA fees and actual rental performance before deciding.',
        },
        {
          q: 'How far is Playa Bonita from the centre of Las Terrenas?',
          a: 'Playa Bonita is about 4 km west of the town centre, roughly 10–15 minutes by car or taxi depending on traffic. It is not a casual walk for daily errands, so most owners keep a car or use local taxis and motoconchos.',
        },
        {
          q: 'Are there restaurants and services in Playa Bonita?',
          a: 'There is a small selection of beach restaurants, bars and hotels along the Playa Bonita road. For supermarkets, banks, pharmacies and schools you will drive to the town centre, which is close by car.',
        },
      ],
      keywords: [
        'Playa Bonita Las Terrenas real estate',
        'Playa Bonita villas for sale',
        'Playa Bonita Las Terrenas houses',
        'Playa Bonita Samaná property',
        'buy property Playa Bonita',
      ],
    },
    es: {
      title: 'Playa Bonita, Las Terrenas: Villas, Condos y Guía de Zona',
      description:
        'Vivir y comprar propiedad en Playa Bonita, Las Terrenas: villas frente al mar, condos boutique, precios orientativos 2026, atractivo de alquiler y qué revisar antes de comprar.',
      eyebrow: 'Guía de zona · Las Terrenas',
      h1: 'Playa Bonita',
      subtitle: 'La dirección de playa más reconocible de Las Terrenas, entre la comodidad del centro y una costa más tranquila.',
      intro:
        'Playa Bonita está a unos 4 km al oeste del centro de Las Terrenas, donde la animada franja de playa del pueblo da paso a una cala más rocosa e íntima, bordeada de villas, pequeños hoteles y algunos edificios de condominios de baja altura. Es una de las direcciones más reconocidas de la costa de Samaná porque la playa es accesible a pie, el agua es apta para bañarse con mar calmado y las vistas hacia la punta se sienten menos construidas que el centro.',
      character:
        'Exclusiva, de baja altura y mayoritariamente residencial, con un pequeño grupo de restaurantes y chiringuitos. Los compradores eligen Playa Bonita por el acceso a la playa, la privacidad y un ambiente más tranquilo, a 10–15 minutos del centro en auto o taxi.',
      bestFor: [
        'Compradores que buscan una dirección de playa reconocida con buen potencial de alquiler corto.',
        'Parejas y familias que quieren una villa o condo fácil de cerrar cerca de una playa apta para nadar.',
        'Propietarios que prefieren edificios de baja altura y una vida nocturna más tranquila que el centro.',
      ],
      market:
        'Los precios orientativos de 2026 en Playa Bonita reflejan su prima playera: los condos modernos suelen situarse entre US$180,000 y US$350,000, las villas con piscina suelen ir de US$650,000 a US$1.2M y las propiedades frente al mar pueden superar US$2M. La diferencia entre listados similares depende de la cercanía a la arena, de si la vista está protegida, del estado del edificio y de la calidad de la administración de alquiler.',
      priceBands: [
        { label: 'Condos y apartamentos cerca de la playa', range: 'US$180,000 – US$350,000' },
        { label: 'Villas con piscina y acceso a playa', range: 'US$650,000 – US$1.2M' },
        { label: 'Villas y propiedades frente al mar', range: 'US$2M+' },
      ],
      thingsTitle: 'Qué saber antes de comprar en Playa Bonita',
      thingsToKnow: [
        {
          title: 'No todos los accesos a la playa son iguales',
          text: 'Algunas propiedades están cruzando la carretera costera y otras tienen acceso directo a la arena. Confirma el acceso peatonal legal a la playa y si el vendedor o la comunidad tiene alguna concesión frente al mar.',
        },
        {
          title: 'Revisa reglamento y demanda de alquiler',
          text: 'Pide el reglamento del condominio, normas de alquiler corto, cuotas de mantenimiento y fondo de reserva. Solicita ocupación e ingresos netos reales de unidades comparables, no proyecciones del desarrollador.',
        },
        {
          title: 'Prueba los servicios',
          text: 'Almacenamiento y presión de agua, capacidad del generador y velocidad de internet importan para vivir y para las reseñas de huéspedes. Visita en temporada de lluvias si puedes y pregunta a vecinos por cortes de luz y estado de la vía.',
        },
      ],
      faqs: [
        {
          q: '¿Es buena zona para comprar Playa Bonita en Las Terrenas?',
          a: 'Sí, para compradores que buscan una dirección de playa reconocida con buen potencial de alquiler corto. Es más cara que el interior de Las Terrenas, así que compara costos totales, cuotas y rendimiento real de alquiler antes de decidir.',
        },
        {
          q: '¿A qué distancia está Playa Bonita del centro de Las Terrenas?',
          a: 'Playa Bonita está a unos 4 km al oeste del centro, aproximadamente 10–15 minutos en auto o taxi según el tráfico. No es un paseo cómodo para diligencias diarias, así que la mayoría de propietarios tiene auto o usa taxis y motoconchos locales.',
        },
        {
          q: '¿Hay restaurantes y servicios en Playa Bonita?',
          a: 'Hay una pequeña selección de restaurantes de playa, bares y hoteles a lo largo de la carretera de Playa Bonita. Para supermercados, bancos, farmacias y colegios tendrás que ir al centro, que está cerca en auto.',
        },
      ],
      keywords: [
        'Playa Bonita Las Terrenas bienes raíces',
        'villas en venta Playa Bonita',
        'casas en venta Playa Bonita Las Terrenas',
        'propiedades Playa Bonita Samaná',
        'comprar propiedad Playa Bonita',
      ],
    },
  },
  {
    slug: 'punta-popy',
    slugEs: 'punta-popy',
    locationSlug: 'las-terrenas',
    image: '/images/categories/apartment-complex.webp',
    propertyTypeSlugs: [
      'apartments-for-sale-las-terrenas',
      'homes-for-sale-las-terrenas',
      'villas-for-sale-las-terrenas',
    ],
    relatedGuideSlugs: [
      'living-in-las-terrenas-guide',
      'best-areas-to-buy-property-in-samana',
      'cost-of-buying-property-dominican-republic',
    ],
    en: {
      title: 'Punta Popy, Las Terrenas: Condos, Homes & Area Guide',
      description:
        'Living and buying in Punta Popy, Las Terrenas: calm swimming beach, walkable condos and homes, indicative 2026 prices, rental demand and buyer checklist.',
      eyebrow: 'Neighborhood guide · Las Terrenas',
      h1: 'Punta Popy',
      subtitle: 'The calm, walkable beach neighbourhood just west of the town centre.',
      intro:
        'Punta Popy is the gentle curve of beach immediately west of central Las Terrenas, where the town’s main strip fades into a quieter residential neighbourhood. The water is usually calm, the sand is wide and the location is one of the few in Las Terrenas where you can realistically walk to restaurants, small shops and the beach from a condo or house without depending on a car every day.',
      character:
        'Relaxed and mixed: local homes, small gated developments, restaurants and beachfront condos share the same few streets. It appeals to buyers who want a practical base in town, easy beach access and a neighbourhood that stays active year-round rather than only in high season.',
      bestFor: [
        'Remote workers and couples who want to walk to the beach, cafés and services.',
        'Buyers comparing condos with lower entry prices than Playa Bonita or Las Ballenas.',
        'Owners who value year-round local life over a gated-resort atmosphere.',
      ],
      market:
        'Indicative 2026 prices in Punta Popy are more accessible than the premium beachfront neighbourhoods: apartments and condos commonly range from around US$120,000 to US$280,000, while townhouses and detached homes run from roughly US$250,000 to US$550,000. Beach-access villas and larger renovated properties can reach US$650,000 or more. Condition, parking, noise and the quality of the building management drive the differences.',
      priceBands: [
        { label: 'Apartments and condos', range: 'US$120,000 – US$280,000' },
        { label: 'Townhouses and homes', range: 'US$250,000 – US$550,000' },
        { label: 'Beach-access villas and larger homes', range: 'US$650,000+' },
      ],
      thingsTitle: 'What to know before buying in Punta Popy',
      thingsToKnow: [
        {
          title: 'Street-by-street differences',
          text: 'A property one street closer to the beach or the main road can feel very different at night. Visit at different hours, check noise from bars and traffic, and confirm parking arrangements.',
        },
        {
          title: 'Older buildings need a closer look',
          text: 'Some buildings predate current construction standards. Review roof, electrical, plumbing, lift and generator condition, plus the reserve fund and pending repairs.',
        },
        {
          title: 'Rental rules and guest expectations',
          text: 'Walkability and calm water make Punta Popy popular with families and remote workers, but check the building’s short-term rental rules and whether the area gets noisy during holidays.',
        },
      ],
      faqs: [
        {
          q: 'Is Punta Popy walkable to Las Terrenas town centre?',
          a: 'Yes. Punta Popy is immediately west of the centre and one of the most walkable neighbourhoods in Las Terrenas. Depending on the exact address, restaurants, small shops and the beach are within a 5–20 minute walk.',
        },
        {
          q: 'How much do condos cost in Punta Popy?',
          a: 'Indicative 2026 prices for apartments and condos commonly range from about US$120,000 to US$280,000, with townhouses and homes around US$250,000–US$550,000. Larger beach-access properties can cost more. Compare building condition, HOA fees and rental rules before making an offer.',
        },
        {
          q: 'Is Punta Popy good for short-term rentals?',
          a: 'Its calm beach, walkability and proximity to restaurants make it popular with families and long-stay guests. Check the specific building’s rental rules, management options, noise and actual occupancy data before projecting returns.',
        },
      ],
      keywords: [
        'Punta Popy Las Terrenas real estate',
        'Punta Popy condos for sale',
        'Punta Popy houses',
        'apartments Las Terrenas Punta Popy',
        'buy property Punta Popy',
      ],
    },
    es: {
      title: 'Punta Popy, Las Terrenas: Condos, Casas y Guía de Zona',
      description:
        'Vivir y comprar en Punta Popy, Las Terrenas: playa tranquila, condos y casas caminables, precios orientativos 2026, demanda de alquiler y checklist de compra.',
      eyebrow: 'Guía de zona · Las Terrenas',
      h1: 'Punta Popy',
      subtitle: 'El barrio de playa tranquilo y caminable justo al oeste del centro.',
      intro:
        'Punta Popy es la curva suave de playa inmediatamente al oeste del centro de Las Terrenas, donde la franja principal del pueblo da paso a un barrio residencial más tranquilo. El agua suele estar calmada, la arena es amplia y es una de las pocas zonas de Las Terrenas donde realmente puedes caminar desde un condo o casa hasta restaurantes, comercios pequeños y la playa sin depender del auto todos los días.',
      character:
        'Tranquilo y mixto: casas locales, pequeños proyectos cerrados, restaurantes y condos frente a la playa comparten unas pocas calles. Atrae a compradores que buscan una base práctica en el pueblo, acceso fácil a la playa y un barrio activo todo el año, no solo en temporada alta.',
      bestFor: [
        'Trabajadores remotos y parejas que quieren caminar a la playa, cafés y servicios.',
        'Compradores que buscan condos con precios de entrada menores que Playa Bonita o Las Ballenas.',
        'Propietarios que valoran la vida local todo el año por encima de un ambiente de resort cerrado.',
      ],
      market:
        'Los precios orientativos de 2026 en Punta Popy son más accesibles que los barrios playeros premium: los apartamentos y condos suelen ir de unos US$120,000 a US$280,000, mientras que los townhouses y casas independientes van de aproximadamente US$250,000 a US$550,000. Las villas con acceso a playa y propiedades grandes renovadas pueden llegar a US$650,000 o más. El estado, el parqueo, el ruido y la calidad de la administración del edificio marcan las diferencias.',
      priceBands: [
        { label: 'Apartamentos y condos', range: 'US$120,000 – US$280,000' },
        { label: 'Townhouses y casas', range: 'US$250,000 – US$550,000' },
        { label: 'Villas con acceso a playa y casas grandes', range: 'US$650,000+' },
      ],
      thingsTitle: 'Qué saber antes de comprar en Punta Popy',
      thingsToKnow: [
        {
          title: 'Diferencias calle por calle',
          text: 'Una propiedad una calle más cerca de la playa o de la vía principal puede sentirse muy distinta de noche. Visita a distintas horas, revisa el ruido de bares y tráfico y confirma las opciones de parqueo.',
        },
        {
          title: 'Los edificios antiguos requieren más revisión',
          text: 'Algunos edificios son anteriores a los estándares actuales de construcción. Revisa techo, instalación eléctrica, plomería, ascensor y generador, además del fondo de reserva y reparaciones pendientes.',
        },
        {
          title: 'Normas de alquiler y expectativas del huésped',
          text: 'La cercanía a todo y el mar calmado hacen de Punta Popy una zona popular con familias y estancias largas, pero revisa las normas de alquiler corto del edificio y si la zona se vuelve ruidosa en feriados.',
        },
      ],
      faqs: [
        {
          q: '¿Se puede caminar de Punta Popy al centro de Las Terrenas?',
          a: 'Sí. Punta Popy está inmediatamente al oeste del centro y es uno de los barrios más caminables de Las Terrenas. Según la dirección exacta, restaurantes, comercios y la playa quedan a 5–20 minutos a pie.',
        },
        {
          q: '¿Cuánto cuestan los condos en Punta Popy?',
          a: 'Como referencia para 2026, los apartamentos y condos suelen costar entre unos US$120,000 y US$280,000, y los townhouses y casas entre US$250,000 y US$550,000. Las propiedades grandes con acceso a playa pueden costar más. Compara estado del edificio, cuotas y normas de alquiler antes de ofertar.',
        },
        {
          q: '¿Es buena Punta Popy para alquiler corto?',
          a: 'Su playa calmada, la posibilidad de caminar y la cercanía a restaurantes la hacen popular con familias y huéspedes de estancia larga. Revisa las normas de alquiler del edificio, opciones de administración, ruido y datos reales de ocupación antes de proyectar retornos.',
        },
      ],
      keywords: [
        'Punta Popy Las Terrenas bienes raíces',
        'condos en venta Punta Popy',
        'casas Punta Popy',
        'apartamentos Las Terrenas Punta Popy',
        'comprar propiedad Punta Popy',
      ],
    },
  },
  {
    slug: 'coson',
    slugEs: 'playa-coson',
    locationSlug: 'las-terrenas',
    image: '/images/locations/las-galeras.webp',
    propertyTypeSlugs: [
      'villas-for-sale-las-terrenas',
      'beachfront-properties-for-sale-las-terrenas',
      'land-for-sale-samana',
    ],
    relatedGuideSlugs: [
      'best-areas-to-buy-property-in-samana',
      'foreigners-buying-property-dominican-republic',
      'buying-property-in-samana-guide',
    ],
    en: {
      title: 'Playa Cosón, Las Terrenas: Villas, Land & Area Guide',
      description:
        'Buying in Playa Cosón, Las Terrenas: long wild beach, private villas, large lots, indicative 2026 prices and the coastal, access and title checks that matter most.',
      eyebrow: 'Neighborhood guide · Las Terrenas',
      h1: 'Playa Cosón',
      subtitle: 'A long, open beach east of town for buyers who value space, privacy and surf over walkability.',
      intro:
        'Playa Cosón stretches along the coast east of Las Terrenas, a broad sweep of sand and palm trees backed by hills and low-density residential developments. It feels far removed from the town centre even though it is only a 10–20 minute drive away depending on the road and traffic. The beach is known for its natural beauty, surf in livelier conditions and a growing collection of private villas, small gated communities and larger parcels of land.',
      character:
        'Private, nature-led and car-dependent. Cosón attracts owners who want larger lots, ocean views, short-term rental villas or a long-term land hold. Services, shops and restaurants are mostly back in Las Terrenas, so plan for a vehicle and for self-sufficiency on water, power and internet.',
      bestFor: [
        'Buyers seeking privacy, space and a less crowded beach within easy reach of Las Terrenas.',
        'Investors considering a villa rental, a small gated project or a land purchase.',
        'Surfers and nature lovers comfortable with a car-dependent lifestyle.',
      ],
      market:
        'Indicative 2026 prices depend heavily on distance from the sand, access and the status of the land: inland and hillside lots commonly range from around US$80 to US$180 per m², villas with pools and beach access typically run from US$650,000 to US$1.5M, and prime beachfront estates can exceed US$2M. Because parts of the area sit near the coast, setbacks, erosion history and environmental rules need careful verification.',
      priceBands: [
        { label: 'Lots and parcels', range: 'US$80 – US$180 per m²' },
        { label: 'Villas with pool and beach access', range: 'US$650,000 – US$1.5M' },
        { label: 'Beachfront estates', range: 'US$2M+' },
      ],
      thingsTitle: 'What to know before buying in Playa Cosón',
      thingsToKnow: [
        {
          title: 'Coastal legal status comes first',
          text: 'The Dominican coast has a protected public zone under Law 305-68. Confirm whether the land is titled private property or a concession, the measured setback from the shoreline and any environmental restrictions before paying a deposit.',
        },
        {
          title: 'Access, utilities and drainage',
          text: 'Road conditions, water supply, power stability and internet vary across Cosón. Ask how the property is supplied, visit after heavy rain and budget for backup systems and maintenance.',
        },
        {
          title: 'Erosion and storm exposure',
          text: 'Check the shoreline history and consider insurance and landscaping costs. A dramatic beachfront view can become a liability if the dune or beach strip shifts over time.',
        },
      ],
      faqs: [
        {
          q: 'Is Playa Cosón good for a holiday rental villa?',
          a: 'Private villas with pools near the beach can attract strong short-term rental demand, especially for groups and special occasions. Returns depend on access, privacy, condition, management and seasonality, so ask for actual net statements rather than gross projections.',
        },
        {
          q: 'How far is Playa Cosón from Las Terrenas?',
          a: 'It is roughly a 10–20 minute drive east of the town centre depending on the road, traffic and the exact location. Most owners rely on a car for groceries, dining and services.',
        },
        {
          q: 'Can foreigners buy land or property in Playa Cosón?',
          a: 'Foreigners can own titled property in the Dominican Republic with the same rights as citizens. Because of the coastal zone and protected-area rules, an independent Dominican attorney and a recent survey are essential before any commitment.',
        },
      ],
      keywords: [
        'Playa Coson Las Terrenas real estate',
        'Coson villas for sale',
        'Coson land for sale',
        'Playa Coson Samana property',
        'beachfront villas Coson',
      ],
    },
    es: {
      title: 'Playa Cosón, Las Terrenas: Villas, Terrenos y Guía de Zona',
      description:
        'Comprar en Playa Cosón, Las Terrenas: playa larga y natural, villas privadas, terrenos amplios, precios orientativos 2026 y las verificaciones costeras, de acceso y de título más importantes.',
      eyebrow: 'Guía de zona · Las Terrenas',
      h1: 'Playa Cosón',
      subtitle: 'Una playa larga y abierta al este del pueblo para quien valora espacio, privacidad y surf más que caminar.',
      intro:
        'Playa Cosón se extiende por la costa al este de Las Terrenas, una amplia franja de arena y palmeras respaldada por lomas y desarrollos residenciales de baja densidad. Se siente muy lejos del centro aunque esté a solo 10–20 minutos en auto según la carretera y el tráfico. La playa es conocida por su belleza natural, el surf cuando el mar se mueve y una colección creciente de villas privadas, pequeños proyectos cerrados y parcelas más grandes.',
      character:
        'Privada, natural y dependiente del auto. Cosón atrae a propietarios que quieren terrenos amplios, vistas al mar, villas de alquiler corto o mantener tierra a largo plazo. Los servicios, tiendas y restaurantes están sobre todo en Las Terrenas, así que conviene contar con vehículo y autonomía en agua, electricidad e internet.',
      bestFor: [
        'Compradores que buscan privacidad, espacio y una playa menos concurrida cerca de Las Terrenas.',
        'Inversores que evalúan una villa de alquiler, un pequeño proyecto cerrado o comprar terreno.',
        'Surfistas y amantes de la naturaleza cómodos con un estilo de vida que requiere auto.',
      ],
      market:
        'Los precios orientativos de 2026 dependen mucho de la distancia a la arena, del acceso y del estatus del terreno: las parcelas interiores o en ladera suelen situarse entre US$80 y US$180 por m², las villas con piscina y acceso a playa van de US$650,000 a US$1.5M y las propiedades privilegiadas frente al mar pueden superar US$2M. Como parte de la zona está cerca de la costa, hay que verificar con cuidado retiros, historial de erosión y normas ambientales.',
      priceBands: [
        { label: 'Solares y parcelas', range: 'US$80 – US$180 por m²' },
        { label: 'Villas con piscina y acceso a playa', range: 'US$650,000 – US$1.5M' },
        { label: 'Propiedades frente al mar', range: 'US$2M+' },
      ],
      thingsTitle: 'Qué saber antes de comprar en Playa Cosón',
      thingsToKnow: [
        {
          title: 'Primero, el estatus legal costero',
          text: 'La costa dominicana tiene una zona pública protegida bajo la Ley 305-68. Confirma si el terreno es propiedad privada con título o concesión, el retiro medido desde la orilla y cualquier restricción ambiental antes de pagar un depósito.',
        },
        {
          title: 'Acceso, servicios y drenaje',
          text: 'El estado de las vías, el suministro de agua, la estabilidad eléctrica e internet varían en Cosón. Pregunta cómo se abastece la propiedad, visita después de lluvias fuertes y presupuesta respaldos y mantenimiento.',
        },
        {
          title: 'Erosión y exposición a tormentas',
          text: 'Revisa el historial de la línea de costa y considera seguro y costo de jardinería. Una vista espectacular frente al mar puede volverse un problema si la duna o la playa cambian con el tiempo.',
        },
      ],
      faqs: [
        {
          q: '¿Es buena Playa Cosón para una villa de alquiler vacacional?',
          a: 'Las villas privadas con piscina cerca de la playa pueden atraer buena demanda de alquiler corto, sobre todo para grupos y ocasiones especiales. El retorno depende del acceso, la privacidad, el estado, la gestión y la temporada; pide estados netos reales y no proyecciones brutas.',
        },
        {
          q: '¿A qué distancia está Playa Cosón de Las Terrenas?',
          a: 'Está a unos 10–20 minutos en auto al este del centro, según la carretera, el tráfico y la ubicación exacta. La mayoría de propietarios depende del auto para compras, restaurantes y servicios.',
        },
        {
          q: '¿Pueden los extranjeros comprar terreno o propiedad en Playa Cosón?',
          a: 'Los extranjeros pueden ser dueños de propiedades con título en República Dominicana con los mismos derechos que los ciudadanos. Por las reglas de zona costera y áreas protegidas, es imprescindible contar con un abogado dominicano independiente y un deslinde reciente antes de comprometerse.',
        },
      ],
      keywords: [
        'Playa Cosón Las Terrenas bienes raíces',
        'villas en venta Cosón',
        'terrenos en venta Cosón',
        'propiedades Playa Cosón Samaná',
        'villas frente al mar Cosón',
      ],
    },
  },
  {
    slug: 'las-ballenas',
    slugEs: 'playa-las-ballenas',
    locationSlug: 'las-terrenas',
    image: '/images/categories/vacation-home-rental.webp',
    propertyTypeSlugs: [
      'villas-for-sale-las-terrenas',
      'apartments-for-sale-las-terrenas',
      'beachfront-properties-for-sale-las-terrenas',
    ],
    relatedGuideSlugs: [
      'best-areas-to-buy-property-in-samana',
      'property-management-and-vacation-rentals-in-samana',
      'living-in-las-terrenas-guide',
    ],
    en: {
      title: 'Playa Las Ballenas, Las Terrenas: Beachfront Property Guide',
      description:
        'Buying in Playa Las Ballenas, Las Terrenas: calm swimmable beach, beachfront condos and villas, indicative 2026 prices, rental potential and due diligence tips.',
      eyebrow: 'Neighborhood guide · Las Terrenas',
      h1: 'Playa Las Ballenas',
      subtitle: 'Las Terrenas’ calm-water beach strip, popular with families and short-term rental guests.',
      intro:
        'Playa Las Ballenas lies just beyond Playa Bonita on the western side of Las Terrenas, along a sheltered bay dotted with small islets that give the area its name. The water is usually calm and shallow enough for families, and the beach is lined with villas, beachfront condominiums, beach clubs and restaurants. It combines a genuine beach-holiday atmosphere with a shorter, quieter strip than the town centre.',
      character:
        'Beach-oriented and international, with a good balance of full-time residents, seasonal owners and rental guests. Buyers are often drawn by the calm sea, walkable beach restaurants and the concentration of well-managed villas and condos with established rental histories.',
      bestFor: [
        'Families and couples who prioritise calm water and beachfront living.',
        'Investors looking for rental-ready condos or villas with proven management.',
        'Buyers who want a beach neighbourhood with restaurants nearby but less nightlife noise than the centre.',
      ],
      market:
        'Indicative 2026 prices for beachfront and beach-access condos typically range from around US$180,000 to US$400,000, while villas with pools commonly run from US$650,000 to US$1.5M and prime beachfront homes can exceed US$2M. Rental performance, building management, beach access and the exact position relative to the water explain most of the price gap between otherwise similar properties.',
      priceBands: [
        { label: 'Condos near the beach', range: 'US$180,000 – US$400,000' },
        { label: 'Villas with pool and beach access', range: 'US$650,000 – US$1.5M' },
        { label: 'Beachfront villas and homes', range: 'US$2M+' },
      ],
      thingsTitle: 'What to know before buying in Las Ballenas',
      thingsToKnow: [
        {
          title: 'Beachfront vs across the road',
          text: 'First-line beachfront commands a large premium. Confirm whether a property across the road has legal beach access and check that views or access are not at risk from future construction.',
        },
        {
          title: 'Rental management makes the difference',
          text: 'Ask who manages the property, what commission and fees apply, and request actual guest occupancy and net income over the last 12–24 months. Strong management often matters more than an extra bedroom.',
        },
        {
          title: 'Flooding, salt and maintenance',
          text: 'Beachfront buildings face higher wear from salt and humidity. Review maintenance history, insurance, reserve funds and drainage around the property.',
        },
      ],
      faqs: [
        {
          q: 'Is Las Ballenas a good beach for swimming?',
          a: 'Yes. The bay is sheltered and the water is often calmer than on other beaches near Las Terrenas, which makes it popular with families and casual swimmers. Conditions still vary with weather and swell.',
        },
        {
          q: 'How much does a beachfront condo cost in Las Ballenas?',
          a: 'Indicative 2026 prices for beachfront and beach-access condos typically range from about US$180,000 to US$400,000, depending on size, condition, building quality and proximity to the sand. Beachfront villas cost considerably more.',
        },
        {
          q: 'Does Las Ballenas get strong short-term rental demand?',
          a: 'Its calm beach, beachfront restaurants and family-friendly profile support solid short-term rental demand. Performance varies by property and management, so ask for actual net statements after commissions, cleaning, utilities, HOA fees and taxes.',
        },
      ],
      keywords: [
        'Playa Las Ballenas real estate',
        'Las Ballenas villas for sale',
        'Las Ballenas beachfront condos',
        'Las Terrenas beachfront property',
        'Las Ballenas Samana property',
      ],
    },
    es: {
      title: 'Playa Las Ballenas, Las Terrenas: Guía de Propiedades Frente al Mar',
      description:
        'Comprar en Playa Las Ballenas, Las Terrenas: playa calmada, condos y villas frente al mar, precios orientativos 2026, potencial de alquiler y consejos de revisión.',
      eyebrow: 'Guía de zona · Las Terrenas',
      h1: 'Playa Las Ballenas',
      subtitle: 'La franja de playa de aguas calmas de Las Terrenas, popular con familias y huéspedes de alquiler corto.',
      intro:
        'Playa Las Ballenas está justo después de Playa Bonita, en el lado oeste de Las Terrenas, a lo largo de una bahía protegida salpicada de pequeños islotes que dan nombre a la zona. El agua suele estar calmada y con poca profundidad para familias, y la playa está bordeada de villas, condominios frente al mar, clubes de playa y restaurantes. Combina un auténtico ambiente de playa con una franja más corta y tranquila que el centro.',
      character:
        'Orientada a la playa e internacional, con buen equilibrio entre residentes todo el año, propietarios de temporada y huéspedes de alquiler. Los compradores se sienten atraídos por el mar calmado, los restaurantes caminables y la concentración de villas y condos bien administrados con historial de alquiler.',
      bestFor: [
        'Familias y parejas que priorizan agua calmada y vivir frente a la playa.',
        'Inversores que buscan condos o villas listos para alquilar con administración probada.',
        'Compradores que quieren un barrio de playa con restaurantes cerca, pero menos ruido nocturno que el centro.',
      ],
      market:
        'Los precios orientativos de 2026 para condos frente al mar o con acceso a playa suelen ir de unos US$180,000 a US$400,000, mientras que las villas con piscina van de US$650,000 a US$1.5M y las casas frente al mar pueden superar US$2M. El rendimiento de alquiler, la administración del edificio, el acceso a la playa y la posición exacta respecto al agua explican casi toda la diferencia de precio.',
      priceBands: [
        { label: 'Condos cerca de la playa', range: 'US$180,000 – US$400,000' },
        { label: 'Villas con piscina y acceso a playa', range: 'US$650,000 – US$1.5M' },
        { label: 'Villas y casas frente al mar', range: 'US$2M+' },
      ],
      thingsTitle: 'Qué saber antes de comprar en Las Ballenas',
      thingsToKnow: [
        {
          title: 'Frente al mar o cruzando la calle',
          text: 'La primera línea frente al mar tiene una prima grande. Confirma si una propiedad cruzando la calle tiene acceso legal a la playa y verifica que las vistas o el acceso no estén en riesgo por construcciones futuras.',
        },
        {
          title: 'La administración de alquiler marca la diferencia',
          text: 'Pregunta quién administra la propiedad, qué comisión y gastos aplican, y pide ocupación e ingresos netos reales de los últimos 12–24 meses. Una buena administración suele importar más que un dormitorio extra.',
        },
        {
          title: 'Inundaciones, sal y mantenimiento',
          text: 'Los edificios frente al mar sufren más desgaste por sal y humedad. Revisa historial de mantenimiento, seguro, fondo de reserva y drenaje alrededor de la propiedad.',
        },
      ],
      faqs: [
        {
          q: '¿Es buena playa Las Ballenas para nadar?',
          a: 'Sí. La bahía está protegida y el agua suele estar más calmada que en otras playas cerca de Las Terrenas, por eso es popular con familias y bañistas ocasionales. Las condiciones varían según el clima y el oleaje.',
        },
        {
          q: '¿Cuánto cuesta un condo frente al mar en Las Ballenas?',
          a: 'Como referencia para 2026, los condos frente al mar o con acceso a playa suelen costar entre unos US$180,000 y US$400,000, según tamaño, estado, calidad del edificio y cercanía a la arena. Las villas frente al mar cuestan bastante más.',
        },
        {
          q: '¿Tiene Las Ballenas buena demanda de alquiler corto?',
          a: 'Su playa calmada, restaurantes frente al mar y perfil familiar sostienen una demanda sólida de alquiler corto. El resultado varía por propiedad y administración; pide estados netos reales tras comisiones, limpieza, servicios, cuotas e impuestos.',
        },
      ],
      keywords: [
        'Playa Las Ballenas bienes raíces',
        'villas en venta Las Ballenas',
        'condos frente al mar Las Ballenas',
        'propiedades frente al mar Las Terrenas',
        'Las Ballenas Samaná propiedades',
      ],
    },
  },
  {
    slug: 'el-portillo',
    slugEs: 'el-portillo',
    locationSlug: 'las-terrenas',
    image: '/images/locations/el-valle.webp',
    propertyTypeSlugs: [
      'villas-for-sale-las-terrenas',
      'beachfront-properties-for-sale-las-terrenas',
      'land-for-sale-samana',
    ],
    relatedGuideSlugs: [
      'best-areas-to-buy-property-in-samana',
      'buying-property-in-samana-guide',
      'living-in-las-terrenas-guide',
    ],
    en: {
      title: 'El Portillo, Las Terrenas: Beach & Property Area Guide',
      description:
        'Buying property in El Portillo, Las Terrenas: quieter beachfront area, gated communities, lots and villas, indicative 2026 prices and access, title and utility checks.',
      eyebrow: 'Neighborhood guide · Las Terrenas',
      h1: 'El Portillo',
      subtitle: 'The quieter eastern beach corridor, with room to build and a slower pace than town.',
      intro:
        'El Portillo spreads along the coast east of Las Terrenas on the road toward the small local airstrip, with a long beach, low-density residential communities and open land between the hills and the sea. It suits buyers who want beach access and more space without going as remote as El Valle, while still being able to reach Las Terrenas for shopping and dining in around 20–25 minutes.',
      character:
        'Low-density, residential and relaxed. A mix of gated communities, vacation homes, small hotels and undeveloped parcels gives buyers more choice of land and renovation projects than the prime beach strips closer to town. A car is essential, and services are more limited than in the centre.',
      bestFor: [
        'Buyers who want a quieter beach area with larger lots and lower density.',
        'Investors looking for land or a renovation project with beach access nearby.',
        'Owners who value privacy and nature but still want Las Terrenas within a reasonable drive.',
      ],
      market:
        'Indicative 2026 prices in El Portillo are generally lower than Playa Bonita or Las Ballenas: land commonly ranges from around US$50 to US$150 per m² depending on access and proximity to the beach, homes and villas from roughly US$350,000 to US$900,000, and premium gated beach-access properties from around US$750,000. Verify access, utilities and title carefully, especially for raw land.',
      priceBands: [
        { label: 'Land and lots', range: 'US$50 – US$150 per m²' },
        { label: 'Homes and villas', range: 'US$350,000 – US$900,000' },
        { label: 'Gated beach-access properties', range: 'US$750,000+' },
      ],
      thingsTitle: 'What to know before buying in El Portillo',
      thingsToKnow: [
        {
          title: 'Confirm road access and utilities',
          text: 'Some parcels sit on roads that are unpaved or need maintenance, and water or power connections may require investment. Ask for the servidumbre, utility quotes and a recent survey.',
        },
        {
          title: 'Beach access and coastal rules',
          text: 'Not every property near El Portillo has direct legal access to the sand. Check whether a community has a private beach path and whether any part of the land falls inside protected or coastal zones.',
        },
        {
          title: 'Plan for a car and backup power',
          text: 'You will drive for supermarkets, clinics and restaurants. Budget for a generator or solar system, water storage and good internet if you plan to live or rent here.',
        },
      ],
      faqs: [
        {
          q: 'Is El Portillo a good area to buy land?',
          a: 'It can be, especially if you want more space and a quieter setting than central Las Terrenas. Access, utilities, zoning and clear title vary between parcels, so conduct a survey and environmental check before buying.',
        },
        {
          q: 'How far is El Portillo from Las Terrenas town?',
          a: 'It is roughly 20–25 minutes by car from the centre of Las Terrenas, depending on traffic and the exact location. A vehicle is recommended for daily life.',
        },
        {
          q: 'Are there services in El Portillo?',
          a: 'There are small shops, restaurants and some hotels, but supermarkets, banks, pharmacies and larger services are in Las Terrenas. Plan errands around the drive into town.',
        },
      ],
      keywords: [
        'El Portillo Las Terrenas real estate',
        'El Portillo land for sale',
        'El Portillo beach property',
        'El Portillo villas',
        'El Portillo Samana lots',
      ],
    },
    es: {
      title: 'El Portillo, Las Terrenas: Guía de Playa y Propiedades',
      description:
        'Comprar propiedad en El Portillo, Las Terrenas: zona de playa más tranquila, comunidades cerradas, solares y villas, precios orientativos 2026 y revisión de acceso, título y servicios.',
      eyebrow: 'Guía de zona · Las Terrenas',
      h1: 'El Portillo',
      subtitle: 'El corredor costero más tranquilo del este, con espacio para construir y un ritmo más pausado.',
      intro:
        'El Portillo se extiende por la costa al este de Las Terrenas, en la carretera hacia el pequeño aeródromo local, con una playa larga, comunidades residenciales de baja densidad y terrenos abiertos entre las lomas y el mar. Conviene a compradores que quieren acceso a la playa y más espacio sin llegar al aislamiento de El Valle, pero con Las Terrenas a unos 20–25 minutos para compras y restaurantes.',
      character:
        'Baja densidad, residencial y relajado. Una mezcla de comunidades cerradas, casas vacacionales, pequeños hoteles y terrenos sin desarrollar da más opciones de tierra y proyectos de renovación que las franjas playeras premium cerca del pueblo. El auto es imprescindible y los servicios son más limitados que en el centro.',
      bestFor: [
        'Compradores que buscan una zona de playa más tranquila con terrenos más amplios y menor densidad.',
        'Inversores que buscan terreno o un proyecto de renovación con acceso a playa cercano.',
        'Propietarios que valoran privacidad y naturaleza pero quieren Las Terrenas a una distancia razonable.',
      ],
      market:
        'Los precios orientativos de 2026 en El Portillo son generalmente más bajos que en Playa Bonita o Las Ballenas: el terreno suele situarse entre unos US$50 y US$150 por m² según acceso y cercanía a la playa, las casas y villas van de aproximadamente US$350,000 a US$900,000 y las propiedades premium en comunidades con acceso a playa parten de unos US$750,000. Verifica con cuidado acceso, servicios y título, sobre todo en terrenos sin construir.',
      priceBands: [
        { label: 'Terrenos y solares', range: 'US$50 – US$150 por m²' },
        { label: 'Casas y villas', range: 'US$350,000 – US$900,000' },
        { label: 'Propiedades en comunidad con acceso a playa', range: 'US$750,000+' },
      ],
      thingsTitle: 'Qué saber antes de comprar en El Portillo',
      thingsToKnow: [
        {
          title: 'Confirma acceso vial y servicios',
          text: 'Algunas parcelas están en caminos sin pavimentar o que requieren mantenimiento, y las conexiones de agua o luz pueden necesitar inversión. Pide la servidumbre, cotizaciones de servicios y un deslinde reciente.',
        },
        {
          title: 'Acceso a playa y normas costeras',
          text: 'No toda propiedad cerca de El Portillo tiene acceso legal directo a la arena. Verifica si la comunidad tiene sendero privado a la playa y si alguna parte del terreno está en zona protegida o costera.',
        },
        {
          title: 'Cuenta con auto y respaldo eléctrico',
          text: 'Tendrás que conducir para supermercados, clínicas y restaurantes. Presupuesta generador o solar, almacenamiento de agua y buen internet si planeas vivir o alquilar aquí.',
        },
      ],
      faqs: [
        {
          q: '¿Es buena zona El Portillo para comprar terreno?',
          a: 'Puede serlo, sobre todo si buscas más espacio y un entorno más tranquilo que el centro de Las Terrenas. El acceso, los servicios, la zonificación y el título varían entre parcelas, así que haz deslinde y revisión ambiental antes de comprar.',
        },
        {
          q: '¿A qué distancia está El Portillo del centro de Las Terrenas?',
          a: 'Está a unos 20–25 minutos en auto del centro de Las Terrenas, según el tráfico y la ubicación exacta. Se recomienda vehículo para la vida diaria.',
        },
        {
          q: '¿Hay servicios en El Portillo?',
          a: 'Hay comercios pequeños, restaurantes y algunos hoteles, pero supermercados, bancos, farmacias y servicios mayores están en Las Terrenas. Organiza las diligencias alrededor del viaje al pueblo.',
        },
      ],
      keywords: [
        'El Portillo Las Terrenas bienes raíces',
        'terrenos en venta El Portillo',
        'propiedades de playa El Portillo',
        'villas El Portillo',
        'solares El Portillo Samaná',
      ],
    },
  },
  {
    slug: 'la-ceiba',
    slugEs: 'la-ceiba',
    locationSlug: 'las-terrenas',
    image: '/images/categories/real-estate-agency.webp',
    propertyTypeSlugs: [
      'apartments-for-sale-las-terrenas',
      'homes-for-sale-las-terrenas',
      'commercial-properties-for-sale-samana',
    ],
    relatedGuideSlugs: [
      'living-in-las-terrenas-guide',
      'buying-property-in-samana-guide',
      'property-management-and-vacation-rentals-in-samana',
    ],
    en: {
      title: 'La Ceiba, Las Terrenas: Town Centre Property Guide',
      description:
        'Buying in La Ceiba and central Las Terrenas: walkable condos, townhouses, mixed-use buildings, indicative 2026 prices, rental demand and what to check.',
      eyebrow: 'Neighborhood guide · Las Terrenas',
      h1: 'La Ceiba & the town centre',
      subtitle: 'The walkable heart of Las Terrenas, where daily life, restaurants and the beach meet.',
      intro:
        'La Ceiba is the northern, beach-side part of central Las Terrenas, where the grid of town streets meets the waterfront and the main concentration of restaurants, shops and services begins. For buyers who do not want to depend on a car, this is the most practical part of town: banks, pharmacies, supermarkets, cafés and the beach are all within walking distance from many apartments and townhouses.',
      character:
        'Busy, walkable and mixed-use. Apartments, condos, small hotels, shops and restaurants sit side by side, and the area stays active year-round. Expect more noise and traffic than the gated beach neighbourhoods, but also more convenience and a stronger sense of community.',
      bestFor: [
        'Remote workers, couples and retirees who want to live without a car.',
        'Buyers interested in small income properties, long-term rentals or mixed-use buildings.',
        'Owners who prefer to be close to restaurants, services and the beach every day.',
      ],
      market:
        'Indicative 2026 prices in central Las Terrenas range from around US$100,000 to US$250,000 for apartments and condos, US$220,000 to US$500,000 for townhouses and houses, and US$250,000 or more for renovated mixed-use or commercial buildings on busy streets. Location within the grid, parking, noise, building condition and rental rules matter more than raw square metres.',
      priceBands: [
        { label: 'Apartments and condos', range: 'US$100,000 – US$250,000' },
        { label: 'Townhouses and houses', range: 'US$220,000 – US$500,000' },
        { label: 'Mixed-use and commercial buildings', range: 'US$250,000+' },
      ],
      thingsTitle: 'What to know before buying in central Las Terrenas',
      thingsToKnow: [
        {
          title: 'Noise, parking and access',
          text: 'Check noise from nearby bars, traffic and early deliveries at different times of day. Confirm whether parking is included or deeded and how easy it is to reach the property in high season.',
        },
        {
          title: 'Water and power in older buildings',
          text: 'Some central buildings are older and rely on tanks, pumps and generators. Test water pressure during peak hours and ask about the building’s backup power and maintenance.',
        },
        {
          title: 'Permitted use and rental rules',
          text: 'For mixed-use or commercial buildings, confirm the permitted use and licences. For condos, review short-term rental rules and whether the building has a history of complaints or rule changes.',
        },
      ],
      faqs: [
        {
          q: 'Can you live in Las Terrenas without a car?',
          a: 'In central Las Terrenas and La Ceiba, yes for daily basics: supermarkets, pharmacies, restaurants and the beach are walkable. For exploring other beaches, hospitals or the airport you will still need a car, taxi or bus.',
        },
        {
          q: 'Are apartments in central Las Terrenas a good rental investment?',
          a: 'Walkability and year-round activity support long-term and short-term rental demand, but older buildings and noise can affect guest satisfaction. Review actual net income, HOA fees and building rules before buying.',
        },
        {
          q: 'What is the difference between La Ceiba and the town centre?',
          a: 'La Ceiba is the beach-side area of the town centre. The distinction is informal and addresses overlap; what matters is the exact street, distance to the beach and noise level.',
        },
      ],
      keywords: [
        'La Ceiba Las Terrenas real estate',
        'Las Terrenas town centre property',
        'apartments Las Terrenas centre',
        'walkable Las Terrenas condo',
        'comprar apartamento Las Terrenas centro',
      ],
    },
    es: {
      title: 'La Ceiba, Las Terrenas: Guía de Propiedades del Centro',
      description:
        'Comprar en La Ceiba y el centro de Las Terrenas: condos caminables, townhouses, edificios de uso mixto, precios orientativos 2026, demanda de alquiler y qué revisar.',
      eyebrow: 'Guía de zona · Las Terrenas',
      h1: 'La Ceiba y el centro',
      subtitle: 'El corazón caminable de Las Terrenas, donde la vida diaria, los restaurantes y la playa se encuentran.',
      intro:
        'La Ceiba es la parte norte y junto a la playa del centro de Las Terrenas, donde la cuadrícula de calles se encuentra con el agua y comienza la principal concentración de restaurantes, comercios y servicios. Para compradores que no quieren depender del auto, es la parte más práctica del pueblo: bancos, farmacias, supermercados, cafés y playa suelen quedar a pie desde muchos apartamentos y townhouses.',
      character:
        'Activa, caminable y de uso mixto. Apartamentos, condos, pequeños hoteles, comercios y restaurantes conviven, y la zona sigue viva todo el año. Espera más ruido y tráfico que en los barrios playeros cerrados, pero también más comodidad y un sentido de comunidad más fuerte.',
      bestFor: [
        'Trabajadores remotos, parejas y jubilados que quieren vivir sin auto.',
        'Compradores interesados en pequeños inmuebles de renta, alquiler largo plazo o edificios de uso mixto.',
        'Propietarios que prefieren tener restaurantes, servicios y playa cerca todos los días.',
      ],
      market:
        'Los precios orientativos de 2026 en el centro de Las Terrenas van de unos US$100,000 a US$250,000 en apartamentos y condos, US$220,000 a US$500,000 en townhouses y casas, y US$250,000 o más en edificios mixtos o comerciales renovados en calles concurridas. La ubicación dentro de la cuadrícula, el parqueo, el ruido, el estado del edificio y las normas de alquiler importan más que los metros cuadrados.',
      priceBands: [
        { label: 'Apartamentos y condos', range: 'US$100,000 – US$250,000' },
        { label: 'Townhouses y casas', range: 'US$220,000 – US$500,000' },
        { label: 'Edificios de uso mixto y comerciales', range: 'US$250,000+' },
      ],
      thingsTitle: 'Qué saber antes de comprar en el centro de Las Terrenas',
      thingsToKnow: [
        {
          title: 'Ruido, parqueo y acceso',
          text: 'Revisa el ruido de bares cercanos, tráfico y entregas tempranas a distintas horas. Confirma si el parqueo está incluido o escriturado y qué tan fácil es llegar en temporada alta.',
        },
        {
          title: 'Agua y luz en edificios antiguos',
          text: 'Algunos edificios céntricos son más antiguos y dependen de tanques, bombas y generadores. Prueba la presión de agua en horas pico y pregunta por el respaldo eléctrico y el mantenimiento.',
        },
        {
          title: 'Uso permitido y normas de alquiler',
          text: 'En edificios mixtos o comerciales, confirma el uso permitido y las licencias. En condos, revisa las normas de alquiler corto y si el edificio tiene historial de quejas o cambios de reglamento.',
        },
      ],
      faqs: [
        {
          q: '¿Se puede vivir en Las Terrenas sin auto?',
          a: 'En el centro y La Ceiba, sí para lo básico: supermercados, farmacias, restaurantes y playa quedan a pie. Para otras playas, hospitales o el aeropuerto igual necesitarás auto, taxi o autobús.',
        },
        {
          q: '¿Son buena inversión los apartamentos del centro de Las Terrenas?',
          a: 'La comodidad de caminar y la actividad todo el año sostienen la demanda de alquiler largo y corto plazo, pero los edificios antiguos y el ruido pueden afectar la satisfacción del huésped. Revisa ingresos netos reales, cuotas y normas antes de comprar.',
        },
        {
          q: '¿Cuál es la diferencia entre La Ceiba y el centro?',
          a: 'La Ceiba es la zona del centro más cercana a la playa. La distinción es informal y las direcciones se solapan; lo que importa es la calle exacta, la distancia a la playa y el nivel de ruido.',
        },
      ],
      keywords: [
        'La Ceiba Las Terrenas bienes raíces',
        'propiedades centro Las Terrenas',
        'apartamentos Las Terrenas centro',
        'condo caminable Las Terrenas',
        'comprar apartamento Las Terrenas centro',
      ],
    },
  },
  {
    slug: 'los-puentes',
    slugEs: 'los-puentes',
    locationSlug: 'las-terrenas',
    image: '/images/categories/home-builder.webp',
    propertyTypeSlugs: [
      'homes-for-sale-las-terrenas',
      'apartments-for-sale-las-terrenas',
      'land-for-sale-samana',
    ],
    relatedGuideSlugs: [
      'living-in-las-terrenas-guide',
      'buying-property-in-samana-guide',
      'cost-of-buying-property-dominican-republic',
    ],
    en: {
      title: 'Los Puentes, Las Terrenas: Homes & Land Area Guide',
      description:
        'Buying in Los Puentes, Las Terrenas: value homes, townhouses and land near town, indicative 2026 prices, services and what to check before you buy.',
      eyebrow: 'Neighborhood guide · Las Terrenas',
      h1: 'Los Puentes',
      subtitle: 'The practical, more affordable side of Las Terrenas, a short drive from town and the beach.',
      intro:
        'Los Puentes sits around the inland junction where roads from Las Terrenas meet the route across the peninsula, a few minutes from the town centre. It is a mixed residential and commercial area with local neighbourhoods, newer housing developments and plots of land. Buyers come here for more competitive prices, larger floor areas and a location that is convenient for people who live and work in Las Terrenas year-round.',
      character:
        'Local and practical. Schools, small shops and transport connections are part of daily life, and the area is growing steadily. It is less polished than the beachfront neighbourhoods, so the appeal lies in value, space and convenience rather than sea views. The beach is usually a short drive or taxi ride away.',
      bestFor: [
        'First-time buyers and families looking for more space at a lower entry price.',
        'Long-term renters and investors targeting locals or remote-working tenants.',
        'Buyers who want land or a small development site close to town services.',
      ],
      market:
        'Indicative 2026 prices in Los Puentes are among the most accessible in the Las Terrenas area: land commonly ranges from around US$40 to US$100 per m², houses and townhouses from roughly US$150,000 to US$350,000, and small development sites can start around US$300,000. Access, services, title and the quality of construction are the main variables.',
      priceBands: [
        { label: 'Land and lots', range: 'US$40 – US$100 per m²' },
        { label: 'Houses and townhouses', range: 'US$150,000 – US$350,000' },
        { label: 'Small development sites', range: 'US$300,000+' },
      ],
      thingsTitle: 'What to know before buying in Los Puentes',
      thingsToKnow: [
        {
          title: 'Verify title and access',
          text: 'Some land and older homes have informal histories or unclear access. Ask for a current title certificate, a recent survey and proof that the road or easement is legal.',
        },
        {
          title: 'Check infrastructure and flooding',
          text: 'Drainage, road condition and water supply can vary between streets. Visit during heavy rain and ask neighbours about flooding, power cuts and internet reliability.',
        },
        {
          title: 'Consider the rental market',
          text: 'Los Puentes appeals more to long-term local tenants than short-term holiday guests. Underwrite returns on realistic long-term rents and vacancy, not tourist-season rates.',
        },
      ],
      faqs: [
        {
          q: 'Is Los Puentes a good place to buy a family home?',
          a: 'It can be, especially if you want more space at a lower price and do not mind driving or taking a taxi to the beach. Check the specific street for services, drainage and noise, and confirm title and access.',
        },
        {
          q: 'How far is Los Puentes from the beach?',
          a: 'It depends on the exact address, but most of Los Puentes is a short drive or taxi ride from the town centre and beaches. Walking is possible for some streets but not always practical in heat or rain.',
        },
        {
          q: 'Why are prices in Los Puentes lower than at the beach?',
          a: 'Properties here are generally inland, less oriented to short-term tourism and often simpler in construction or services. That lower entry price comes with less beach proximity and a different rental profile.',
        },
      ],
      keywords: [
        'Los Puentes Las Terrenas real estate',
        'Los Puentes houses for sale',
        'land for sale Los Puentes',
        'affordable property Las Terrenas',
        'Los Puentes Samana homes',
      ],
    },
    es: {
      title: 'Los Puentes, Las Terrenas: Guía de Casas y Terrenos',
      description:
        'Comprar en Los Puentes, Las Terrenas: casas, townhouses y terrenos con mejor precio cerca del pueblo, precios orientativos 2026, servicios y qué revisar antes de comprar.',
      eyebrow: 'Guía de zona · Las Terrenas',
      h1: 'Los Puentes',
      subtitle: 'El lado práctico y más accesible de Las Terrenas, a pocos minutos del pueblo y la playa.',
      intro:
        'Los Puentes está alrededor del cruce interior donde las vías de Las Terrenas se unen con la carretera que cruza la península, a pocos minutos del centro. Es una zona residencial y comercial mixta con barrios locales, desarrollos de vivienda más nuevos y parcelas de terreno. Los compradores llegan por precios más competitivos, mayor metraje y una ubicación conveniente para quienes viven y trabajan en Las Terrenas todo el año.',
      character:
        'Local y práctica. Colegios, comercios pequeños y conexiones de transporte forman parte de la vida diaria, y la zona crece de forma constante. Es menos pulida que los barrios frente al mar, así que su atractivo está en el valor, el espacio y la conveniencia más que en las vistas. La playa suele quedar a un corto trayecto en auto o taxi.',
      bestFor: [
        'Compradores primerizos y familias que buscan más espacio a menor precio de entrada.',
        'Inquilinos de largo plazo e inversores enfocados en residentes locales o trabajadores remotos.',
        'Compradores que buscan terreno o un pequeño solar para desarrollo cerca de servicios.',
      ],
      market:
        'Los precios orientativos de 2026 en Los Puentes están entre los más accesibles del área de Las Terrenas: el terreno suele situarse entre unos US$40 y US$100 por m², las casas y townhouses van de aproximadamente US$150,000 a US$350,000 y los pequeños solares para desarrollo pueden partir de unos US$300,000. El acceso, los servicios, el título y la calidad de construcción son las variables principales.',
      priceBands: [
        { label: 'Terrenos y solares', range: 'US$40 – US$100 por m²' },
        { label: 'Casas y townhouses', range: 'US$150,000 – US$350,000' },
        { label: 'Pequeños solares para desarrollo', range: 'US$300,000+' },
      ],
      thingsTitle: 'Qué saber antes de comprar en Los Puentes',
      thingsToKnow: [
        {
          title: 'Verifica título y acceso',
          text: 'Algunos terrenos y casas antiguas tienen historias informales o accesos poco claros. Pide certificado de título actualizado, deslinde reciente y prueba de que la vía o servidumbre es legal.',
        },
        {
          title: 'Revisa infraestructura e inundaciones',
          text: 'El drenaje, el estado de las calles y el suministro de agua pueden variar entre calles. Visita con lluvia fuerte y pregunta a vecinos por inundaciones, cortes de luz y confiabilidad de internet.',
        },
        {
          title: 'Evalúa el mercado de alquiler',
          text: 'Los Puentes atrae más a inquilinos locales de largo plazo que a huéspedes de corta estancia. Calcula retornos con rentas largas realistas y vacancia, no con tarifas de temporada turística.',
        },
      ],
      faqs: [
        {
          q: '¿Es buen lugar Los Puentes para comprar una casa familiar?',
          a: 'Puede serlo, sobre todo si quieres más espacio a menor precio y no te importa conducir o tomar taxi a la playa. Revisa la calle concreta por servicios, drenaje y ruido, y confirma título y acceso.',
        },
        {
          q: '¿A qué distancia está Los Puentes de la playa?',
          a: 'Depende de la dirección exacta, pero la mayor parte de Los Puentes está a un corto trayecto en auto o taxi del centro y las playas. Caminar es posible en algunas calles, pero no siempre práctico con calor o lluvia.',
        },
        {
          q: '¿Por qué los precios en Los Puentes son más bajos que en la playa?',
          a: 'Las propiedades aquí suelen estar tierra adentro, menos orientadas al turismo corto y a menudo con construcción o servicios más simples. Ese menor precio de entrada viene con menos cercanía a la playa y un perfil de alquiler distinto.',
        },
      ],
      keywords: [
        'Los Puentes Las Terrenas bienes raíces',
        'casas en venta Los Puentes',
        'terrenos en venta Los Puentes',
        'propiedades accesibles Las Terrenas',
        'casas Los Puentes Samaná',
      ],
    },
  },
  {
    slug: 'el-catey',
    slugEs: 'el-catey',
    locationSlug: 'santa-barbara-de-samana',
    image: '/images/locations/sanchez.webp',
    propertyTypeSlugs: [
      'land-for-sale-samana',
      'villas-for-sale-las-terrenas',
      'homes-for-sale-las-terrenas',
    ],
    relatedGuideSlugs: [
      'best-areas-to-buy-property-in-samana',
      'buying-property-in-samana-guide',
      'foreigners-buying-property-dominican-republic',
    ],
    en: {
      title: 'El Catey & Samaná Airport Corridor: Property Guide',
      description:
        'Buying near El Catey airport in Samaná: airport-corridor land, gated communities and villas, indicative 2026 prices, access, utilities and title checks.',
      eyebrow: 'Area guide · Samaná province',
      h1: 'El Catey & the airport corridor',
      subtitle: 'The gateway to Samaná, where land and newer developments sit close to the international airport.',
      intro:
        'El Catey is the area around Juan Bosch International Airport (AZS) on the western side of Samaná province, roughly halfway between Sánchez and Las Terrenas. For buyers who fly in and out often, it is the most convenient part of the peninsula: the airport is on the doorstep and Las Terrenas is around 30–40 minutes away by road. The area is still developing, with a mix of gated communities, villas, land parcels and local services.',
      character:
        'Emerging and practical. It offers more land and lower entry prices than Las Terrenas, with a growing number of residential projects aimed at foreign buyers and returning residents. Expect a mix of new construction and undeveloped land, with services concentrated around the airport road and nearby towns.',
      bestFor: [
        'Frequent flyers who value a short transfer to the international airport.',
        'Buyers looking for land or a newer gated-community home at lower prices than the beach.',
        'Investors betting on the airport corridor’s long-term growth.',
      ],
      market:
        'Indicative 2026 prices near El Catey are generally below beachfront Las Terrenas: land commonly ranges from around US$30 to US$90 per m² depending on access and services, homes in gated projects from roughly US$180,000 to US$450,000, and larger villas from around US$450,000. Confirm road access, water and power connections, zoning and clear title before committing.',
      priceBands: [
        { label: 'Land and lots', range: 'US$30 – US$90 per m²' },
        { label: 'Homes in gated projects', range: 'US$180,000 – US$450,000' },
        { label: 'Larger villas and estates', range: 'US$450,000+' },
      ],
      thingsTitle: 'What to know before buying near El Catey',
      thingsToKnow: [
        {
          title: 'Measure the real drive time',
          text: 'Distances look short on a map, but road conditions and traffic change the trip. Drive to Las Terrenas and to the nearest hospital or supermarket at busy times before you decide.',
        },
        {
          title: 'Utilities and infrastructure',
          text: 'Newer developments may have reliable services while raw land may need a well, septic tank, solar or generator. Ask for utility quotes, permits and who maintains the access road.',
        },
        {
          title: 'Developer and title checks',
          text: 'For pre-construction or gated projects, verify the developer’s completed projects, land title and permits. For resale or land, confirm the survey, title and any liens or agricultural claims.',
        },
      ],
      faqs: [
        {
          q: 'Where is Juan Bosch International Airport (AZS)?',
          a: 'The airport is in El Catey on the western side of Samaná province, near the road between Sánchez and Las Terrenas. It is the main international gateway for the peninsula.',
        },
        {
          q: 'How far is El Catey from Las Terrenas?',
          a: 'It is roughly 30–40 minutes by car from Las Terrenas, depending on road conditions and traffic. Many owners in the area value the shorter transfer to the airport.',
        },
        {
          q: 'Is it a good idea to buy land near El Catey for future development?',
          a: 'The airport corridor has long-term growth potential, but returns depend on road access, services, zoning, title and how the area develops. Verify infrastructure costs and permitting before buying raw land.',
        },
      ],
      keywords: [
        'El Catey Samana real estate',
        'property near Samana airport',
        'El Catey land for sale',
        'Samana airport corridor property',
        'El Catey villas',
      ],
    },
    es: {
      title: 'El Catey y el corredor del aeropuerto de Samaná: Guía Inmobiliaria',
      description:
        'Comprar cerca del aeropuerto El Catey en Samaná: terrenos y comunidades del corredor del aeropuerto, villas, precios orientativos 2026, acceso, servicios y revisión de título.',
      eyebrow: 'Guía de zona · Provincia de Samaná',
      h1: 'El Catey y el corredor del aeropuerto',
      subtitle: 'La puerta de entrada a Samaná, donde el terreno y los nuevos desarrollos están cerca del aeropuerto internacional.',
      intro:
        'El Catey es la zona alrededor del Aeropuerto Internacional Juan Bosch (AZS), en el lado oeste de la provincia de Samaná, aproximadamente entre Sánchez y Las Terrenas. Para compradores que viajan con frecuencia, es la parte más conveniente de la península: el aeropuerto está al lado y Las Terrenas queda a unos 30–40 minutos por carretera. La zona sigue desarrollándose, con una mezcla de comunidades cerradas, villas, parcelas y servicios locales.',
      character:
        'Emergente y práctica. Ofrece más terreno y precios de entrada menores que Las Terrenas, con un número creciente de proyectos residenciales dirigidos a compradores extranjeros y residentes que regresan. Espera una mezcla de construcción nueva y tierra sin desarrollar, con servicios concentrados en la carretera del aeropuerto y los pueblos cercanos.',
      bestFor: [
        'Viajeros frecuentes que valoran un traslado corto al aeropuerto internacional.',
        'Compradores que buscan terreno o una casa más nueva en comunidad cerrada a menor precio que en la playa.',
        'Inversores que apuestan por el crecimiento a largo plazo del corredor del aeropuerto.',
      ],
      market:
        'Los precios orientativos de 2026 cerca de El Catey son generalmente más bajos que en la playa de Las Terrenas: el terreno suele ir de unos US$30 a US$90 por m² según acceso y servicios, las casas en proyectos cerrados de aproximadamente US$180,000 a US$450,000 y las villas más grandes desde unos US$450,000. Confirma acceso vial, conexiones de agua y luz, zonificación y título limpio antes de comprometerte.',
      priceBands: [
        { label: 'Terrenos y solares', range: 'US$30 – US$90 por m²' },
        { label: 'Casas en proyectos cerrados', range: 'US$180,000 – US$450,000' },
        { label: 'Villas y propiedades más grandes', range: 'US$450,000+' },
      ],
      thingsTitle: 'Qué saber antes de comprar cerca de El Catey',
      thingsToKnow: [
        {
          title: 'Mide el tiempo real de viaje',
          text: 'Las distancias parecen cortas en el mapa, pero el estado de las vías y el tráfico cambian el trayecto. Conduce hasta Las Terrenas y al hospital o supermercado más cercano en horas concurridas antes de decidir.',
        },
        {
          title: 'Servicios e infraestructura',
          text: 'Los desarrollos nuevos pueden tener servicios confiables, mientras que el terreno sin construir puede necesitar pozo, séptico, solar o generador. Pide cotizaciones de servicios, permisos y confirma quién mantiene la vía de acceso.',
        },
        {
          title: 'Revisión del desarrollador y del título',
          text: 'En proyectos en preventa o comunidades cerradas, verifica proyectos terminados del desarrollador, título del terreno y permisos. En reventa o terreno, confirma deslinde, título y cualquier gravamen o reclamo agrícola.',
        },
      ],
      faqs: [
        {
          q: '¿Dónde está el Aeropuerto Internacional Juan Bosch (AZS)?',
          a: 'El aeropuerto está en El Catey, en el lado oeste de la provincia de Samaná, cerca de la carretera entre Sánchez y Las Terrenas. Es la principal puerta de entrada internacional de la península.',
        },
        {
          q: '¿A qué distancia está El Catey de Las Terrenas?',
          a: 'Está a unos 30–40 minutos en auto de Las Terrenas, según el estado de la carretera y el tráfico. Muchos propietarios de la zona valoran el traslado más corto al aeropuerto.',
        },
        {
          q: '¿Conviene comprar terreno cerca de El Catey para futuro desarrollo?',
          a: 'El corredor del aeropuerto tiene potencial de crecimiento a largo plazo, pero los retornos dependen del acceso vial, servicios, zonificación, título y cómo se desarrolle la zona. Verifica costos de infraestructura y permisos antes de comprar tierra sin construir.',
        },
      ],
      keywords: [
        'El Catey Samaná bienes raíces',
        'propiedades cerca aeropuerto Samaná',
        'terrenos en venta El Catey',
        'corredor aeropuerto Samaná propiedades',
        'villas El Catey',
      ],
    },
  },
];

export function getNeighborhood(slug: string, locale: Locale): {
  page: NeighborhoodPageData;
  content: LocalizedNeighborhoodContent;
} | null {
  const page = neighborhoods.find((item) => (locale === 'es' ? item.slugEs : item.slug) === slug || item.slug === slug);
  if (!page) return null;
  return { page, content: page[locale] };
}

export function getNeighborhoodByCanonicalSlug(slug: string, locale: Locale): {
  page: NeighborhoodPageData;
  content: LocalizedNeighborhoodContent;
} | null {
  const page = neighborhoods.find((item) => item.slug === slug);
  if (!page) return null;
  return { page, content: page[locale] };
}

export function getNeighborhoods(locale: Locale): Array<{
  page: NeighborhoodPageData;
  content: LocalizedNeighborhoodContent;
}> {
  return neighborhoods.map((page) => ({ page, content: page[locale] }));
}

export function localizeNeighborhoodSlug(slug: string, locale: Locale): string {
  if (locale === 'en') return slug;
  return neighborhoods.find((item) => item.slug === slug)?.slugEs ?? slug;
}

export function canonicalNeighborhoodSlug(slug: string, locale: Locale): string {
  if (locale === 'en') return slug;
  return neighborhoods.find((item) => item.slugEs === slug)?.slug ?? slug;
}

export const neighborhoodsHubCopy = {
  en: {
    title: 'Las Terrenas Neighborhoods: Where to Buy & Stay in Samaná',
    description:
      'Compare Las Terrenas neighborhoods and the Samaná airport corridor: Playa Bonita, Punta Popy, Cosón, Las Ballenas, El Portillo, La Ceiba, Los Puentes and El Catey.',
    eyebrow: 'Neighborhood guides · Samaná',
    h1: 'Where to buy in Las Terrenas',
    subtitle: 'Eight neighbourhoods and the airport corridor, compared by lifestyle, prices and rental potential.',
    intro:
      'Las Terrenas is not one market. A beachfront condo in Playa Bonita, a family home in Los Puentes and a lot near El Catey serve very different buyers. Use these guides to compare access, services, indicative 2026 prices and what to verify before shortlisting a neighbourhood.',
    propertiesLink: 'Compare property types in Samaná',
    guideLink: 'Read our Samaná buying guide',
    cta: 'Talk to a local agency',
  },
  es: {
    title: 'Barrios de Las Terrenas: Dónde Comprar y Vivir en Samaná',
    description:
      'Compara los barrios de Las Terrenas y el corredor del aeropuerto de Samaná: Playa Bonita, Punta Popy, Cosón, Las Ballenas, El Portillo, La Ceiba, Los Puentes y El Catey.',
    eyebrow: 'Guías de barrios · Samaná',
    h1: 'Dónde comprar en Las Terrenas',
    subtitle: 'Ocho barrios y el corredor del aeropuerto, comparados por estilo de vida, precios y potencial de alquiler.',
    intro:
      'Las Terrenas no es un solo mercado. Un condo frente al mar en Playa Bonita, una casa familiar en Los Puentes y un solar cerca de El Catey responden a compradores muy distintos. Usa estas guías para comparar accesos, servicios, precios orientativos 2026 y qué verificar antes de elegir un barrio.',
    propertiesLink: 'Comparar tipos de propiedad en Samaná',
    guideLink: 'Leer la guía de compra en Samaná',
    cta: 'Hablar con una agencia local',
  },
} as const;
