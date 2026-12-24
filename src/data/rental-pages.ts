import type { Locale } from '../i18n/config';

export interface RentalFaq {
  q: string;
  a: string;
}

export interface RentalBand {
  label: string;
  range: string;
}

export interface RentalCard {
  title: string;
  text: string;
}

export interface LocalizedRentalContent {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  subtitle: string;
  intro: string;
  market: string;
  bandsEyebrow: string;
  bandsTitle: string;
  priceBands: RentalBand[];
  bandsNote: string;
  cardsEyebrow: string;
  cardsTitle: string;
  cards: RentalCard[];
  checklistTitle: string;
  checklist: string[];
  faqs: RentalFaq[];
  keywords: string[];
}

export interface RentalPageData {
  /** Canonical English slug. */
  slug: string;
  locationSlug: string;
  image: string;
  intent: 'rent' | 'manage';
  categorySlug: string;
  relatedCategorySlugs: string[];
  relatedGuideSlugs: string[];
  otherRentalSlug: string;
  en: LocalizedRentalContent;
  es: LocalizedRentalContent;
}

export const rentalPages: RentalPageData[] = [
  {
    slug: 'long-term-rentals-las-terrenas',
    locationSlug: 'las-terrenas',
    image: '/images/categories/vacation-home-rental.webp',
    intent: 'rent',
    categorySlug: 'vacation-home-rental',
    relatedCategorySlugs: ['vacation-home-rental', 'real-estate-agency', 'property-management'],
    relatedGuideSlugs: [
      'living-in-las-terrenas-guide',
      'property-management-and-vacation-rentals-in-samana',
      'buying-property-in-samana-guide',
    ],
    otherRentalSlug: 'rental-management-las-terrenas',
    en: {
      title: 'Long-Term Rentals in Las Terrenas, Samaná: 2026 Guide',
      description:
        'How to find and rent an apartment, house or villa long-term in Las Terrenas: indicative monthly rents, what is usually included, areas, contract checks and local agencies.',
      eyebrow: 'Rental guide · Las Terrenas',
      h1: 'Long-term rentals in Las Terrenas',
      subtitle: 'Apartments, townhouses and villas for monthly or annual living in Samaná’s most international town.',
      intro:
        'Las Terrenas has a deep rental market because it attracts remote workers, young families, retirees and owners who live here for part or all of the year. Long-term rentals — usually defined as one month or more, and most commonly 6–12 month contracts — offer better value than nightly holiday rates, but the quality of what you get varies enormously depending on the building, the utilities and whether the property is set up for permanent living or only for short stays.',
      market:
        'Indicative 2026 monthly rents in Las Terrenas range from around US$500–US$1,200 for a one- or two-bedroom apartment depending on area and condition, US$800–US$2,500 for a house or townhouse, and US$2,000–US$4,500+ for a larger villa with pool. Rent near the beach and in gated communities costs more. Confirm what is included — furniture, internet, water, electricity, generator, cleaning and HOA fees — before comparing prices.',
      bandsEyebrow: 'Budget guide',
      bandsTitle: 'Indicative monthly rents (2026)',
      priceBands: [
        { label: 'One- or two-bedroom apartment', range: 'US$500 – US$1,200 / month' },
        { label: 'House or townhouse', range: 'US$800 – US$2,500 / month' },
        { label: 'Villa with pool', range: 'US$2,000 – US$4,500+ / month' },
      ],
      bandsNote: 'Ranges are indicative and vary by neighbourhood, size, condition, furnishing and season. Confirm inclusions in writing.',
      cardsEyebrow: 'How renting works',
      cardsTitle: 'What to expect when renting long-term in Las Terrenas.',
      cards: [
        {
          title: 'Furnished or unfurnished',
          text: 'Most long-term rentals are at least partly furnished. Check the inventory list, condition of appliances and whether utilities, internet and cleaning are included or billed separately.',
        },
        {
          title: 'Seasonal pricing',
          text: 'Some owners ask more for high-season months or require longer minimum stays from December to March. Ask about the renewal terms and whether the rent changes by season.',
        },
        {
          title: 'Where to look',
          text: 'Punta Popy and the town centre are the most walkable; Los Puentes and inland areas offer better value; Playa Bonita, Las Ballenas and Cosón suit buyers who want beach living and have a car.',
        },
      ],
      checklistTitle: 'What to check before you sign a long-term lease',
      checklist: [
        'Confirm who the landlord is and that they own the property or have written authority to rent it; ask for proof of identity and title.',
        'Put the term, rent, deposit, notice period, inclusions, pet policy and renewal terms in a written contract in the language you understand.',
        'Inspect water pressure, power backup, internet, air conditioning and drainage — and ask to see a recent utility bill.',
        'Define who pays for repairs, HOA fees, utilities and major maintenance, and how the deposit is returned.',
        'If you pay in advance, use a traceable method and get signed receipts; ask a local attorney to review a long lease or unusual terms.',
      ],
      faqs: [
        {
          q: 'How much does it cost to rent long-term in Las Terrenas?',
          a: 'Indicative 2026 rents start around US$500–US$1,200 per month for a one- or two-bedroom apartment, US$800–US$2,500 for a house or townhouse, and US$2,000–US$4,500+ for a villa with pool. Prices depend on area, condition, furnishing and what is included.',
        },
        {
          q: 'Can I rent for a month or only for a year?',
          a: 'Both are possible. Holiday and seasonal rentals are often month-to-month or weekly, while residents usually sign 6–12 month contracts. Longer contracts normally offer better monthly rates, and availability varies by season.',
        },
        {
          q: 'Do I need a car if I rent in Las Terrenas?',
          a: 'In central Las Terrenas and Punta Popy you can walk to many restaurants and shops. For other beaches, supermarkets, healthcare and the airport a car, taxi or local transport is recommended.',
        },
      ],
      keywords: [
        'Las Terrenas long term rentals',
        'apartments for rent Las Terrenas long term',
        'rent house Las Terrenas',
        'Las Terrenas monthly rentals',
        'alquiler largo plazo Las Terrenas',
      ],
    },
    es: {
      title: 'Alquileres de Largo Plazo en Las Terrenas, Samaná: Guía 2026',
      description:
        'Cómo encontrar y alquilar apartamento, casa o villa a largo plazo en Las Terrenas: rentas mensuales orientativas, qué suele incluir, zonas, revisión de contrato y agencias locales.',
      eyebrow: 'Guía de alquiler · Las Terrenas',
      h1: 'Alquileres de largo plazo en Las Terrenas',
      subtitle: 'Apartamentos, townhouses y villas por meses o años en el pueblo más internacional de Samaná.',
      intro:
        'Las Terrenas tiene un mercado de alquiler profundo porque atrae a trabajadores remotos, familias jóvenes, jubilados y propietarios que viven aquí parte o todo el año. Los alquileres de largo plazo —normalmente de un mes o más, y con contratos más comunes de 6 a 12 meses— ofrecen mejor relación calidad-precio que las tarifas vacacionales por noche, pero la calidad varía enormemente según el edificio, los servicios y si la propiedad está preparada para vivir todo el año o solo para estancias cortas.',
      market:
        'Como referencia para 2026, las rentas mensuales en Las Terrenas van desde unos US$500–US$1,200 para un apartamento de uno o dos dormitorios según zona y estado, US$800–US$2,500 para una casa o townhouse y US$2,000–US$4,500 o más para una villa grande con piscina. Alquilar cerca de la playa y en comunidades cerradas cuesta más. Confirma qué está incluido —amueblado, internet, agua, luz, generador, limpieza y cuotas de mantenimiento— antes de comparar precios.',
      bandsEyebrow: 'Guía de presupuesto',
      bandsTitle: 'Rentas mensuales orientativas (2026)',
      priceBands: [
        { label: 'Apartamento de 1 o 2 dormitorios', range: 'US$500 – US$1,200 / mes' },
        { label: 'Casa o townhouse', range: 'US$800 – US$2,500 / mes' },
        { label: 'Villa con piscina', range: 'US$2,000 – US$4,500+ / mes' },
      ],
      bandsNote: 'Rangos orientativos que varían por barrio, tamaño, estado, amueblado y temporada. Confirma las inclusiones por escrito.',
      cardsEyebrow: 'Cómo funciona el alquiler',
      cardsTitle: 'Qué esperar al alquilar a largo plazo en Las Terrenas.',
      cards: [
        {
          title: 'Amueblado o sin amueblar',
          text: 'La mayoría de alquileres largos están al menos parcialmente amueblados. Revisa el inventario, el estado de los electrodomésticos y si servicios, internet y limpieza están incluidos o se facturan aparte.',
        },
        {
          title: 'Precios por temporada',
          text: 'Algunos propietarios piden más en meses de temporada alta o exigen estancias mínimas más largas de diciembre a marzo. Pregunta por las condiciones de renovación y si la renta cambia según la temporada.',
        },
        {
          title: 'Dónde buscar',
          text: 'Punta Popy y el centro son las zonas más caminables; Los Puentes y las áreas interiores ofrecen mejor relación precio-calidad; Playa Bonita, Las Ballenas y Cosón convienen a quien quiere vivir cerca de la playa y tiene auto.',
        },
      ],
      checklistTitle: 'Qué revisar antes de firmar un contrato de alquiler largo',
      checklist: [
        'Confirma quién es el arrendador y que sea dueño del inmueble o tenga autorización escrita para alquilarlo; pide identificación y título.',
        'Pon por escrito el plazo, la renta, el depósito, el preaviso, las inclusiones, la política de mascotas y la renovación en un contrato en un idioma que entiendas.',
        'Revisa presión de agua, respaldo eléctrico, internet, aire acondicionado y drenaje; pide ver una factura reciente de servicios.',
        'Define quién paga reparaciones, cuotas de mantenimiento, servicios y mantenimiento mayor, y cómo se devuelve el depósito.',
        'Si pagas por adelantado, usa un método rastreable y pide recibos firmados; consulta a un abogado local si el contrato es largo o tiene cláusulas inusuales.',
      ],
      faqs: [
        {
          q: '¿Cuánto cuesta alquilar a largo plazo en Las Terrenas?',
          a: 'Como referencia para 2026, las rentas parten de unos US$500–US$1,200 al mes para un apartamento de uno o dos dormitorios, US$800–US$2,500 para una casa o townhouse y US$2,000–US$4,500 o más para una villa con piscina. Los precios dependen de la zona, el estado, el amueblado y lo que esté incluido.',
        },
        {
          q: '¿Puedo alquilar por un mes o solo por un año?',
          a: 'Ambas opciones son posibles. Los alquileres vacacionales o de temporada suelen ser por semanas o meses, mientras que los residentes suelen firmar contratos de 6 a 12 meses. Los contratos más largos suelen tener mejores tarifas mensuales y la disponibilidad varía según la temporada.',
        },
        {
          q: '¿Necesito auto si alquilo en Las Terrenas?',
          a: 'En el centro de Las Terrenas y Punta Popy puedes caminar a muchos restaurantes y comercios. Para otras playas, supermercados, salud y el aeropuerto se recomienda auto, taxi o transporte local.',
        },
      ],
      keywords: [
        'alquileres largo plazo Las Terrenas',
        'apartamentos en alquiler Las Terrenas',
        'alquilar casa Las Terrenas',
        'alquiler mensual Las Terrenas',
        'Las Terrenas long term rentals',
      ],
    },
  },
  {
    slug: 'rental-management-las-terrenas',
    locationSlug: 'las-terrenas',
    image: '/images/categories/property-management.webp',
    intent: 'manage',
    categorySlug: 'property-management',
    relatedCategorySlugs: ['property-management', 'vacation-home-rental', 'real-estate-agency'],
    relatedGuideSlugs: [
      'property-management-and-vacation-rentals-in-samana',
      'living-in-las-terrenas-guide',
      'selling-a-property-in-samana',
    ],
    otherRentalSlug: 'long-term-rentals-las-terrenas',
    en: {
      title: 'Rental Management in Las Terrenas, Samaná: Fees & What to Expect',
      description:
        'Rental management in Las Terrenas: what property managers do, typical short-term and long-term fees, taxes, what to ask before signing and how to choose a manager.',
      eyebrow: 'Owner guide · Las Terrenas',
      h1: 'Rental management in Las Terrenas',
      subtitle: 'What a local property manager does, what it costs and how to protect your income and your asset.',
      intro:
        'Owning a rental property in Las Terrenas from abroad only works if someone reliable is handling guests, maintenance, cleaning, payments and reporting. A rental manager can operate a short-term holiday rental, a long-term lease or both. The difference between a good and a mediocre manager shows up in occupancy, guest reviews, maintenance costs and how quickly problems are solved — not only in the headline commission.',
      market:
        'Indicative 2026 fees in Las Terrenas are commonly around 20–30% of gross short-term rental income (sometimes tiered, with lower rates on higher revenue), or 8–15% of monthly rent for long-term management. Cleaning, laundry, welcome supplies, platform fees, repairs and bank charges are often billed separately. Some managers also charge a one-off onboarding or photography fee, or take a mark-up on maintenance work — ask for a full written fee schedule.',
      bandsEyebrow: 'Fee guide',
      bandsTitle: 'Typical management fees (2026)',
      priceBands: [
        { label: 'Short-term / vacation rental', range: '20% – 30% of gross income' },
        { label: 'Long-term rental management', range: '8% – 15% of monthly rent' },
        { label: 'Cleaning, repairs and supplies', range: 'Usually billed separately' },
      ],
      bandsNote: 'Indicative ranges only. Ask for a written fee schedule including VAT/ITBIS, platform commissions, cleaning and maintenance mark-ups.',
      cardsEyebrow: 'What managers do',
      cardsTitle: 'The work behind a well-run rental.',
      cards: [
        {
          title: 'Listings and pricing',
          text: 'Professional photos, listing copy, calendar management, seasonal pricing and channel distribution across booking platforms and direct channels.',
        },
        {
          title: 'Guest or tenant care',
          text: 'Enquiries, screening, check-in and check-out, welcome information, cleaning coordination, issue resolution and reviews for short-term stays; screening, contracts and inspections for long-term tenants.',
        },
        {
          title: 'Maintenance and reporting',
          text: 'Preventive maintenance, emergency call-outs, utility management, monthly income and expense statements, and coordination with accountants for tax reporting.',
        },
      ],
      checklistTitle: 'What to ask before signing a management agreement',
      checklist: [
        'Request a written fee schedule separating management commission, cleaning, laundry, supplies, platform fees, maintenance mark-ups and taxes.',
        'Ask for sample monthly statements and real net performance of comparable properties they manage, not only gross projections.',
        'Confirm how funds are handled: who collects rent, how quickly you are paid, which bank account is used and what reporting you receive.',
        'Check the contract term, notice period, termination rights and what happens to bookings and guest data if you leave.',
        'Confirm licences, insurance, accounting and how ITBIS and income tax are treated for short-term rentals; ask your accountant in parallel.',
      ],
      faqs: [
        {
          q: 'How much do property managers charge in Las Terrenas?',
          a: 'Indicative 2026 fees are commonly 20–30% of gross income for short-term rentals and 8–15% of monthly rent for long-term management. Cleaning, laundry, supplies, repairs and platform fees are often separate. Always ask for a full written schedule.',
        },
        {
          q: 'Can I manage my Las Terrenas rental myself from abroad?',
          a: 'It is possible with reliable cleaners, a handyman, a local accountant and good remote systems, but distance makes guest problems, maintenance emergencies and legal or tax requirements harder to handle. Many overseas owners prefer a local manager and review statements monthly.',
        },
        {
          q: 'Do short-term rentals in Las Terrenas pay tax?',
          a: 'Short-term tourist rentals can be subject to ITBIS and income tax rules, and condominium rules may restrict rentals. Confirm your obligations with a Dominican accountant and review your condominium bylaws before listing.',
        },
      ],
      keywords: [
        'rental management Las Terrenas',
        'property management Las Terrenas',
        'vacation rental management Samana',
        'administracion de alquileres Las Terrenas',
        'property manager Dominican Republic',
      ],
    },
    es: {
      title: 'Administración de Alquileres en Las Terrenas, Samaná: Tarifas y Qué Esperar',
      description:
        'Administración de alquileres en Las Terrenas: qué hace un administrador, tarifas típicas de alquiler corto y largo, impuestos, qué preguntar antes de firmar y cómo elegir.',
      eyebrow: 'Guía para propietarios · Las Terrenas',
      h1: 'Administración de alquileres en Las Terrenas',
      subtitle: 'Qué hace un administrador local, cuánto cuesta y cómo proteger tus ingresos y tu propiedad.',
      intro:
        'Tener una propiedad de alquiler en Las Terrenas desde el extranjero solo funciona si alguien confiable gestiona huéspedes, mantenimiento, limpieza, pagos e informes. Un administrador puede operar un alquiler vacacional de corto plazo, un contrato de largo plazo o ambos. La diferencia entre un buen administrador y uno mediocre se nota en la ocupación, las reseñas, los costos de mantenimiento y la velocidad para resolver problemas, no solo en la comisión.',
      market:
        'Como referencia para 2026, las tarifas en Las Terrenas suelen estar alrededor de 20–30% de los ingresos brutos de alquiler corto (a veces escalonadas, con tasas menores sobre ingresos más altos), o 8–15% de la renta mensual en administración de largo plazo. Limpieza, lavandería, suministros de bienvenida, comisiones de plataformas, reparaciones y cargos bancarios suelen facturarse aparte. Algunos administradores también cobran una tarifa única de alta o fotografía, o aplican recargo en reparaciones: pide un tarifario completo por escrito.',
      bandsEyebrow: 'Guía de tarifas',
      bandsTitle: 'Tarifas típicas de administración (2026)',
      priceBands: [
        { label: 'Alquiler corto / vacacional', range: '20% – 30% de ingresos brutos' },
        { label: 'Administración de alquiler largo', range: '8% – 15% de la renta mensual' },
        { label: 'Limpieza, reparaciones y suministros', range: 'Normalmente se facturan aparte' },
      ],
      bandsNote: 'Rangos solo orientativos. Pide un tarifario escrito que incluya ITBIS, comisiones de plataformas, limpieza y recargos de mantenimiento.',
      cardsEyebrow: 'Qué hace un administrador',
      cardsTitle: 'El trabajo detrás de un alquiler bien gestionado.',
      cards: [
        {
          title: 'Publicación y precios',
          text: 'Fotos profesionales, textos de anuncio, gestión de calendario, precios por temporada y distribución en plataformas de reserva y canales directos.',
        },
        {
          title: 'Atención a huéspedes o inquilinos',
          text: 'Consultas, selección, check-in y check-out, información de bienvenida, coordinación de limpieza, resolución de incidencias y reseñas en estancias cortas; selección, contratos e inspecciones en alquileres largos.',
        },
        {
          title: 'Mantenimiento e informes',
          text: 'Mantenimiento preventivo, emergencias, gestión de servicios, estados mensuales de ingresos y gastos y coordinación con contadores para obligaciones fiscales.',
        },
      ],
      checklistTitle: 'Qué preguntar antes de firmar un contrato de administración',
      checklist: [
        'Pide un tarifario escrito que separe comisión de administración, limpieza, lavandería, suministros, comisiones de plataformas, recargos de mantenimiento e impuestos.',
        'Solicita ejemplos de estados mensuales y rendimiento neto real de propiedades comparables que administren, no solo proyecciones brutas.',
        'Confirma cómo se manejan los fondos: quién cobra la renta, en cuánto tiempo te pagan, qué cuenta bancaria se usa y qué informe recibes.',
        'Revisa plazo del contrato, preaviso, derechos de terminación y qué pasa con reservas y datos de huéspedes si te vas.',
        'Confirma licencias, seguro, contabilidad y cómo se tratan ITBIS e impuesto sobre la renta en alquiler corto; consulta a tu contador en paralelo.',
      ],
      faqs: [
        {
          q: '¿Cuánto cobran los administradores de propiedades en Las Terrenas?',
          a: 'Como referencia para 2026, las tarifas suelen ser 20–30% de ingresos brutos en alquiler corto y 8–15% de la renta mensual en alquiler largo. Limpieza, lavandería, suministros, reparaciones y comisiones de plataformas suelen ser aparte. Pide siempre el tarifario completo por escrito.',
        },
        {
          q: '¿Puedo administrar mi alquiler en Las Terrenas yo mismo desde el extranjero?',
          a: 'Es posible con limpieza confiable, un técnico de mantenimiento, un contador local y buenos sistemas remotos, pero la distancia complica problemas de huéspedes, emergencias de mantenimiento y obligaciones legales o fiscales. Muchos propietarios del exterior prefieren un administrador local y revisar estados mensuales.',
        },
        {
          q: '¿Los alquileres cortos en Las Terrenas pagan impuestos?',
          a: 'Los alquileres turísticos de corto plazo pueden estar sujetos a ITBIS y al impuesto sobre la renta, y el reglamento del condominio puede restringir el alquiler. Confirma tus obligaciones con un contador dominicano y revisa el reglamento antes de publicar.',
        },
      ],
      keywords: [
        'administración de alquileres Las Terrenas',
        'administración de propiedades Las Terrenas',
        'gestión de alquiler vacacional Samaná',
        'property management Las Terrenas',
        'administrador de propiedades República Dominicana',
      ],
    },
  },
];

export function getRentalPage(slug: string, locale: Locale): {
  page: RentalPageData;
  content: LocalizedRentalContent;
} | null {
  const page = rentalPages.find((item) => item.slug === slug);
  if (!page) return null;
  return { page, content: page[locale] };
}

export function getRentalPages(locale: Locale): Array<{
  page: RentalPageData;
  content: LocalizedRentalContent;
}> {
  return rentalPages.map((page) => ({ page, content: page[locale] }));
}

export const rentalsHubCopy = {
  en: {
    title: 'Rentals in Las Terrenas: Long-Term Living & Management',
    description:
      'Long-term rentals in Las Terrenas and rental management in Samaná: indicative monthly rents, management fees, what to check and local professionals who can help.',
    eyebrow: 'Rental guides · Las Terrenas',
    h1: 'Rentals & property management in Las Terrenas',
    subtitle: 'Guidance for tenants looking for a long-term home and owners who want their rental managed properly.',
    intro:
      'Las Terrenas has a year-round rental market for apartments, houses and villas, as well as a growing base of owners who need professional management for short-term holiday rentals and long-term leases. Choose the guide that matches what you need.',
    cta: 'Talk to a local agency',
  },
  es: {
    title: 'Alquileres en Las Terrenas: Largo Plazo y Administración',
    description:
      'Alquileres de largo plazo en Las Terrenas y administración de alquileres en Samaná: rentas mensuales orientativas, tarifas de administración, qué revisar y profesionales locales.',
    eyebrow: 'Guías de alquiler · Las Terrenas',
    h1: 'Alquileres y administración en Las Terrenas',
    subtitle: 'Orientación para inquilinos que buscan vivienda a largo plazo y propietarios que quieren administrar bien su alquiler.',
    intro:
      'Las Terrenas tiene un mercado de alquiler todo el año para apartamentos, casas y villas, además de una base creciente de propietarios que necesitan administración profesional para alquiler vacacional y contratos de largo plazo. Elige la guía según lo que necesites.',
    cta: 'Hablar con una agencia local',
  },
} as const;
