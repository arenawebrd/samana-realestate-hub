export interface Source {
  id: string;
  label: string;
  publisher: string;
  year: string;
  url: string;
}

/**
 * Research library used by guides and location insight panels.
 * Prefer primary/official sources where available and label market estimates clearly.
 */
export const sourceLibrary: Record<string, Source> = {
  dgiiIpi: {
    id: 'dgiiIpi',
    label: 'Impuesto al Patrimonio Inmobiliario (IPI)',
    publisher: 'DGII — Dirección General de Impuestos Internos',
    year: '2026',
    url: 'https://dgii.gov.do/cicloContribuyente/obligacionesTributarias/principalesImpuestos/Paginas/impuestoPatrimonioInmobiliario.aspx',
  },
  dgiiItbisRentals: {
    id: 'dgiiItbisRentals',
    label: 'Consultas técnicas: ITBIS en alquiler de villas y apartamentos turísticos',
    publisher: 'DGII',
    year: '2022',
    url: 'https://dgii.gov.do/legislacion/consultas/Consultas%20Tecnicas%202022/Octubre/Consulta%2018-ITBIS%20alquiler%20villas%2C%20apartahoteles%20y%20apartamentos%20tur%C3%ADsticos.pdf',
  },
  peraltaRomero: {
    id: 'peraltaRomero',
    label: 'Buying Property in the Dominican Republic as a Foreigner: Title, the 3% and the Annual Tax',
    publisher: 'Peralta Romero Attorneys',
    year: '2026',
    url: 'https://www.peraltaromero.com/en/blog/comprar-inmueble-extranjero-republica-dominicana',
  },
  dominicanAwayTaxes: {
    id: 'dominicanAwayTaxes',
    label: 'Property taxes in the Dominican Republic for foreigners',
    publisher: 'Dominican Away',
    year: '2026',
    url: 'https://dominicanaway.com/en/property-taxes-foreigners-dominican-republic/',
  },
  law305: {
    id: 'law305',
    label: 'Ley 305-68: zona marítima de 60 metros',
    publisher: 'Ministerio de Medio Ambiente y Recursos Naturales',
    year: '1968',
    url: 'https://ambiente.gob.do/wp/download/1743/leyes/293497/ley-no-305-68-60-metros.pdf',
  },
  tc0751: {
    id: 'tc0751',
    label: 'Sentencia TC/0751/23 — acceso público a playas y franja de 60 metros',
    publisher: 'Tribunal Constitucional de la República Dominicana',
    year: '2023',
    url: 'https://www.tribunalconstitucional.gob.do/consultas/secretar%C3%ADa/sentencias/tc075123',
  },
  miturCruises2025: {
    id: 'miturCruises2025',
    label: 'Puertos dominicanos recibieron 2,815,732 cruceristas en 2025',
    publisher: 'Ministerio de Turismo (MITUR)',
    year: '2026',
    url: 'https://noticias.mitur.gob.do/noticias/puertos-dominicanos-recibieron-2815732-cruceristas-de-enero-a-diciembre-2025/',
  },
  miturMemory2025: {
    id: 'miturMemory2025',
    label: 'Memoria institucional 2025 — ocupación hotelera, cruceros y planificación',
    publisher: 'Ministerio de Turismo (MITUR)',
    year: '2025',
    url: 'https://mitur.gob.do/uploads/transparencia/plan_estrategico/memorias/2025/1777242833231_0.pdf',
  },
  portBayport: {
    id: 'portBayport',
    label: 'Samaná Bayport iniciará operaciones en octubre con la temporada de cruceros',
    publisher: 'Autoridad Portuaria Dominicana',
    year: '2025',
    url: 'https://portuaria.gob.do/17665-2/',
  },
  portSamanaPort: {
    id: 'portSamanaPort',
    label: 'Inician trabajos de construcción de Samaná Port en Arroyo Barril',
    publisher: 'Autoridad Portuaria Dominicana',
    year: '2025',
    url: 'https://portuaria.gob.do/presidente-abinader-deja-iniciados-trabajos-de-construccion-de-samana-port-primer-proyecto-bajo-alianza-publico-privada-en-rd/',
  },
  dr1Port: {
    id: 'dr1Port',
    label: 'Mexican company builds Samana Port tourist terminal for mega cruise ships',
    publisher: 'DR1 Daily News',
    year: '2025',
    url: 'https://dr1.com/news/2025/06/03/mexican-company-starts-construction-of-samana-port-tourist-terminal/',
  },
  hoyTerransBoom: {
    id: 'hoyTerransBoom',
    label: 'Las Terrenas vive un boom inmobiliario un tanto caótico',
    publisher: 'Hoy',
    year: '2025',
    url: 'https://hoy.com.do/el-pais/las-terrenas-vive-un-boom-inmobiliario-un-tanto-caotico_1036977.html',
  },
  hoySamanaWorks: {
    id: 'hoySamanaWorks',
    label: 'Invierten RD$1,700 millones en obras en Samaná',
    publisher: 'Hoy',
    year: '2025',
    url: 'https://hoy.com.do/economia/invierten-rd1700-millones-en-obras-en-samana_1032771.html',
  },
  diarioLibrePower: {
    id: 'diarioLibrePower',
    label: 'Abogan por solución al suministro eléctrico de Las Terrenas y El Limón',
    publisher: 'Diario Libre',
    year: '2025',
    url: 'https://www.diariolibre.com/economia/energia/2025/05/20/abogan-por-solucion-al-suministro-electrico-de-las-terrenas-y-el-limon/3119821',
  },
  nuevoDiarioWater: {
    id: 'nuevoDiarioWater',
    label: 'Protestas en Las Terrenas paralizan el tránsito por falta de agua y luz',
    publisher: 'El Nuevo Diario',
    year: '2025',
    url: 'https://elnuevodiario.com.do/protestas-en-las-terrenas-residentes-paralizan-el-transito-por-falta-de-agua-y-luz/',
  },
  listinEnvironment: {
    id: 'listinEnvironment',
    label: 'Problemas ambientales en Samaná',
    publisher: 'Listín Diario',
    year: '2025',
    url: 'https://listindiario.com/la-vida/vida-verde/20250227/problemas-ambientales-samana_847284.html',
  },
  placcTerrenas: {
    id: 'placcTerrenas',
    label: 'Plan Local de Adaptación al Cambio Climático de Las Terrenas',
    publisher: 'Ministerio de Medio Ambiente (NAP-RD)',
    year: '2025',
    url: 'https://sinia.ambiente.gob.do/documentacion/descarga/ago-2026-placc-placc-lasterrenas-2025/PLACC_LasTerrenas_2025.pdf',
  },
  lasGalerasOfficial: {
    id: 'lasGalerasOfficial',
    label: 'Las Galeras — destino turístico sostenible',
    publisher: 'Las Galeras RD',
    year: '2025',
    url: 'https://lasgalerasrd.com/las-galeras/',
  },
  rinconBay: {
    id: 'rinconBay',
    label: 'Rincón Bay — masterplan en la península de Samaná',
    publisher: 'Rincón Bay / Grupo Abrisa',
    year: '2025',
    url: 'https://www.rinconbay.com/99283',
  },
  drlistingsSamana: {
    id: 'drlistingsSamana',
    label: 'Samaná, Dominican Republic: Bay Town Guide',
    publisher: 'DRListings',
    year: '2026',
    url: 'https://www.drlistings.com/blog/samana-area-guide/',
  },
  caribbeanJournal: {
    id: 'caribbeanJournal',
    label: 'Cruising Is Booming in the Dominican Republic',
    publisher: 'Caribbean Journal',
    year: '2026',
    url: 'https://www.caribjournal.com/2026/01/12/dominican-republic-cruises-booming/',
  },
  evalúaMarket: {
    id: 'evalúaMarket',
    label: 'Samaná Real Estate Market 2026: Prices & Yields by Zone',
    publisher: 'Evalúa (market estimate)',
    year: '2026',
    url: 'https://www.evalua.do/samana-market-overview',
  },
  anyhouseReport: {
    id: 'anyhouseReport',
    label: 'Dominican Republic Housing Market Report 2025',
    publisher: 'AnyHouse (market estimate)',
    year: '2026',
    url: 'https://anyhouse.app/article/35/dominican-republic-housing-market-report-2025',
  },
  areavista: {
    id: 'areavista',
    label: 'Las Terrenas in 2026: A Data-Driven Investment Analysis',
    publisher: 'AreaVista (market analysis)',
    year: '2026',
    url: 'https://areavista.com/vista360/las-terrenas-2026-data-driven-investment-analysis',
  },
  clicMitur: {
    id: 'clicMitur',
    label: 'Samaná & Las Terrenas: the tourism demand hotel rankings can’t see',
    publisher: 'CLIC Inmobiliaria (analysis of MITUR data)',
    year: '2026',
    url: 'https://clicinmobiliaria.com/en/articles/analisis-de-mercado/samana-las-terrenas-real-tourism-demand-mitur-data',
  },
  ley8525: {
    id: 'ley8525',
    label: 'Ley 85-25 sobre alquileres de bienes inmuebles y desahucios',
    publisher: 'Stern & Comas Abogados',
    year: '2025',
    url: 'https://www.sclawyer.com.do/base-de-datos/ley-85-25-sobre-alquileres-de-bienes-inmuebles-y-desahucios',
  },
  airbnbBill: {
    id: 'airbnbBill',
    label: 'Proyecto de ley propone regulación y control de Airbnb en el país',
    publisher: 'Diario Libre',
    year: '2025',
    url: 'https://www.diariolibre.com/economia/negocios/2025/12/30/proyecto-de-ley-propone-regulacion-y-control-de-airbnb-en-el-pais/3389305',
  },
  drListingsAirport: {
    id: 'drListingsAirport',
    label: 'Samaná Bay Town Guide — airports and access',
    publisher: 'DRListings',
    year: '2026',
    url: 'https://www.drlistings.com/blog/samana-area-guide/',
  },
  arroyoBarrilGov: {
    id: 'arroyoBarrilGov',
    label: 'Turismo — Junta Distrital Arroyo Barril',
    publisher: 'Junta Distrital Arroyo Barril',
    year: '2025',
    url: 'https://juntadistritalarroyobarril.gob.do/turismo/',
  },
  estadiaSamana: {
    id: 'estadiaSamana',
    label: 'Plan Estratégico para el Desarrollo Municipal de Las Terrenas (2023–2028)',
    publisher: 'SISMAP — Ayuntamiento de Las Terrenas',
    year: '2025',
    url: 'https://sismap.gob.do/Municipal/uploads/evidencias/638792077172502099-2.02_8-12_PMD-de-Las-Terrenas-1Abril2025.pdf',
  },
};

export function getSources(ids: string[]): Source[] {
  return ids.map((id) => sourceLibrary[id]).filter((source): source is Source => Boolean(source));
}
