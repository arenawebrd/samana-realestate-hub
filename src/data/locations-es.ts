import type { Location } from './locations';
import { locations } from './locations';

/**
 * Spanish localization of the seven Samaná locations.
 * Numeric fields (coordinates, zoom, nearby slugs) are inherited from the base data.
 */
const overrides: Record<string, Partial<Location>> = {
  'santa-barbara-de-samana': {
    name: 'Santa Bárbara de Samaná',
    type: 'Municipio (Cabecera)',
    typeEn: 'Municipio (Cabecera)',
    municipality: 'Samaná',
    tagline: 'El corazón del mercado inmobiliario de Samaná.',
    description:
      'Santa Bárbara de Samaná, capital de la provincia, ofrece un mercado inmobiliario diverso, desde apartamentos frente al mar hasta villas con vistas a las montañas. Como principal centro urbano, concentra la mayor parte de las agencias inmobiliarias y servicios profesionales de la provincia.',
    intro:
      'Santa Bárbara de Samaná es la capital administrativa y comercial de la provincia. El mercado combina un centro urbano dominicano funcional con una creciente oferta de apartamentos en la bahía, casas en las colinas y pequeños proyectos turísticos. Al ser la puerta de entrada a la península, atrae a compradores que buscan servicios, colegios y salud durante todo el año, a solo 30–45 minutos de las playas de Las Terrenas y de los senderos de El Valle.',
    neighborhoods: [
      'Centro y Malecón',
      'Zona portuaria y comercial',
      'Corredor Samaná–Las Terrenas',
      'Colinas con vistas a la bahía',
    ],
    propertyTypes: [
      'Apartamentos frente al mar o con vistas a la bahía',
      'Casas adosadas y viviendas familiares',
      'Villas en las colinas',
      'Locales comerciales y terrenos',
    ],
    bestFor:
      'Compradores que quieren servicios durante todo el año, una comunidad dominicana auténtica y acceso fácil a toda la península.',
    priceGuide: [
      { type: 'Apartamentos y condominios', range: 'US$70,000 – US$350,000' },
      { type: 'Casas y villas', range: 'US$180,000 – US$1.2M+' },
      { type: 'Terreno residencial', range: 'US$30 – US$150 por m²' },
      { type: 'Local comercial', range: 'US$80,000 – US$600,000' },
    ],
    buyerTips: [
      'Solicite un certificado de título reciente y confirme que no existan gravámenes ni disputas de linderos.',
      'Presupueste entre un 3% y un 5% del precio de compra para costos de cierre, impuestos de transferencia y honorarios legales.',
      'Verifique acceso vial, presión de agua, electricidad e internet antes de ofertar por una propiedad en las colinas.',
      'Contrate un abogado independiente y un topógrafo autorizado en lugar de confiar únicamente en los documentos del vendedor.',
    ],
    faqs: [
      {
        q: '¿Es Santa Bárbara de Samaná un buen lugar para comprar propiedad?',
        a: 'Sí, si valoras los servicios cotidianos y el acceso a toda la provincia. La capital tiene la mayor oferta de salud, colegios, bancos y oficinas públicas de Samaná, y los precios suelen ser más bajos que en Las Terrenas. Es una base práctica para quienes planean vivir en República Dominicana la mayor parte del año.',
      },
      {
        q: '¿Cuánto cuesta una propiedad en Santa Bárbara de Samaná?',
        a: 'Como referencia orientativa, los apartamentos suelen empezar alrededor de US$70,000 y pueden superar los US$350,000 en unidades frente al mar o remodeladas. Las casas y villas se mueven normalmente entre US$180,000 y más de US$1.2M. Los terrenos y locales varían según acceso y frente, por lo que una tasación local es imprescindible.',
      },
      {
        q: '¿Pueden los extranjeros comprar bienes raíces en República Dominicana?',
        a: 'Sí. Los extranjeros pueden ser propietarios de inmuebles con título en República Dominicana y reciben la misma protección legal que los ciudadanos. Algunas zonas costeras, fronterizas o ambientalmente protegidas tienen restricciones, por lo que un abogado local debe confirmar la zonificación y el estado del título.',
      },
    ],
  },
  'las-terrenas': {
    name: 'Las Terrenas',
    type: 'Municipio',
    typeEn: 'Municipio',
    municipality: 'Las Terrenas',
    tagline: 'La vida caribeña en su máxima expresión.',
    description:
      'Las Terrenas es uno de los mercados inmobiliarios más codiciados de República Dominicana. Sus playas, comunidad internacional e infraestructura en crecimiento atraen a inversores y jubilados de todo el mundo que buscan casas vacacionales y propiedades de alquiler.',
    intro:
      'Las Terrenas es el mercado inmobiliario con mayor proyección internacional de la provincia de Samaná. La ciudad combina un centro caminable, una extensa playa y una serie de calas y urbanizaciones cerradas que atraen a compradores europeos, canadienses y estadounidenses. La demanda la impulsan quienes buscan estilo de vida, trabajadores remotos e inversores en alquiler a corto plazo, lo que mantiene líquidos los condominios y villas bien ubicados frente al resto de la península.',
    neighborhoods: [
      'Playa Bonita',
      'Playa Las Ballenas',
      'Playa Cosón',
      'Pueblo de los Pescadores',
      'La Ceiba y el centro',
      'Corredor de la carretera a El Portillo',
    ],
    propertyTypes: [
      'Condominios frente al mar o con acceso a playa',
      'Villas independientes y casas en urbanizaciones cerradas',
      'Propiedades para alquiler a corto plazo',
      'Terrenos residenciales y de desarrollo',
    ],
    bestFor:
      'Compradores internacionales, trabajadores remotos e inversores que buscan ingresos por alquiler, caminabilidad y una infraestructura establecida para extranjeros.',
    priceGuide: [
      { type: 'Apartamentos y condominios', range: 'US$90,000 – US$450,000' },
      { type: 'Villas y casas en urbanizaciones', range: 'US$250,000 – US$2M+' },
      { type: 'Terreno', range: 'US$50 – US$250 por m²' },
      { type: 'Alquiler a largo plazo', range: 'US$600 – US$2,500 al mes' },
    ],
    buyerTips: [
      'Compare el costo total de propiedad: cuotas de mantenimiento, impuesto inmobiliario, seguro, piscina y generador pueden sumar entre 1% y 3% del valor al año.',
      'Para inversiones de alquiler, pida al desarrollador o administrador la ocupación real y el ingreso neto, no solo la rentabilidad bruta proyectada.',
      'Revise la situación legal de los terrenos frente a la playa y las restricciones de zona protegida antes de pagar un depósito.',
      'Visite la propiedad en temporada alta y baja para entender ruido, accesos, erosión y nivel de servicios.',
    ],
    faqs: [
      {
        q: '¿Es Las Terrenas un buen mercado para ingresos por alquiler?',
        a: 'Las Terrenas tiene la mayor demanda de alquiler a corto plazo de la provincia de Samaná, impulsada por el turismo y una amplia comunidad internacional. Las propiedades bien gestionadas cerca de Playa Bonita, Las Ballenas y el centro pueden funcionar bien, pero el retorno depende de ubicación, amenidades, gestión profesional y estacionalidad. Evalúe siempre con ingresos netos después de comisiones, impuestos y vacancia.',
      },
      {
        q: '¿Cuáles son los mejores barrios de Las Terrenas?',
        a: 'Playa Bonita y Playa Las Ballenas son populares por sus propiedades frente al mar o con acceso a la playa. Playa Cosón atrae a quienes buscan villas más grandes y privacidad. El centro y La Ceiba ofrecen caminabilidad y acceso más fácil a servicios. La mejor elección depende de si priorizas rentabilidad, estilo de vida o preservación de capital.',
      },
      {
        q: '¿Cuánto cuestan los gastos de cierre en República Dominicana?',
        a: 'Como regla general, considere entre un 3% y un 5% del precio de compra para impuesto de transferencia, registro, honorarios legales y costos relacionados. Algunas operaciones también incluyen comisión inmobiliaria o cargos de transferencia. Su abogado debe entregar un presupuesto escrito antes del cierre.',
      },
      {
        q: '¿Pueden los extranjeros comprar propiedad en Las Terrenas?',
        a: 'Sí. Los compradores extranjeros pueden adquirir propiedades con título en Las Terrenas y en casi toda República Dominicana. La clave está en una debida diligencia legal independiente: verificar título, deslinde, zonificación y reglamentos de condominio antes de firmar.',
      },
    ],
  },
  sanchez: {
    name: 'Sánchez',
    type: 'Municipio',
    typeEn: 'Municipio',
    municipality: 'Sánchez',
    tagline: 'Encanto histórico y oportunidad moderna.',
    description:
      'Sánchez, uno de los pueblos más antiguos de la región, ofrece opciones inmobiliarias accesibles y un rico patrimonio cultural. Su ubicación estratégica entre Samaná y Las Terrenas la convierte en un área emergente para inversión y desarrollo inmobiliario.',
    intro:
      'Sánchez se ubica en la costa sur de la península de Samaná, entre la capital provincial y Las Terrenas. Es un pueblo de trabajo con centro histórico, malecón frente al mar y precios de entrada más bajos que las principales zonas turísticas. Atrae a compradores por el valor, los terrenos más grandes y la posibilidad de remodelación o pequeños proyectos de desarrollo, más que por un mercado maduro de alquiler a corto plazo.',
    neighborhoods: [
      'Centro histórico',
      'Malecón y frente a la bahía',
      'Corredor carretera Sánchez–Samaná',
      'Laderas con vistas a la bahía',
    ],
    propertyTypes: [
      'Casas adosadas y proyectos de remodelación',
      'Viviendas familiares en terrenos amplios',
      'Terrenos para pequeños desarrollos',
      'Edificaciones comerciales y de uso mixto',
    ],
    bestFor:
      'Compradores enfocados en valor, residentes de largo plazo e inversores dispuestos a remodelar o agrupar terrenos.',
    priceGuide: [
      { type: 'Casas y adosados', range: 'US$60,000 – US$250,000' },
      { type: 'Proyectos de remodelación', range: 'US$40,000 – US$150,000' },
      { type: 'Terreno residencial', range: 'US$15 – US$80 por m²' },
      { type: 'Edificios comerciales', range: 'US$50,000 – US$300,000' },
    ],
    buyerTips: [
      'Inspeccione edificios antiguos en busca de problemas de techo, humedad e instalación eléctrica; los presupuestos de remodelación suelen superar las estimaciones iniciales.',
      'Confirme que las conexiones de agua y electricidad sean legales y cuenten con medidor antes de comprar.',
      'Pregunte por antecedentes de inundaciones y drenaje si la propiedad está cerca de la bahía o de un río.',
      'Revise con cuidado título y deslinde; los terrenos heredados o divididos informalmente son más comunes en pueblos secundarios.',
    ],
    faqs: [
      {
        q: '¿Por qué comprar propiedad en Sánchez en lugar de Las Terrenas?',
        a: 'Sánchez ofrece precios de entrada más bajos, terrenos más grandes y un ambiente más local. Conviene a compradores que buscan espacio y valor, o un proyecto de remodelación, y que no necesitan estar dentro de un polo turístico. Las Terrenas sigue siendo más fuerte en demanda de alquiler a corto plazo y servicios caminables.',
      },
      {
        q: '¿Es Sánchez un buen lugar para inversión inmobiliaria?',
        a: 'Puede serlo, especialmente para tenencia a largo plazo y remodelaciones con valor agregado. El mercado es menos líquido y menos turístico que Las Terrenas, por lo que conviene enfocarse en estrategias de salida realistas, demanda local de alquiler y presupuestos de obra cuidadosos.',
      },
      {
        q: '¿Qué debo revisar antes de comprar en Sánchez?',
        a: 'Priorice la verificación de título, un deslinde actualizado, conexiones legales de servicios y el estado físico del inmueble. Al ser un mercado más pequeño, también vale la pena hablar con varios agentes locales y comparar ventas recientes en lugar de guiarse solo por precios de oferta.',
      },
    ],
  },
  'el-valle': {
    name: 'El Valle',
    type: 'Paraje / Comunidad Costera',
    typeEn: 'Comunidad Costera',
    municipality: 'Samaná',
    tagline: 'La joya escondida de la costa de Samaná.',
    description:
      'El Valle es una tranquila comunidad costera entre montañas y mar. Este rincón poco explorado ofrece oportunidades inmobiliarias únicas para quienes buscan privacidad, belleza natural y un estilo de vida dominicano auténtico lejos de las multitudes turísticas.',
    intro:
      'El Valle es una pequeña comunidad costera al este de Santa Bárbara de Samaná, rodeada de colinas cubiertas de selva y una playa amplia y muchas veces vacía. Atrae a compradores que buscan privacidad, naturaleza y terrenos grandes, y se ha convertido en objetivo de eco-lodges, proyectos boutique y desarrollo residencial de baja densidad. La infraestructura está menos desarrollada que en Las Terrenas, por lo que conviene prestar especial atención a accesos, servicios y permisos.',
    neighborhoods: [
      'Playa El Valle',
      'Parcelas en ladera y selva',
      'Corredor de la carretera costera',
      'Zonas de río y valle',
    ],
    propertyTypes: [
      'Terrenos frente a la playa o con acceso a ella',
      'Eco villas y proyectos de retiro',
      'Fincas y parcelas grandes',
      'Proyectos de hospitalidad boutique',
    ],
    bestFor:
      'Amantes de la naturaleza, desarrolladores de ecoturismo y compradores que buscan privacidad y terrenos amplios.',
    priceGuide: [
      { type: 'Terreno', range: 'US$25 – US$150 por m²' },
      { type: 'Eco villas y casas', range: 'US$150,000 – US$800,000' },
      { type: 'Fincas y parcelas grandes', range: 'US$50,000 – US$500,000+' },
      { type: 'Proyectos boutique', range: 'Según proyecto' },
    ],
    buyerTips: [
      'Confirme el acceso vial legal y si la parcela cuenta con servidumbre; algunos terrenos solo son accesibles por caminos informales.',
      'Revise la zonificación ambiental y costera antes de diseñar un proyecto, especialmente cerca de la playa o de un río.',
      'Presupueste sistemas autónomos o de respaldo: energía solar, almacenamiento de agua y generador suelen ser necesarios.',
      'Hable con vecinos y autoridades locales sobre planes de desarrollo y uso del suelo.',
    ],
    faqs: [
      {
        q: '¿Qué tiene de especial el mercado inmobiliario de El Valle?',
        a: 'El Valle ofrece una combinación poco común de playa, selva y terrenos grandes cerca de Santa Bárbara de Samaná. Es una de las zonas costeras menos construidas de la península, lo que la hace atractiva para privacidad, ecoturismo y proyectos de baja densidad, aunque implica menos servicios y procesos de aprobación más largos.',
      },
      {
        q: '¿Es El Valle adecuado para un negocio de alquiler vacacional?',
        a: 'Puede funcionar para un eco-lodge diferenciado o un retiro boutique, pero el mercado es más pequeño y estacional que en Las Terrenas. El éxito depende de un concepto claro, buena distribución online y una evaluación realista de accesos, servicios y expectativas de los huéspedes.',
      },
      {
        q: '¿Qué debo verificar antes de comprar terreno en El Valle?',
        a: 'Verifique título, deslinde, acceso vial, zonificación y restricciones ambientales. Confirme disponibilidad de agua y electricidad, y pregunte específicamente por riesgo de inundaciones y áreas protegidas. El asesoramiento legal y técnico independiente es esencial en esta zona.',
      },
    ],
  },
  'las-galeras': {
    name: 'Las Galeras',
    type: 'Distrito Municipal',
    typeEn: 'Distrito Municipal',
    municipality: 'Samaná',
    tagline: 'Playas vírgenes, potencial sin límites.',
    description:
      'Las Galeras se encuentra en el extremo oriental de la península de Samaná, hogar de algunas de las playas más hermosas del Caribe. El mercado inmobiliario ofrece un valor excepcional con propiedades frente al mar y oportunidades de ecoturismo.',
    intro:
      'Las Galeras es un pueblo costero tranquilo en el extremo este de la península, rodeado de algunas de las playas más celebradas de República Dominicana. El mercado inmobiliario es pequeño y lo impulsan compradores de estilo de vida, pequeños hoteles y el ecoturismo. Se viene por privacidad, naturaleza y un ritmo más pausado, y conviene esperar un universo más limitado de ventas comparables y servicios profesionales que en Las Terrenas.',
    neighborhoods: [
      'La Playita',
      'Playa Grande',
      'Zona de Playa Frontón',
      'Centro del pueblo y playa de los pescadores',
    ],
    propertyTypes: [
      'Villas frente al mar o con vistas al océano',
      'Eco-lodges y hoteles boutique',
      'Terrenos con potencial de desarrollo',
      'Viviendas residenciales pequeñas',
    ],
    bestFor:
      'Compradores que buscan privacidad, naturaleza y playa, además de inversores hoteleros con un concepto claro de ecoturismo.',
    priceGuide: [
      { type: 'Villas y casas', range: 'US$150,000 – US$1M+' },
      { type: 'Terreno', range: 'US$30 – US$180 por m²' },
      { type: 'Proyectos de hotel boutique', range: 'Según proyecto' },
      { type: 'Alquiler a largo plazo', range: 'US$500 – US$1,800 al mes' },
    ],
    buyerTips: [
      'Compruebe el acceso a la propiedad en temporada de lluvias y confirme si el camino es público o compartido.',
      'En terrenos frente al mar, investigue erosión, retiros obligatorios y normas de zona protegida antes de comprar.',
      'Revise con cuidado título y deslinde; las parcelas costeras pequeñas pueden tener límites informales.',
      'Evalúe la demanda de cualquier proyecto de alquiler frente al tamaño limitado del mercado local.',
    ],
    faqs: [
      {
        q: '¿Es Las Galeras un buen lugar para comprar una villa?',
        a: 'Las Galeras es ideal si priorizas privacidad, naturaleza y acceso a playa por encima de servicios. Las villas y casas pueden ofrecer un excelente valor de estilo de vida, pero el mercado de reventa es más pequeño que en Las Terrenas, así que conviene planificar una tenencia más larga y enfocarse en propiedades únicas y bien ubicadas.',
      },
      {
        q: '¿Cuáles son las zonas más populares de Las Galeras?',
        a: 'La Playita y Playa Grande son populares por el acceso a la playa, mientras que las colinas y el camino hacia Playa Frontón atraen a quienes buscan vistas y privacidad. El centro ofrece caminabilidad y acceso más fácil a servicios.',
      },
      {
        q: '¿Necesito auto para vivir en Las Galeras?',
        a: 'Se recomienda mucho tener vehículo. Existen transporte público y taxis, pero la zona está dispersa y muchas playas y servicios no están a distancia caminable entre sí.',
      },
    ],
  },
  'el-limon': {
    name: 'El Limón',
    type: 'Distrito Municipal',
    typeEn: 'Distrito Municipal',
    municipality: 'Samaná',
    tagline: 'Donde las montañas se encuentran con el mar.',
    description:
      'El Limón es conocido por su famosa cascada y sus exuberantes paisajes montañosos. El mercado inmobiliario ofrece propiedades en ladera con impresionantes vistas al océano, ideales para eco-lodges, hoteles boutique y proyectos residenciales.',
    intro:
      'El Limón es un distrito rural conocido por la cascada Salto El Limón y su paisaje verde de colinas. Predominan los terrenos, fincas y casas en ladera más que los desarrollos residenciales densos. Atrae a compradores que buscan vistas, espacio, agricultura o pequeños proyectos de ecoturismo, con la contrapartida de caminos más estrechos y menos servicios urbanos.',
    neighborhoods: [
      'Centro del pueblo y camino a la cascada',
      'Miradores en las colinas',
      'Carretera de acceso a la costa',
      'Zonas rurales y agrícolas',
    ],
    propertyTypes: [
      'Fincas y terreno agrícola',
      'Casas en ladera con vistas',
      'Terrenos para eco-lodges y retiros',
      'Terreno para desarrollo',
    ],
    bestFor:
      'Compradores que buscan terreno, vistas y privacidad, y pequeños proyectos de hospitalidad o agricultura.',
    priceGuide: [
      { type: 'Terrenos y fincas', range: 'US$10 – US$80 por m²' },
      { type: 'Casas en ladera', range: 'US$80,000 – US$450,000' },
      { type: 'Terrenos para eco-lodge', range: 'US$50,000 – US$300,000+' },
      { type: 'Alquiler a largo plazo', range: 'US$350 – US$1,200 al mes' },
    ],
    buyerTips: [
      'Confirme derechos de agua y acceso para terreno agrícola; no dé por hecho que un pozo o manantial está incluido.',
      'Inspeccione el acceso vial y la pendiente, especialmente si planea construir en una ladera.',
      'Pregunte por la clasificación de uso del suelo y si se permite uso turístico o comercial.',
      'Contrate un topógrafo local para confirmar linderos, sobre todo en parcelas rurales grandes.',
    ],
    faqs: [
      {
        q: '¿Qué tipo de propiedad puedo comprar en El Limón?',
        a: 'La mayoría de las oportunidades son terrenos, fincas, casas en ladera y pequeños proyectos de hospitalidad. Hay menos condominios y urbanizaciones cerradas que en Las Terrenas, así que los compradores suelen venir por espacio, vistas y vida rural más que por productos listos para alquilar.',
      },
      {
        q: '¿Es El Limón un buen lugar para un eco-lodge?',
        a: 'La zona tiene recursos naturales fuertes, como la cascada y el bosque circundante, y puede soportar pequeños eco-lodges o retiros. El éxito exige un concepto claro, acceso confiable, planificación de agua y energía, y una comercialización realista para llegar a huéspedes fuera de los polos turísticos.',
      },
      {
        q: '¿Cuáles son los principales riesgos de comprar terreno en El Limón?',
        a: 'Los principales riesgos son linderos poco claros, caminos de acceso informales, disponibilidad de agua y restricciones de uso del suelo. La debida diligencia legal y técnica independiente, con deslinde actual y revisión de título, es esencial.',
      },
    ],
  },
  'arroyo-barril': {
    name: 'Arroyo Barril',
    type: 'Distrito Municipal',
    typeEn: 'Distrito Municipal',
    municipality: 'Samaná',
    tagline: 'La nueva frontera inmobiliaria.',
    description:
      'Arroyo Barril es un destino inmobiliario emergente con terrenos accesibles e infraestructura en crecimiento. Su cercanía a la ciudad de Samaná y al aeropuerto lo hace atractivo para proyectos residenciales y comerciales.',
    intro:
      'Arroyo Barril se ubica en la bahía, justo al oeste de Santa Bárbara de Samaná, y es sede del aeropuerto de la zona. El distrito está menos desarrollado que la capital, pero se beneficia del acceso por carretera, la actividad portuaria y su proximidad a Samaná. Los compradores buscan principalmente terrenos, naves, negocios de servicios y proyectos residenciales accesibles más que propiedades de estilo de vida frente al mar.',
    neighborhoods: [
      'Centro del pueblo',
      'Corredor del aeropuerto',
      'Frente a la bahía y zona portuaria',
      'Corredor carretera a Samaná',
    ],
    propertyTypes: [
      'Terreno residencial y comercial',
      'Naves industriales y locales de servicio',
      'Casas familiares accesibles',
      'Parcelas para pequeños desarrollos',
    ],
    bestFor:
      'Inversores en suelo, operadores comerciales y compradores que buscan espacio asequible cerca de Samaná y del aeropuerto.',
    priceGuide: [
      { type: 'Terreno residencial', range: 'US$15 – US$80 por m²' },
      { type: 'Terreno comercial', range: 'US$30 – US$150 por m²' },
      { type: 'Casas', range: 'US$50,000 – US$220,000' },
      { type: 'Nave / comercial', range: 'US$40,000 – US$300,000' },
    ],
    buyerTips: [
      'Revise zonificación y restricciones del área del aeropuerto antes de planificar un proyecto comercial o residencial.',
      'Confirme que la parcela tenga acceso vial legal y conexiones de servicios.',
      'Pregunte por riesgo de inundación y drenaje, especialmente cerca de la bahía y zonas bajas.',
      'Compare precios de terreno por metro cuadrado con parcelas cercanas de Samaná y Sánchez.',
    ],
    faqs: [
      {
        q: '¿Por qué considerar Arroyo Barril para bienes raíces?',
        a: 'Arroyo Barril ofrece costos de terreno y comerciales más bajos que la ciudad de Samaná y Las Terrenas, con acceso directo al aeropuerto y a la capital provincial. Conviene a compradores que necesitan espacio, logística o una base asequible más que un estilo de vida frente al mar.',
      },
      {
        q: '¿Es Arroyo Barril bueno para inversión comercial?',
        a: 'Puede serlo, especialmente para negocios ligados a transporte, logística, construcción o servicios locales. Como en toda zona emergente, verifique demanda, zonificación e infraestructura antes de comprometerse con un proyecto.',
      },
      {
        q: '¿Qué debo saber antes de comprar terreno en Arroyo Barril?',
        a: 'Confirme título, deslinde, acceso y zonificación, e investigue riesgo de inundación. Como la zona está en desarrollo, también conviene revisar planes municipales y hablar con agentes locales sobre transacciones recientes.',
      },
    ],
  },
};

export const locationsEs: Location[] = locations.map((location) => ({
  ...location,
  ...(overrides[location.slug] ?? {}),
}));

export function getLocationEsBySlug(slug: string): Location | undefined {
  return locationsEs.find((location) => location.slug === slug);
}
